import Link from "next/link";
import { pricingLabels, type Product } from "@/data/products";
import { StatusBadge } from "@/components/ui/StatusBadge";

// Cover gradients in the navy/gold palette, picked deterministically per product.
const covers = [
  "from-navy-900 via-navy-800 to-navy-600",
  "from-navy-950 via-navy-900 to-gold-700",
  "from-navy-800 via-navy-900 to-navy-950",
  "from-gold-700 via-navy-900 to-navy-950",
];

function coverFor(slug: string) {
  let h = 0;
  for (const c of slug) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return covers[h % covers.length];
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-gold-400 hover:shadow-xl hover:shadow-navy-900/10"
    >
      <div
        className={`relative flex h-40 items-center justify-center overflow-hidden bg-gradient-to-br ${coverFor(product.slug)}`}
      >
        <div aria-hidden className="bg-grid-dark absolute inset-0" />
        <span
          aria-hidden
          className="font-display relative text-5xl font-semibold text-white/90 transition duration-300 group-hover:scale-110"
        >
          {product.name.charAt(0)}
          <span className="text-gold-400">.</span>
        </span>
        <div className="absolute right-3 top-3">
          <StatusBadge status={product.status} />
        </div>
        <span
          className={`absolute left-3 top-3 rounded-full px-2.5 py-0.5 text-xs font-bold ${
            product.pricing === "FREE"
              ? "bg-emerald-100 text-emerald-800"
              : "bg-navy-950/70 text-gold-400 ring-1 ring-gold-400/40"
          }`}
        >
          {pricingLabels[product.pricing]}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-700">
          {product.category}
        </p>
        <h3 className="mt-1.5 text-lg font-semibold text-navy-900">{product.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-navy-700">{product.tagline}</p>
        <div className="mt-5 flex items-center justify-between border-t border-navy-100 pt-4">
          <ul className="flex gap-1.5">
            {product.technology.slice(0, 2).map((t) => (
              <li key={t} className="rounded-md bg-navy-50 px-2 py-0.5 text-[11px] font-medium text-navy-700">
                {t}
              </li>
            ))}
          </ul>
          <span className="text-sm font-semibold text-navy-900 transition group-hover:translate-x-0.5 group-hover:text-gold-700">
            Details <span aria-hidden>→</span>
          </span>
        </div>
      </div>
    </Link>
  );
}
