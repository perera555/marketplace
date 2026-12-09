import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AdminLoading, AdminShell } from "@/components/admin/AdminShell";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/session";
import { isStorageConfigured } from "@/lib/storage";

export const metadata: Metadata = { title: "Admin", robots: { index: false } };

export default function AdminPage() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <Overview />
    </Suspense>
  );
}

async function Overview() {
  await requireAdmin();
  const [customers, pendingInvoice, awaitingTransfer, paid, downloads, recent] = await Promise.all([
    prisma.user.count({ where: { role: "CUSTOMER" } }),
    prisma.order.count({ where: { status: "PENDING_INVOICE" } }),
    prisma.order.count({ where: { status: "AWAITING_TRANSFER" } }),
    prisma.order.count({ where: { status: "PAID" } }),
    prisma.downloadEvent.count(),
    prisma.auditLog.findMany({ orderBy: { createdAt: "desc" }, take: 10 }),
  ]);

  const stats = [
    { label: "Need invoice", value: pendingInvoice, href: "/admin/orders?status=PENDING_INVOICE" },
    { label: "Awaiting transfer", value: awaitingTransfer, href: "/admin/orders?status=AWAITING_TRANSFER" },
    { label: "Paid orders", value: paid, href: "/admin/orders?status=PAID" },
    { label: "Customers", value: customers, href: "/admin/customers" },
    { label: "Downloads", value: downloads, href: "/admin/packages" },
  ];

  return (
    <AdminShell title="Overview" active="/admin">
      {!isStorageConfigured() && (
        <p className="mb-6 border-l-[3px] border-gold-600 bg-gold-50 px-4 py-3 text-sm text-gold-700">
          Private file storage (Cloudflare R2) is not connected yet, so downloads show
          &ldquo;being prepared&rdquo;. See docs/DEPLOYMENT.md.
        </p>
      )}
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {stats.map((s) => (
          <li key={s.label}>
            <Link href={s.href} className="card block p-5 hover:border-navy-900">
              <p className="font-display text-3xl text-navy-900">{s.value}</p>
              <p className="mt-1 text-sm text-navy-700">{s.label}</p>
            </Link>
          </li>
        ))}
      </ul>

      <h2 className="mt-12 text-xl text-navy-900">Recent activity</h2>
      {recent.length === 0 ? (
        <p className="mt-4 text-sm text-navy-700">No activity yet.</p>
      ) : (
        <table className="mt-4 w-full border border-navy-100 text-left text-sm">
          <thead className="bg-navy-50 text-navy-700">
            <tr>
              <th className="px-4 py-2 font-semibold">When</th>
              <th className="px-4 py-2 font-semibold">Action</th>
              <th className="px-4 py-2 font-semibold">Entity</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-navy-100">
            {recent.map((a) => (
              <tr key={a.id}>
                <td className="px-4 py-2 text-navy-700">{a.createdAt.toLocaleString("en-GB")}</td>
                <td className="px-4 py-2 font-mono text-navy-900">{a.action}</td>
                <td className="px-4 py-2 text-navy-700">{a.entity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </AdminShell>
  );
}
