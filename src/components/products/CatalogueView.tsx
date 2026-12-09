import Link from "next/link";
import { ProductCard } from "@/components/products/ProductCard";
import { getProductsByPricing, getPublicProducts, type Product } from "@/data/products";

export type CatalogueTab = "all" | "free" | "buy";

const tabs: { key: CatalogueTab; href: string; label: string }[] = [
  { key: "all", href: "/products", label: "All software" },
  { key: "free", href: "/free", label: "Free" },
  { key: "buy", href: "/buy", label: "Buy" },
];

function countFor(tab: CatalogueTab) {
  if (tab === "free") return getProductsByPricing("FREE").length;
  if (tab === "buy") return getProductsByPricing("PAID").length;
  return getPublicProducts().length;
}

export function CatalogueView({
  active,
  products,
  emptyText,
}: {
  active: CatalogueTab;
  products: Product[];
  emptyText: string;
}) {
  const categories = [...new Set(products.map((p) => p.category))].sort();

  return (
    <div className="container-page py-12">
      <nav aria-label="Catalogue filter">
        <ul className="inline-flex rounded-xl border border-navy-100 bg-navy-50 p-1">
          {tabs.map((t) => {
            const isActive = t.key === active;
            return (
              <li key={t.key}>
                <Link
                  href={t.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${
                    isActive
                      ? "bg-navy-900 text-white shadow"
                      : "text-navy-700 hover:bg-white hover:text-navy-900"
                  }`}
                >
                  {t.label}
                  <span
                    className={`rounded-full px-1.5 text-[11px] ${
                      isActive ? "bg-gold-500 text-navy-950" : "bg-navy-100 text-navy-700"
                    }`}
                  >
                    {countFor(t.key)}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {products.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-navy-200 bg-navy-50/50 px-6 py-16 text-center">
          <p className="font-display text-2xl text-navy-900">Nothing here yet</p>
          <p className="mx-auto mt-2 max-w-md text-navy-700">{emptyText}</p>
          <Link href="/products" className="btn-navy mt-6">
            Browse all software
          </Link>
        </div>
      ) : (
        categories.map((category) => (
          <section key={category} className="mt-12" aria-labelledby={`cat-${category}`}>
            <h2 id={`cat-${category}`} className="text-2xl font-semibold">
              {category}
            </h2>
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products
                .filter((p) => p.category === category)
                .map((p) => (
                  <li key={p.slug}>
                    <ProductCard product={p} />
                  </li>
                ))}
            </ul>
          </section>
        ))
      )}
    </div>
  );
}
