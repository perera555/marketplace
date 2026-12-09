import type { Metadata } from "next";
import { Suspense } from "react";
import { AdminLoading, AdminShell, msgFrom } from "@/components/admin/AdminShell";
import { getProduct } from "@/data/products";
import { OrderStatus } from "@/generated/prisma/enums";
import {
  formatMoney,
  licenceTypeLabels,
  orderStatusLabels,
  SUPPORTED_CURRENCIES,
} from "@/lib/commerce";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/session";
import { cancelOrder, markPaid, revokeLicence, setInvoice } from "../actions";

export const metadata: Metadata = { title: "Orders | Admin", robots: { index: false } };

export default function AdminOrdersPage({ searchParams }: PageProps<"/admin/orders">) {
  return (
    <Suspense fallback={<AdminLoading />}>
      <Orders searchParams={searchParams} />
    </Suspense>
  );
}

async function Orders({ searchParams }: { searchParams: PageProps<"/admin/orders">["searchParams"] }) {
  await requireAdmin();
  const sp = await searchParams;
  const status =
    typeof sp.status === "string" && sp.status in OrderStatus
      ? (sp.status as OrderStatus)
      : undefined;

  const orders = await prisma.order.findMany({
    where: status ? { status } : undefined,
    orderBy: { createdAt: "desc" },
    take: 100,
    include: {
      user: { select: { name: true, email: true } },
      licence: { select: { id: true, key: true, status: true } },
    },
  });

  const filters = [undefined, ...Object.keys(OrderStatus)] as (OrderStatus | undefined)[];
  const input = "border border-navy-200 px-3 py-2 text-sm focus:border-navy-900 focus:outline-none";

  return (
    <AdminShell title="Orders & payments" active="/admin/orders" msg={msgFrom(sp)}>
      <nav aria-label="Filter orders" className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <a
            key={f ?? "all"}
            href={f ? `/admin/orders?status=${f}` : "/admin/orders"}
            className={`badge px-3 py-1 ${f === status ? "border-navy-900 bg-navy-900 text-white" : "border-navy-200 text-navy-700 hover:border-navy-900"}`}
          >
            {f ? orderStatusLabels[f] : "All"}
          </a>
        ))}
      </nav>

      <div className="mt-6 border-l-[3px] border-gold-600 bg-gold-50 px-4 py-3 text-sm text-gold-700">
        Only mark an order paid after you see the money in your {""}
        <strong>bank account</strong> with the matching reference. Never rely on a customer&apos;s
        screenshot or message.
      </div>

      {orders.length === 0 ? (
        <p className="mt-8 text-navy-700">No orders.</p>
      ) : (
        <ul className="mt-8 space-y-5">
          {orders.map((o) => (
            <li key={o.id} className="card">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-navy-100 px-5 py-4">
                <div>
                  <p className="font-mono text-sm font-semibold text-navy-900">{o.reference}</p>
                  <p className="mt-1 font-semibold text-navy-900">
                    {getProduct(o.productSlug)?.name ?? o.productSlug} ·{" "}
                    {licenceTypeLabels[o.licenceType]}
                  </p>
                  <p className="text-sm text-navy-700">
                    {o.user.name} · {o.user.email} · {o.createdAt.toLocaleString("en-GB")}
                  </p>
                  {o.customerNote && (
                    <p className="mt-2 max-w-xl border-l-2 border-navy-200 pl-3 text-sm text-navy-700">
                      {o.customerNote}
                    </p>
                  )}
                </div>
                <div className="text-right">
                  <span className="badge border-navy-900 text-navy-900">{orderStatusLabels[o.status]}</span>
                  <p className="mt-2 font-semibold text-navy-900">{formatMoney(o.amount, o.currency)}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-end gap-6 px-5 py-4">
                {(o.status === "PENDING_INVOICE" || o.status === "AWAITING_TRANSFER") && (
                  <form action={setInvoice} className="flex flex-wrap items-end gap-2">
                    <input type="hidden" name="orderId" value={o.id} />
                    <label className="text-xs text-navy-700">
                      Amount
                      <input
                        name="amount"
                        inputMode="decimal"
                        required
                        pattern="\d{1,10}(\.\d{1,2})?"
                        defaultValue={o.amount?.toString() ?? ""}
                        className={`${input} mt-1 block w-32`}
                      />
                    </label>
                    <label className="text-xs text-navy-700">
                      Currency
                      <select name="currency" defaultValue={o.currency ?? "LKR"} className={`${input} mt-1 block`}>
                        {SUPPORTED_CURRENCIES.map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                    </label>
                    <button className="btn-outline py-2">
                      {o.status === "PENDING_INVOICE" ? "Issue invoice" : "Update amount"}
                    </button>
                  </form>
                )}

                {o.status === "AWAITING_TRANSFER" && (
                  <form action={markPaid} className="flex flex-wrap items-center gap-3 border-l border-navy-100 pl-6">
                    <input type="hidden" name="orderId" value={o.id} />
                    <label className="flex items-center gap-2 text-sm text-navy-800">
                      <input type="checkbox" name="verified" value="yes" required className="size-4" />
                      I verified the funds in the bank account
                    </label>
                    <button className="btn-navy py-2">Mark paid &amp; unlock download</button>
                  </form>
                )}

                {(o.status === "PENDING_INVOICE" || o.status === "AWAITING_TRANSFER") && (
                  <form action={cancelOrder} className="ml-auto">
                    <input type="hidden" name="orderId" value={o.id} />
                    <button className="text-sm text-red-800 underline underline-offset-4">Cancel order</button>
                  </form>
                )}

                {o.licence && (
                  <div className="flex flex-wrap items-center gap-4 text-sm">
                    <span className="text-navy-700">
                      Licence <span className="font-mono font-semibold text-navy-900">{o.licence.key}</span> (
                      {o.licence.status})
                    </span>
                    {o.licence.status === "ACTIVE" && (
                      <form action={revokeLicence}>
                        <input type="hidden" name="licenceId" value={o.licence.id} />
                        <button className="text-red-800 underline underline-offset-4">Revoke</button>
                      </form>
                    )}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </AdminShell>
  );
}
