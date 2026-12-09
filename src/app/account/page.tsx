import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { SignOutButton } from "@/components/auth/SignOutButton";
import { PageHeader } from "@/components/ui/PageHeader";
import { getProduct } from "@/data/products";
import { formatMoney, licenceTypeLabels, orderStatusLabels } from "@/lib/commerce";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { bankTransfer } from "@/lib/site";

export const metadata: Metadata = {
  title: "My account",
  robots: { index: false },
};

const notices: Record<string, string> = {
  requested:
    "Purchase request received. We will issue your invoice with the amount shortly; it will appear below.",
  existing: "You already have an open order for this product.",
  claimed: "Your free licence has been issued.",
  owned: "You already have a licence for this product.",
};
const errors: Record<string, string> = {
  invalid: "Something was wrong with that request. Please try again.",
  unavailable: "That product is not available to order yet.",
  notadmin:
    "This account does not have admin access. To make it an admin, run on your computer: npm run admin:promote -- your-email, then sign in again.",
};

export default function AccountPage({ searchParams }: PageProps<"/account">) {
  return (
    <>
      <PageHeader eyebrow="Customer area" title="My account" />
      <Suspense fallback={<p className="container-page py-14 text-navy-700">Loading your account…</p>}>
        <AccountContent searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function AccountContent({ searchParams }: { searchParams: PageProps<"/account">["searchParams"] }) {
  const user = await requireUser("/account");
  const sp = await searchParams;
  const notice = typeof sp.notice === "string" ? notices[sp.notice] : undefined;
  const error = typeof sp.error === "string" ? errors[sp.error] : undefined;

  // Ownership: every query is scoped to the signed-in user's id.
  const [orders, licences] = await Promise.all([
    prisma.order.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        reference: true,
        productSlug: true,
        licenceType: true,
        status: true,
        amount: true,
        currency: true,
        createdAt: true,
      },
    }),
    prisma.licence.findMany({
      where: { userId: user.id },
      orderBy: { issuedAt: "desc" },
      select: {
        id: true,
        key: true,
        productSlug: true,
        type: true,
        status: true,
        issuedAt: true,
        expiresAt: true,
      },
    }),
  ]);

  return (
    <div className="container-page py-12">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-navy-100 pb-6">
        <div>
          <p className="text-sm text-navy-600">Signed in as</p>
          <p className="font-semibold text-navy-900">
            {user.name} · {user.email}
          </p>
        </div>
        <div className="flex gap-3">
          {user.role === "ADMIN" && (
            <Link href="/admin" className="btn-gold">
              Admin panel
            </Link>
          )}
          <SignOutButton className="btn-outline" />
        </div>
      </div>

      {notice && (
        <p role="status" className="mt-6 border-l-[3px] border-emerald-700 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
          {notice}
        </p>
      )}
      {error && (
        <p role="alert" className="mt-6 border-l-[3px] border-red-700 bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}
        </p>
      )}

      {/* Licences & downloads */}
      <section className="mt-10" aria-labelledby="licences">
        <h2 id="licences" className="text-2xl text-navy-900">
          Licences &amp; downloads
        </h2>
        <div aria-hidden className="mt-3 h-[3px] w-12 bg-gold-500" />
        {licences.length === 0 ? (
          <p className="mt-6 text-navy-700">
            No licences yet. Your download appears here as soon as your payment is confirmed.
          </p>
        ) : (
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {licences.map((l) => {
              const product = getProduct(l.productSlug);
              const active = l.status === "ACTIVE" && (!l.expiresAt || l.expiresAt > new Date());
              return (
                <li key={l.id} className="card border-t-[3px] border-t-navy-900 p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl text-navy-900">
                      {product?.name ?? l.productSlug}
                    </h3>
                    <span
                      className={`badge ${active ? "border-emerald-700 text-emerald-800" : "border-red-700 text-red-800"}`}
                    >
                      {active ? "Active" : "Inactive"}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-navy-700">{licenceTypeLabels[l.type]} licence</p>
                  <p className="mt-3 text-xs text-navy-600">Licence key</p>
                  <p className="select-all font-mono text-sm font-semibold text-navy-900">{l.key}</p>
                  {active ? (
                    <a
                      href={`/api/downloads/${l.id}`}
                      className="btn-navy mt-5 w-full"
                      rel="nofollow"
                    >
                      Download
                    </a>
                  ) : (
                    <p className="mt-5 text-sm text-red-800">This licence is not active.</p>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Orders */}
      <section className="mt-14" aria-labelledby="orders">
        <h2 id="orders" className="text-2xl text-navy-900">
          Orders
        </h2>
        <div aria-hidden className="mt-3 h-[3px] w-12 bg-gold-500" />
        {orders.length === 0 ? (
          <p className="mt-6 text-navy-700">
            No orders yet.{" "}
            <Link href="/buy" className="link-gold">
              Browse software
            </Link>
          </p>
        ) : (
          <ul className="mt-6 space-y-4">
            {orders.map((o) => {
              const product = getProduct(o.productSlug);
              return (
                <li key={o.id} id={`order-${o.id}`} className="card scroll-mt-32">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-navy-100 px-6 py-4">
                    <div>
                      <p className="font-semibold text-navy-900">
                        {product?.name ?? o.productSlug} · {licenceTypeLabels[o.licenceType]}
                      </p>
                      <p className="text-xs text-navy-600">
                        Ordered {o.createdAt.toLocaleDateString("en-GB")}
                      </p>
                    </div>
                    <span className="badge border-navy-900 text-navy-900">
                      {orderStatusLabels[o.status]}
                    </span>
                  </div>
                  <dl className="grid gap-4 px-6 py-4 text-sm sm:grid-cols-3">
                    <div>
                      <dt className="text-xs text-navy-600">Payment reference</dt>
                      <dd className="select-all font-mono font-semibold text-navy-900">{o.reference}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-navy-600">Amount</dt>
                      <dd className="font-semibold text-navy-900">{formatMoney(o.amount, o.currency)}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-navy-600">Next step</dt>
                      <dd className="text-navy-800">
                        {o.status === "PENDING_INVOICE" && "We are preparing your invoice."}
                        {o.status === "AWAITING_TRANSFER" && "Pay by bank transfer using the reference."}
                        {o.status === "PAID" && "Paid. Your licence is above."}
                        {o.status === "CANCELLED" && "This order was cancelled."}
                        {o.status === "REFUNDED" && "This order was refunded."}
                      </dd>
                    </div>
                  </dl>
                  {o.status === "AWAITING_TRANSFER" && (
                    <div className="border-t border-navy-100 bg-navy-50 px-6 py-4 text-sm">
                      <p className="font-semibold text-navy-900">Bank transfer details</p>
                      <p className="mt-1 text-navy-800">
                        {bankTransfer.bankName}
                        {bankTransfer.accountName ? ` · ${bankTransfer.accountName}` : ""} · Account{" "}
                        <span className="font-mono font-semibold">{bankTransfer.accountNumber}</span> ·{" "}
                        {bankTransfer.branch} ({bankTransfer.branchCode}) · SWIFT {bankTransfer.swift}
                      </p>
                      <p className="mt-1 text-navy-700">
                        Write <span className="font-mono font-semibold">{o.reference}</span> in the
                        transfer description. Your download unlocks after we confirm the funds.
                      </p>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
