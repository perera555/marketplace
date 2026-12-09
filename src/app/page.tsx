import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/products/ProductCard";
import {
  getProductsByPricing,
  getPublicProducts,
  offerLabels,
  type OfferType,
} from "@/data/products";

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
      <section className="relative isolate overflow-hidden bg-navy-950 text-white">
        <div aria-hidden className="bg-grid-dark absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-40 -z-10 size-[36rem] rounded-full bg-gold-500/15 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-48 -left-40 -z-10 size-[32rem] rounded-full bg-navy-600/40 blur-3xl"
        />
        <div className="container-page grid items-center gap-14 py-20 sm:py-28 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">
              <span aria-hidden className="size-1.5 rounded-full bg-gold-400" />
              Independent software studio · Sri Lanka
            </p>
            <h1 className="mt-6 text-4xl font-semibold leading-[1.1] sm:text-6xl">
              Ready-built web applications,{" "}
              <span className="text-gold-gradient italic">crafted for business.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-navy-100">
              Professional Next.js applications available as source-code licences,
              installation services and white-label packages, built and supported
              directly by the developer.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/products" className="btn-gold px-6 py-3 text-base">
                Browse software
              </Link>
              <Link href="/services" className="btn-outline-light px-6 py-3 text-base">
                How it works
              </Link>
            </div>
            <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-navy-200">
              {["Clear licence terms", "Secure delivery", "Direct developer support"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span aria-hidden className="text-gold-400">✓</span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Decorative catalogue preview */}
          <div aria-hidden className="relative hidden lg:block">
            <div className="absolute -inset-6 rounded-[2rem] bg-linear-to-tr from-gold-500/20 to-transparent blur-2xl" />
            <div className="relative rotate-1 rounded-2xl border border-white/10 bg-navy-900/80 shadow-2xl shadow-black/40 backdrop-blur">
              <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
                <span className="size-2.5 rounded-full bg-white/20" />
                <span className="size-2.5 rounded-full bg-white/20" />
                <span className="size-2.5 rounded-full bg-gold-400/80" />
                <span className="ml-3 rounded-md bg-white/5 px-3 py-1 font-mono text-[11px] text-navy-200">
                  marketplace.dhanushkaperera.com
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 p-4">
                {featured.slice(0, 4).map((p, i) => (
                  <div key={p.slug} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                    <div
                      className={`flex h-16 items-center justify-center rounded-lg bg-linear-to-br ${
                        i % 2 ? "from-gold-700 to-navy-900" : "from-navy-700 to-navy-950"
                      }`}
                    >
                      <span className="font-display text-2xl text-white/90">{p.name.charAt(0)}</span>
                    </div>
                    <p className="mt-2 truncate text-xs font-semibold text-white">{p.name}</p>
                    <p className="text-[10px] text-navy-200">{p.category}</p>
                  </div>
                ))}
                <div className="col-span-2 flex items-center justify-between rounded-xl bg-gold-500/10 px-3 py-2">
                  <span className="text-[11px] text-gold-100">Licence · Install · White-label</span>
                  <span className="rounded-md bg-gold-500 px-2 py-0.5 text-[10px] font-bold text-navy-950">
                    Soon
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Launch notice */}
      <div className="border-b border-gold-100 bg-gold-50">
        <p className="container-page py-3 text-center text-sm text-gold-700">
          <strong>Launching soon:</strong> products are being prepared for release.
          Online purchasing opens once each product has passed its final checks.
        </p>
      </div>

      {/* Featured products */}
      <section className="container-page py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Catalogue</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight">Featured software</h2>
          </div>
          <Link href="/products" className="text-sm font-semibold text-gold-700 hover:underline">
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
      <section className="container-page pb-20">
        <div className="grid gap-6 md:grid-cols-2">
          <Link
            href="/free"
            className="group relative overflow-hidden rounded-3xl border border-emerald-100 bg-linear-to-br from-emerald-50 to-white p-8 transition hover:-translate-y-1 hover:shadow-xl"
          >
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-800">
              Free
            </span>
            <h2 className="mt-5 text-3xl font-semibold">Free software</h2>
            <p className="mt-2 max-w-sm text-navy-700">
              Download and use at no cost, under each product&apos;s licence terms.
            </p>
            <p className="mt-6 text-sm font-semibold text-emerald-800">
              Explore free apps <span aria-hidden className="inline-block transition group-hover:translate-x-1">→</span>
            </p>
            <span className="text-sm text-navy-600"> · {getProductsByPricing("FREE").length} listed</span>
          </Link>
          <Link
            href="/buy"
            className="group relative isolate overflow-hidden rounded-3xl bg-navy-950 p-8 text-white transition hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-900/30"
          >
            <div aria-hidden className="bg-grid-dark absolute inset-0 -z-10" />
            <div aria-hidden className="absolute -right-16 -top-16 -z-10 size-56 rounded-full bg-gold-500/25 blur-3xl" />
            <span className="rounded-full bg-gold-500 px-3 py-1 text-xs font-bold uppercase tracking-wider text-navy-950">
              Buy
            </span>
            <h2 className="mt-5 text-3xl font-semibold">Premium software</h2>
            <p className="mt-2 max-w-sm text-navy-100">
              Source-code licences, installation and white-label options for business.
            </p>
            <p className="mt-6 text-sm font-semibold text-gold-400">
              Explore premium apps <span aria-hidden className="inline-block transition group-hover:translate-x-1">→</span>
            </p>
            <span className="text-sm text-navy-200"> · {getProductsByPricing("PAID").length} listed</span>
          </Link>
        </div>
      </section>

      {/* Payment */}
      <section className="container-page pb-20">
        <div className="flex flex-col gap-6 rounded-3xl border border-gold-100 bg-gold-50 p-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <span
              aria-hidden
              className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-navy-900 text-xl text-gold-400"
            >
              ⇄
            </span>
            <div>
              <p className="eyebrow">Payment</p>
              <h2 className="mt-1 text-2xl font-semibold">Pay by bank transfer</h2>
              <p className="mt-1 text-navy-700">
                Bank of Ceylon · local and international (SWIFT) transfers against an official invoice.
              </p>
            </div>
          </div>
          <Link href="/payment" className="btn-navy shrink-0">
            View bank details
          </Link>
        </div>
      </section>

      {/* Offers */}
      <section className="bg-navy-50">
        <div className="container-page py-20">
          <p className="eyebrow">Ways to buy</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight">Choose the option that fits</h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {offers.map((o, i) => (
              <li
                key={o.type}
                className="card group relative overflow-hidden p-6 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div aria-hidden className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-gold-400 to-gold-600 opacity-0 transition group-hover:opacity-100" />
                <span className="font-display text-3xl font-semibold text-gold-500">
                  0{i + 1}
                </span>
                <h3 className="mt-3 font-semibold">{offerLabels[o.type]}</h3>
                <p className="mt-2 text-sm leading-6 text-navy-700">{o.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Principles */}
      <section className="container-page py-20">
        <p className="eyebrow">Why buy here</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight">Built on trust</h2>
        <ul className="mt-10 grid gap-8 sm:grid-cols-2">
          {principles.map((p) => (
            <li key={p.title} className="flex gap-4">
              <span
                aria-hidden
                className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-full bg-navy-900 text-xs font-bold text-gold-400"
              >
                ✓
              </span>
              <div>
                <h3 className="font-semibold">{p.title}</h3>
                <p className="mt-1 text-sm leading-6 text-navy-700">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* CTA */}
      <section className="container-page pb-20">
        <div className="relative isolate flex flex-col items-start justify-between gap-6 overflow-hidden rounded-3xl bg-navy-950 px-8 py-12 sm:flex-row sm:items-center sm:px-12">
          <div aria-hidden className="bg-grid-dark absolute inset-0 -z-10" />
          <div aria-hidden className="absolute -right-20 -top-20 -z-10 size-72 rounded-full bg-gold-500/20 blur-3xl" />
          <div>
            <h2 className="text-3xl font-semibold text-white">Need an application installed for you?</h2>
            <p className="mt-2 text-navy-100">
              Tell us about your project and we will prepare a quotation.
            </p>
          </div>
          <Link href="/contact" className="btn-gold">
            Request a quotation
          </Link>
        </div>
      </section>
    </>
  );
}
