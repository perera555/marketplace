import Link from "next/link";
import { site } from "@/lib/site";
import { Logo } from "./SiteHeader";

const columns = [
  {
    title: "Marketplace",
    links: [
      { href: "/products", label: "All software" },
      { href: "/free", label: "Free software" },
      { href: "/buy", label: "Buy software" },
      { href: "/services", label: "Services" },
      { href: "/pricing", label: "Pricing" },
      { href: "/payment", label: "Payment methods" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
      { href: "/faq", label: "FAQ" },
      { href: "/account", label: "My account" },
      { href: "/admin/login", label: "Admin login" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/legal/terms", label: "Terms" },
      { href: "/legal/privacy", label: "Privacy" },
      { href: "/legal/licence", label: "Licensing" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t-[3px] border-gold-500 bg-navy-950 text-navy-100">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div>
          <Logo dark />
          <p className="mt-4 text-sm leading-6 text-navy-200">{site.description}</p>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">
              {col.title}
            </h2>
            <ul className="mt-4 space-y-2">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-navy-200 hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-navy-200 sm:flex-row sm:justify-between">
          <p>© Dhanushka Perera. All rights reserved.</p>
          <p>Made in Sri Lanka</p>
        </div>
      </div>
    </footer>
  );
}
