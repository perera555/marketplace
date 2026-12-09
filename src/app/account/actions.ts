"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { Prisma } from "@/generated/prisma/client";
import { getProduct, isPurchasable } from "@/data/products";
import { audit } from "@/lib/audit";
import { newLicenceKey, newOrderReference, paidLicenceTypes } from "@/lib/commerce";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/session";

const purchaseSchema = z.object({
  productSlug: z.string().min(1).max(80),
  licenceType: z.enum(paidLicenceTypes),
  note: z.string().trim().max(1000).optional(),
});

async function createUniqueOrder(data: Omit<Prisma.OrderUncheckedCreateInput, "reference">) {
  // References are random; retry on the (very unlikely) unique collision.
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      return await prisma.order.create({ data: { ...data, reference: newOrderReference() } });
    } catch (e) {
      if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") continue;
      throw e;
    }
  }
  throw new Error("Could not allocate an order reference");
}

/** Customer requests to buy a PAID product → order awaiting invoice (bank transfer). */
export async function requestPurchase(formData: FormData) {
  const user = await requireUser();
  const parsed = purchaseSchema.safeParse({
    productSlug: formData.get("productSlug"),
    licenceType: formData.get("licenceType"),
    note: formData.get("note") || undefined,
  });
  if (!parsed.success) redirect("/account?error=invalid");

  const product = getProduct(parsed.data.productSlug);
  // Server-side eligibility check: never trust the button being visible.
  if (!product || product.pricing !== "PAID" || !isPurchasable(product))
    redirect("/account?error=unavailable");

  // Prevent duplicate open requests for the same product.
  const open = await prisma.order.findFirst({
    where: {
      userId: user.id,
      productSlug: product.slug,
      status: { in: ["PENDING_INVOICE", "AWAITING_TRANSFER"] },
    },
    select: { id: true },
  });
  if (open) redirect(`/account?notice=existing#order-${open.id}`);

  const order = await createUniqueOrder({
    userId: user.id,
    productSlug: product.slug,
    licenceType: parsed.data.licenceType,
    customerNote: parsed.data.note,
  });
  await audit(user.id, "order.requested", "order", order.id, { reference: order.reference });
  redirect(`/account?notice=requested#order-${order.id}`);
}

/** Customer claims a FREE, available product → licence issued immediately (no payment). */
export async function claimFree(formData: FormData) {
  const user = await requireUser();
  const slug = z.string().min(1).max(80).safeParse(formData.get("productSlug"));
  if (!slug.success) redirect("/account?error=invalid");

  const product = getProduct(slug.data);
  if (!product || product.pricing !== "FREE" || !isPurchasable(product))
    redirect("/account?error=unavailable");

  const existing = await prisma.licence.findFirst({
    where: { userId: user.id, productSlug: product.slug, status: "ACTIVE" },
    select: { id: true },
  });
  if (existing) redirect("/account?notice=owned");

  await prisma.$transaction(async (tx) => {
    const order = await tx.order.create({
      data: {
        reference: newOrderReference(),
        userId: user.id,
        productSlug: product.slug,
        licenceType: "FREE",
        status: "PAID",
        amount: new Prisma.Decimal(0),
        currency: "LKR",
        paidAt: new Date(),
      },
    });
    await tx.licence.create({
      data: {
        key: newLicenceKey(),
        userId: user.id,
        orderId: order.id,
        productSlug: product.slug,
        type: "FREE",
      },
    });
  });
  redirect("/account?notice=claimed");
}
