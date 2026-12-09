import Link from "next/link";
import type { ReactNode } from "react";

const nav = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/orders", label: "Orders & payments" },
  { href: "/admin/customers", label: "Customers" },
  { href: "/admin/packages", label: "Download packages" },
];

export function AdminShell({
  title,
  active,
  msg,
  children,
}: {
  title: string;
  active: string;
  msg?: string;
  children: ReactNode;
}) {
  return (
    <div className="container-page grid gap-8 py-10 lg:grid-cols-[220px_1fr]">
      <aside>
        <p className="eyebrow">Admin</p>
        <nav aria-label="Admin" className="mt-4 border border-navy-100">
          <ul className="divide-y divide-navy-100">
            {nav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={n.href === active ? "page" : undefined}
                  className={`block px-4 py-3 text-sm ${
                    n.href === active
                      ? "border-l-[3px] border-gold-500 bg-navy-900 font-semibold text-white"
                      : "text-navy-800 hover:bg-navy-50"
                  }`}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link href="/account" className="mt-4 block text-sm text-navy-700 hover:text-navy-900">
          ← My account
        </Link>
      </aside>
      <div>
        <h1 className="text-3xl text-navy-900">{title}</h1>
        <div aria-hidden className="mt-3 h-[3px] w-12 bg-gold-500" />
        {msg && (
          <p role="status" className="mt-6 border-l-[3px] border-navy-900 bg-navy-50 px-4 py-3 text-sm text-navy-900">
            {msg}
          </p>
        )}
        <div className="mt-8">{children}</div>
      </div>
    </div>
  );
}

export function AdminLoading() {
  return <p className="container-page py-14 text-navy-700">Loading admin…</p>;
}

export function msgFrom(sp: Record<string, string | string[] | undefined>) {
  return typeof sp.msg === "string" ? sp.msg.slice(0, 200) : undefined;
}
