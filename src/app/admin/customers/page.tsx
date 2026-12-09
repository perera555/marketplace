import type { Metadata } from "next";
import { Suspense } from "react";
import { AdminLoading, AdminShell } from "@/components/admin/AdminShell";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/session";

export const metadata: Metadata = { title: "Customers | Admin", robots: { index: false } };

export default function AdminCustomersPage() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <Customers />
    </Suspense>
  );
}

async function Customers() {
  await requireAdmin();
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
      _count: { select: { orders: true, licences: true, downloads: true } },
    },
  });

  return (
    <AdminShell title="Customers" active="/admin/customers">
      {users.length === 0 ? (
        <p className="text-navy-700">No accounts yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border border-navy-100 text-left text-sm">
            <thead className="bg-navy-50 text-navy-700">
              <tr>
                <th className="px-4 py-2 font-semibold">Name</th>
                <th className="px-4 py-2 font-semibold">Email</th>
                <th className="px-4 py-2 font-semibold">Role</th>
                <th className="px-4 py-2 font-semibold">Orders</th>
                <th className="px-4 py-2 font-semibold">Licences</th>
                <th className="px-4 py-2 font-semibold">Downloads</th>
                <th className="px-4 py-2 font-semibold">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-100">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="px-4 py-2 text-navy-900">{u.name}</td>
                  <td className="px-4 py-2 text-navy-700">{u.email}</td>
                  <td className="px-4 py-2">
                    <span className={`badge ${u.role === "ADMIN" ? "border-gold-600 text-gold-700" : "border-navy-200 text-navy-700"}`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="px-4 py-2">{u._count.orders}</td>
                  <td className="px-4 py-2">{u._count.licences}</td>
                  <td className="px-4 py-2">{u._count.downloads}</td>
                  <td className="px-4 py-2 text-navy-700">{u.createdAt.toLocaleDateString("en-GB")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AdminShell>
  );
}
