import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/products/ProductCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import {
  getProductsByPricing,
  getPublicProducts,
  offerLabels,
  type OfferType,
} from "@/data/products";
import { bankTransfer } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const offers: { type: OfferType; text: string }[] = [
  {
    type: "SOURCE_CODE",
    text: "A licensed copy of the application source code with documentation and clear licence terms.",
  },
  {
    type: "INSTALLATION",
    text: "We configure and deploy the application on your own hosting and domain, quoted per project.",
  },
  {
    type: "WHITE_LABEL",
    text: "Your branding and configuration on a proven product, where the code and assets permit it.",
  },
  {
    type: "HOSTED_SUBSCRIPTION",
    text: "A fully hosted service operated for you. Planned for selected applications only.",
  },
];

const principles = [
  {
    title: "Honest product status",
    text: "Every listing is clearly labelled Coming Soon, Beta or Available. You only pay for what is ready to deliver.",
  },
  {
    title: "Clear licensing",
    text: "Written licence terms for every package, with third-party components and their notices kept intact.",
  },
  {
    title: "Secure delivery",
    text: "Packages are delivered through private, time-limited download links tied to your licence.",
  },
  {
    title: "Direct developer support",
    text: "You deal directly with the developer who built the software, not a reseller.",
  },
];

export default function HomePage() {
  const featured = getPublicProducts().filter((p) => p.featured);

  return (
    <>
      {/* Hero */}
      <section className="border-b border-navy-100 bg-white">
        <div className="container-page grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="eyebrow">Independent software developer · Sri Lanka</p>
            <h1 className="mt-5 text-4xl leading-tight text-navy-900 sm:text-5xl">
              Professional Software Solutions for Business
            </h1>
            <div aria-hidden className="mt-6 h-[3px] w-20 bg-gold-500" />
            <p className="mt-6 max-w-xl text-lg leading-8 text-navy-700">
              Ready-built web applications available as source-code licences,
              installation services and white-label packages, developed and supported
              directly by the developer.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/products" className="btn-navy px-7 py-3">
                View Software Catalogue
              </Link>
              <Link href="/services" className="btn-outline px-7 py-3">
                Our Services
              </Link>
            </div>
          </div>

          <aside className="border border-navy-100 bg-navy-50">
            <div className="border-b-[3px] border-gold-500 bg-navy-900 px-6 py-4">
              <p className="font-display text-lg text-white">At a glance</p>
            </div>
            <dl className="divide-y divide-navy-100">
              {[
                ["Products listed", `${getPublicProducts().length} applications`],
                ["Free software", `${getProductsByPricing("FREE").length} listed`],
                ["Buy software", `${getProductsByPricing("PAID").length} listed`],
                ["Technology", "Next.js · React · TypeScript"],
                ["Payment", `Bank transfer · ${bankTransfer.bankName}`],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between gap-4 px-6 py-3.5">
                  <dt className="text-sm text-navy-600">{k}</dt>
                  <dd className="text-right text-sm font-semibold text-navy-900">{v}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      {/* Launch notice */}
      <div className="border-b border-navy-100 bg-navy-50">
        <p className="container-page py-3 text-center text-sm text-navy-700">
          <strong className="text-navy-900">Notice:</strong> products are being prepared
          for release. Purchasing opens once each product has passed its final checks.
        </p>
      </div>

      {/* Featured products */}
      <section className="container-page py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle eyebrow="Catalogue" title="Featured Software" />
          <Link href="/products" className="link-gold text-sm">
            View all software →
          </Link>
        </div>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </section>

      {/* Free / Buy */}
      <section className="border-y border-navy-100 bg-navy-50">
        <div className="container-page grid gap-6 py-16 md:grid-cols-2">
          <Link href="/free" className="group card flex flex-col p-8 hover:border-navy-900">
            <p className="eyebrow">Free</p>
            <h2 className="mt-3 text-2xl text-navy-900">Free Software</h2>
            <p className="mt-2 flex-1 text-navy-700">
              Download and use at no cost, under each product&apos;s licence terms.
            </p>
            <p className="mt-6 text-sm font-semibold text-navy-900 group-hover:text-gold-700">
              Browse free software →
            </p>
          </Link>
          <Link href="/buy" className="group flex flex-col border border-navy-900 bg-navy-900 p-8 text-white hover:bg-navy-800">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">Buy</p>
            <h2 className="mt-3 text-2xl">Premium Software</h2>
            <p className="mt-2 flex-1 text-navy-100">
              Source-code licences, installation and white-label options for business.
            </p>
            <p className="mt-6 text-sm font-semibold text-gold-400">Browse premium software →</p>
          </Link>
        </div>
      </section>

      {/* Offers */}
      <section className="container-page py-20">
        <SectionTitle eyebrow="Ways to buy" title="Choose the Option That Fits" center />
        <ul className="mt-12 grid border-l border-t border-navy-100 sm:grid-cols-2 lg:grid-cols-4">
          {offers.map((o, i) => (
            <li key={o.type} className="border-b border-r border-navy-100 p-7">
              <span className="font-display text-3xl text-gold-600">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-semibold text-navy-900">{offerLabels[o.type]}</h3>
              <p className="mt-2 text-sm leading-6 text-navy-700">{o.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Principles */}
      <section className="bg-navy-900 text-white">
        <div className="container-page py-20">
          <SectionTitle eyebrow="Why choose us" title="Built on Trust" dark />
          <ul className="mt-12 grid gap-10 sm:grid-cols-2">
            {principles.map((p) => (
              <li key={p.title} className="border-l-[3px] border-gold-500 pl-5">
                <h3 className="font-display text-lg">{p.title}</h3>
                <p className="mt-2 text-sm leading-6 text-navy-100">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Payment */}
      <section className="container-page py-20">
        <div className="grid border border-navy-100 md:grid-cols-[1fr_auto]">
          <div className="p-8">
            <p className="eyebrow">Payment</p>
            <h2 className="mt-2 text-2xl text-navy-900">Pay by Bank Transfer</h2>
            <p className="mt-2 text-navy-700">
              {bankTransfer.bankName} · local and international (SWIFT) transfers against an
              official invoice.
            </p>
          </div>
          <div className="flex items-center border-t border-navy-100 bg-navy-50 p-8 md:border-l md:border-t-0">
            <Link href="/payment" className="btn-navy">
              View Bank Details
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t-[3px] border-gold-500 bg-navy-950">
        <div className="container-page flex flex-col items-start justify-between gap-6 py-14 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl text-white sm:text-3xl">Need an application installed for you?</h2>
            <p className="mt-2 text-navy-100">
              Tell us about your project and we will prepare a quotation.
            </p>
          </div>
          <Link href="/contact" className="btn-gold">
            Request a Quotation
          </Link>
        </div>
      </section>
    </>
  );
}
