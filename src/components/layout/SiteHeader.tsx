import Link from "next/link";
import { mainNav, site } from "@/lib/site";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label={`${site.name} home`}>
      <span
        aria-hidden
        className="flex size-9 items-center justify-center rounded-lg bg-gold-500 text-base font-black text-navy-950"
      >
        D
      </span>
      <span className="leading-tight">
        <span className="block text-sm font-bold text-white">Dhanushka</span>
        <span className="block text-[11px] font-medium uppercase tracking-[0.2em] text-gold-400">
          Software
        </span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy-950/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-md px-3 py-2 text-sm font-medium text-navy-100 hover:bg-white/10 hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link href="/products" className="btn-gold hidden sm:inline-flex">
          Browse software
        </Link>
        {/* Mobile menu: native <details>, no client JS required */}
        <details className="relative lg:hidden">
          <summary className="flex cursor-pointer list-none items-center rounded-md px-3 py-2 text-sm font-semibold text-white hover:bg-white/10 [&::-webkit-details-marker]:hidden">
            Menu
          </summary>
          <nav
            aria-label="Mobile"
            className="absolute right-0 mt-2 w-56 rounded-xl border border-navy-800 bg-navy-900 p-2 shadow-xl"
          >
            <ul>
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block rounded-md px-3 py-2 text-sm text-navy-100 hover:bg-white/10 hover:text-white"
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
