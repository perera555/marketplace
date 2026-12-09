import type { Metadata } from "next";
import { Suspense } from "react";
import { AdminLoading, AdminShell, msgFrom } from "@/components/admin/AdminShell";
import { getProduct, getPublicProducts } from "@/data/products";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/session";
import { isStorageConfigured } from "@/lib/storage";
import { addPackage } from "../actions";

export const metadata: Metadata = { title: "Packages | Admin", robots: { index: false } };

export default function AdminPackagesPage({ searchParams }: PageProps<"/admin/packages">) {
  return (
    <Suspense fallback={<AdminLoading />}>
      <Packages searchParams={searchParams} />
    </Suspense>
  );
}

async function Packages({ searchParams }: { searchParams: PageProps<"/admin/packages">["searchParams"] }) {
  await requireAdmin();
  const sp = await searchParams;
  const packages = await prisma.productPackage.findMany({
    orderBy: [{ productSlug: "asc" }, { createdAt: "desc" }],
    include: { _count: { select: { downloads: true } } },
  });
  const input = "mt-1 block w-full border border-navy-200 px-3 py-2 text-sm focus:border-navy-900 focus:outline-none";

  return (
    <AdminShell title="Download packages" active="/admin/packages" msg={msgFrom(sp)}>
      <div className="border-l-[3px] border-navy-900 bg-navy-50 px-4 py-3 text-sm leading-6 text-navy-800">
        <strong>How to add a download:</strong> upload the ZIP to your <strong>private</strong>{" "}
        Cloudflare R2 bucket (never to the website&apos;s public folder or GitHub), then register its
        object key here. Customers only get a 5-minute link after payment is confirmed.
        {!isStorageConfigured() && (
          <span className="mt-2 block text-gold-700">
            R2 is not connected yet: packages can be registered, but downloads stay disabled
            until the R2 environment variables are set.
          </span>
        )}
      </div>

      <form action={addPackage} className="card mt-8 grid gap-4 p-6 sm:grid-cols-2">
        <label className="text-sm text-navy-800">
          Product
          <select name="productSlug" required className={input}>
            {getPublicProducts().map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm text-navy-800">
          Version
          <input name="version" required placeholder="1.0.0" pattern="[\w.\-]{1,40}" className={input} />
        </label>
        <label className="text-sm text-navy-800">
          R2 object key
          <input name="storageKey" required placeholder="cineflix/cineflix-1.0.0.zip" className={input} />
        </label>
        <label className="text-sm text-navy-800">
          File name customers receive
          <input name="fileName" required placeholder="cineflix-1.0.0.zip" pattern="[\w.\-]{1,120}" className={input} />
        </label>
        <div className="sm:col-span-2">
          <button className="btn-navy">Register as current download</button>
        </div>
      </form>

      <h2 className="mt-12 text-xl text-navy-900">Registered packages</h2>
      {packages.length === 0 ? (
        <p className="mt-4 text-sm text-navy-700">None yet.</p>
      ) : (
        <table className="mt-4 w-full border border-navy-100 text-left text-sm">
          <thead className="bg-navy-50 text-navy-700">
            <tr>
              <th className="px-4 py-2 font-semibold">Product</th>
              <th className="px-4 py-2 font-semibold">Version</th>
              <th className="px-4 py-2 font-semibold">File</th>
              <th className="px-4 py-2 font-semibold">Current</th>
              <th className="px-4 py-2 font-semibold">Downloads</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-navy-100">
            {packages.map((p) => (
              <tr key={p.id}>
                <td className="px-4 py-2">{getProduct(p.productSlug)?.name ?? p.productSlug}</td>
                <td className="px-4 py-2 font-mono">{p.version}</td>
                <td className="px-4 py-2 font-mono text-xs">{p.fileName}</td>
                <td className="px-4 py-2">{p.isCurrent ? "Yes" : "-"}</td>
                <td className="px-4 py-2">{p._count.downloads}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </AdminShell>
  );
}
