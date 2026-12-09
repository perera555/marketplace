import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/session";
import { isStorageConfigured, signedDownloadUrl } from "@/lib/storage";

/**
 * Secure download. Every request is checked on the server:
 *  1. signed in
 *  2. the licence belongs to this user (not guessable: we look up by id AND userId)
 *  3. licence ACTIVE and not expired, and its order is PAID
 *  4. a current package exists for the product
 * Then the event is logged and the user is redirected to a 5-minute private R2 link.
 * The storage location itself is never shown on the website.
 */
export async function GET(
  request: Request,
  { params }: RouteContext<"/api/downloads/[licenceId]">,
) {
  const { licenceId } = await params;
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.redirect(new URL(`/login?next=/account`, request.url), 303);
  }

  const licence = await prisma.licence.findFirst({
    where: { id: licenceId, userId: user.id },
    select: {
      id: true,
      status: true,
      expiresAt: true,
      productSlug: true,
      order: { select: { status: true } },
    },
  });

  // Same response for "not yours" and "does not exist" (no information leak).
  if (!licence) return text("Download not found.", 404);
  if (licence.status !== "ACTIVE" || (licence.expiresAt && licence.expiresAt <= new Date()))
    return text("This licence is not active.", 403);
  if (licence.order.status !== "PAID") return text("Payment has not been confirmed for this order.", 403);

  const pkg = await prisma.productPackage.findFirst({
    where: { productSlug: licence.productSlug, isCurrent: true },
    orderBy: { createdAt: "desc" },
    select: { id: true, storageKey: true, fileName: true },
  });
  if (!pkg || !isStorageConfigured())
    return text("The download for this product is being prepared. Please check back soon or contact us.", 503);

  await prisma.downloadEvent.create({
    data: { userId: user.id, licenceId: licence.id, packageId: pkg.id },
  });

  const url = await signedDownloadUrl(pkg.storageKey, pkg.fileName);
  const res = NextResponse.redirect(url, 303);
  res.headers.set("Cache-Control", "no-store");
  res.headers.set("Referrer-Policy", "no-referrer");
  return res;
}

function text(message: string, status: number) {
  return new NextResponse(message, {
    status,
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}
