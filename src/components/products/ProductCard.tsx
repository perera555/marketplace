import Link from "next/link";
import { pricingLabels, type Product } from "@/data/products";
import { StatusBadge } from "@/components/ui/StatusBadge";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex h-full flex-col border border-navy-100 bg-white transition-colors hover:border-navy-900"
    >
      <div className="flex h-36 items-center justify-center border-b-[3px] border-gold-500 bg-navy-900">
        <span aria-hidden className="font-display text-5xl text-white">
          {product.name.charAt(0)}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-700">
            {product.category}
          </p>
          <div className="flex gap-1.5">
            <span
              className={`badge ${
                product.pricing === "FREE"
                  ? "border-emerald-700 text-emerald-800"
                  : "border-navy-900 text-navy-900"
              }`}
            >
              {pricingLabels[product.pricing]}
            </span>
            <StatusBadge status={product.status} />
          </div>
        </div>
        <h3 className="font-display mt-3 text-xl text-navy-900">{product.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-navy-700">{product.tagline}</p>
        <p className="mt-5 border-t border-navy-100 pt-4 text-sm font-semibold text-navy-900 group-hover:text-gold-700">
          View details →
        </p>
      </div>
    </Link>
  );
}
