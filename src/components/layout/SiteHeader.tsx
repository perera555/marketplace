import Link from "next/link";
import { Suspense } from "react";
import { AccountLink, AccountLinkFallback } from "./AccountLink";
import { bankTransfer, mainNav, site } from "@/lib/site";

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label={`${site.name} home`}>
      <span
        aria-hidden
        className="font-display flex size-10 items-center justify-center border-2 border-gold-500 bg-navy-900 text-lg text-gold-400"
      >
        D
      </span>
      <span className="leading-tight">
        <span
          className={`font-display block text-base tracking-wide ${dark ? "text-white" : "text-navy-900"}`}
        >
          DHANUSHKA
        </span>
        <span
          className={`block text-[10px] font-semibold uppercase tracking-[0.28em] ${
            dark ? "text-gold-400" : "text-gold-700"
          }`}
        >
          Software Marketplace
        </span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-white shadow-[0_1px_0_0_var(--color-navy-100)]">
      {/* Top bar */}
      <div className="bg-navy-950 text-navy-100">
        <div className="container-page flex h-9 items-center justify-between text-xs">
          <p className="hidden sm:block">Professional web applications · Made in Sri Lanka</p>
          <div className="flex items-center gap-4">
            <Link href="/payment" className="hidden hover:text-white md:block">
              Payment by bank transfer · {bankTransfer.bankName}
            </Link>
            <span aria-hidden className="hidden text-navy-600 md:inline">|</span>
            <Link href="/login" className="hover:text-white">
              Customer login
            </Link>
            <span aria-hidden className="text-navy-600">|</span>
            <Link href="/admin/login" className="font-semibold text-gold-400 hover:text-gold-100">
              Admin login
            </Link>
          </div>
        </div>
      </div>

      <div className="container-page flex h-[72px] items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block border-b-2 border-transparent px-3 py-6 text-sm font-medium text-navy-800 hover:border-gold-500 hover:text-navy-950"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto hidden sm:block lg:ml-0">
          <Suspense fallback={<AccountLinkFallback />}>
            <AccountLink />
          </Suspense>
        </div>
        {/* Mobile menu: native <details>, no client JS required */}
        <details className="relative lg:hidden">
          <summary className="flex cursor-pointer list-none items-center border border-navy-200 px-4 py-2 text-sm font-semibold text-navy-900 hover:bg-navy-50 [&::-webkit-details-marker]:hidden">
            Menu
          </summary>
          <nav
            aria-label="Mobile"
            className="absolute right-0 mt-2 w-60 border border-navy-100 border-t-[3px] border-t-gold-500 bg-white shadow-lg"
          >
            <ul className="divide-y divide-navy-100">
              {[
                ...mainNav,
                { href: "/account", label: "My account" },
                { href: "/login", label: "Customer login" },
                { href: "/admin/login", label: "Admin login" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block px-4 py-3 text-sm text-navy-800 hover:bg-navy-50"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </details>
      </div>
    </header>
  );
}
