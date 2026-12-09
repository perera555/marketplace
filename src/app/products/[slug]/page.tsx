import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StatusBadge } from "@/components/ui/StatusBadge";
import {
  getProduct,
  getPublicProducts,
  isPurchasable,
  offerLabels,
  pricingLabels,
} from "@/data/products";

export function generateStaticParams() {
  return getPublicProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.tagline,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: { title: product.name, description: product.tagline },
  };
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const purchasable = isPurchasable(product);

  return (
    <>
      <section className="bg-navy-900 text-white">
        <div className="container-page py-14 sm:py-20">
          <nav aria-label="Breadcrumb" className="text-sm text-navy-200">
            <Link href="/products" className="hover:text-white">
              Software
            </Link>{" "}
            / <span className="text-white">{product.name}</span>
          </nav>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{product.name}</h1>
            <StatusBadge status={product.status} />
            <Link
              href={product.pricing === "FREE" ? "/free" : "/buy"}
              className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                product.pricing === "FREE"
                  ? "bg-emerald-100 text-emerald-800"
                  : "text-gold-400 ring-1 ring-gold-400/50"
              }`}
            >
              {pricingLabels[product.pricing]}
            </Link>
          </div>
          <p className="mt-4 max-w-2xl text-lg text-navy-100">{product.tagline}</p>
        </div>
      </section>

      <div className="container-page grid gap-10 py-14 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h2 className="text-xl font-semibold">Overview</h2>
          <p className="mt-3 leading-7 text-navy-700">{product.description}</p>

          <h2 className="mt-10 text-xl font-semibold">Technology</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {product.technology.map((t) => (
              <li key={t} className="rounded-full border border-navy-200 px-3 py-1 text-sm text-navy-700">
                {t}
              </li>
            ))}
          </ul>
        </div>

        <aside className="card h-fit p-6">
          <h2 className="font-semibold">Planned options</h2>
          <ul className="mt-3 space-y-2 text-sm text-navy-700">
            {product.plannedOffers.map((o) => (
              <li key={o} className="flex items-center gap-2">
                <span aria-hidden className="size-1.5 rounded-full bg-gold-500" />
                {offerLabels[o]}
              </li>
            ))}
          </ul>

          <div className="mt-6 border-t border-navy-100 pt-6">
            {purchasable ? (
              // Download (free) / checkout (paid) is implemented in Phase F–H.
              <p className="text-sm text-navy-700">
                {product.pricing === "FREE"
                  ? "Free download through your account is coming soon."
                  : "Online checkout is coming soon."}
              </p>
            ) : (
              <p className="text-sm text-navy-700">
                {product.pricing === "FREE"
                  ? "This free product is not yet available to download. Licence terms will be published at release."
                  : "This product is not yet available to purchase. Pricing and licence options will be published at release."}
              </p>
            )}
            {product.demoUrl && (
              <a
                href={product.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline mt-4 w-full"
              >
                View live demo
              </a>
            )}
            <Link href="/contact" className="btn-navy mt-3 w-full">
              Register interest
            </Link>
          </div>

          {product.pricing === "PAID" && (
            <div className="mt-6 rounded-xl bg-navy-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-700">Payment</p>
              <p className="mt-1 text-sm font-semibold text-navy-900">Bank transfer · Bank of Ceylon</p>
              <p className="mt-1 text-xs leading-5 text-navy-700">
                Pay against an official invoice with a unique reference.
              </p>
              <Link href="/payment" className="mt-2 inline-block text-sm font-semibold text-gold-700 hover:underline">
                See bank details →
              </Link>
            </div>
          )}
        </aside>
      </div>
    </>
  );
}
