"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { Prisma } from "@/generated/prisma/client";
import { getProduct } from "@/data/products";
import { audit } from "@/lib/audit";
import { newLicenceKey, SUPPORTED_CURRENCIES } from "@/lib/commerce";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/session";
import { isStorageConfigured, objectExists } from "@/lib/storage";

const id = z.string().min(1).max(64);

function back(path: string, msg: string): never {
  revalidatePath(path);
  redirect(`${path}?msg=${encodeURIComponent(msg)}`);
}

/** Set the invoice amount → customer sees bank details + amount. */
export async function setInvoice(formData: FormData) {
  const admin = await requireAdmin();
  const parsed = z
    .object({
      orderId: id,
      amount: z
        .string()
        .trim()
        .regex(/^\d{1,10}(\.\d{1,2})?$/, "Amount must be a number with up to 2 decimals"),
      currency: z.enum(SUPPORTED_CURRENCIES),
    })
    .safeParse({
      orderId: formData.get("orderId"),
      amount: formData.get("amount"),
      currency: formData.get("currency"),
    });
  if (!parsed.success) back("/admin/orders", "Invalid amount or currency.");

  const { count } = await prisma.order.updateMany({
    where: { id: parsed.data.orderId, status: { in: ["PENDING_INVOICE", "AWAITING_TRANSFER"] } },
    data: {
      amount: new Prisma.Decimal(parsed.data.amount),
      currency: parsed.data.currency,
      status: "AWAITING_TRANSFER",
    },
  });
  if (count === 0) back("/admin/orders", "Order not found or already closed.");
  await audit(admin.id, "order.invoiced", "order", parsed.data.orderId, {
    amount: parsed.data.amount,
    currency: parsed.data.currency,
  });
  back("/admin/orders", "Invoice amount saved. The customer can now pay.");
}

/**
 * Confirm bank transfer received → mark PAID and issue the licence in ONE transaction.
 * Idempotent: the status check inside the transaction prevents double licences.
 */
export async function markPaid(formData: FormData) {
  const admin = await requireAdmin();
  const parsed = z
    .object({ orderId: id, verified: z.literal("yes") })
    .safeParse({ orderId: formData.get("orderId"), verified: formData.get("verified") });
  if (!parsed.success)
    back("/admin/orders", "Tick the box confirming you verified the funds in the bank account.");

  const result = await prisma.$transaction(async (tx) => {
    const order = await tx.order.findUnique({ where: { id: parsed.data.orderId } });
    if (!order) return "Order not found.";
    if (order.status !== "AWAITING_TRANSFER") return "Only orders awaiting transfer can be marked paid.";
    if (order.amount == null || !order.currency) return "Set the invoice amount first.";

    const updated = await tx.order.updateMany({
      where: { id: order.id, status: "AWAITING_TRANSFER" },
      data: { status: "PAID", paidAt: new Date() },
    });
    if (updated.count === 0) return "Order was already updated.";

    await tx.licence.create({
      data: {
        key: newLicenceKey(),
        userId: order.userId,
        orderId: order.id,
        productSlug: order.productSlug,
        type: order.licenceType,
      },
    });
    return null;
  });
  if (result) back("/admin/orders", result);

  await audit(admin.id, "order.paid", "order", parsed.data.orderId);
  back("/admin/orders", "Marked as paid. Licence issued and download unlocked for the customer.");
}

export async function cancelOrder(formData: FormData) {
  const admin = await requireAdmin();
  const parsed = id.safeParse(formData.get("orderId"));
  if (!parsed.success) back("/admin/orders", "Invalid order.");
  const { count } = await prisma.order.updateMany({
    where: { id: parsed.data, status: { in: ["PENDING_INVOICE", "AWAITING_TRANSFER"] } },
    data: { status: "CANCELLED" },
  });
  if (count === 0) back("/admin/orders", "Only open orders can be cancelled.");
  await audit(admin.id, "order.cancelled", "order", parsed.data);
  back("/admin/orders", "Order cancelled.");
}

export async function revokeLicence(formData: FormData) {
  const admin = await requireAdmin();
  const parsed = id.safeParse(formData.get("licenceId"));
  if (!parsed.success) back("/admin/orders", "Invalid licence.");
  await prisma.licence.update({ where: { id: parsed.data }, data: { status: "REVOKED" } });
  await audit(admin.id, "licence.revoked", "licence", parsed.data);
  back("/admin/orders", "Licence revoked. Downloads are blocked for it.");
}

/** Register a package already uploaded to the private R2 bucket. */
export async function addPackage(formData: FormData) {
  const admin = await requireAdmin();
  const parsed = z
    .object({
      productSlug: z.string().min(1).max(80),
      version: z.string().trim().regex(/^[\w.\-]{1,40}$/),
      storageKey: z
        .string()
        .trim()
        .min(1)
        .max(300)
        .refine((k) => !k.startsWith("/") && !k.includes(".."), "Invalid key"),
      fileName: z.string().trim().regex(/^[\w.\-]{1,120}$/),
    })
    .safeParse({
      productSlug: formData.get("productSlug"),
      version: formData.get("version"),
      storageKey: formData.get("storageKey"),
      fileName: formData.get("fileName"),
    });
  if (!parsed.success) back("/admin/packages", "Check the fields: version, key and file name.");
  if (!getProduct(parsed.data.productSlug)) back("/admin/packages", "Unknown product.");

  if (isStorageConfigured() && !(await objectExists(parsed.data.storageKey)))
    back("/admin/packages", "That file was not found in the private bucket. Upload it first.");

  try {
    await prisma.$transaction([
      prisma.productPackage.updateMany({
        where: { productSlug: parsed.data.productSlug, isCurrent: true },
        data: { isCurrent: false },
      }),
      prisma.productPackage.create({ data: { ...parsed.data, isCurrent: true } }),
    ]);
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002")
      back("/admin/packages", "That version already exists for this product.");
    throw e;
  }
  await audit(admin.id, "package.added", "product_package", null, {
    productSlug: parsed.data.productSlug,
    version: parsed.data.version,
  });
  back("/admin/packages", "Package registered as the current download.");
}
