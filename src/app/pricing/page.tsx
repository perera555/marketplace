import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Pricing",
  description: "How pricing and licence tiers work on the marketplace.",
  alternates: { canonical: "/pricing" },
};

// Licence tiers from the business plan. Permissions are finalised per product
// in the licence agreement; no prices are published until products are released.
const tiers = [
  { name: "Personal", text: "Use by one individual for non-commercial projects." },
  { name: "Single Business", text: "Use by one business for its own operations." },
  { name: "Extended Commercial", text: "Use in a commercial product or service for end customers." },
  { name: "White-Label", text: "Rebrand and offer under your own name, within the licence terms." },
  { name: "Enterprise", text: "Custom terms for larger organisations, by agreement." },
];

export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title="Simple, transparent licensing"
        intro="Each product will be offered in clearly defined licence tiers. Prices are published per product when it becomes available."
      />
      <div className="container-page py-14">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tiers.map((t) => (
            <li key={t.name} className="card p-6">
              <h2 className="font-semibold">{t.name}</h2>
              <p className="mt-2 text-sm leading-6 text-navy-700">{t.text}</p>
              <p className="mt-4 text-sm font-semibold text-gold-700">Price at release</p>
            </li>
          ))}
        </ul>
        <div className="mt-12 rounded-2xl border border-gold-100 bg-gold-50 p-6 text-sm leading-6 text-gold-700">
          Installation services are quoted individually because every hosting setup
          is different. The exact permissions of each tier (number of installations,
          modification, redistribution, updates and support) are set out in the
          licence agreement for that product.
        </div>
        <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-navy-100 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold">Payment by bank transfer</h2>
            <p className="mt-1 text-sm text-navy-700">
              Pay against an official invoice with a unique reference.
            </p>
          </div>
          <Link href="/payment" className="btn-outline shrink-0">
            How payment works
          </Link>
        </div>
        <Link href="/contact" className="btn-navy mt-10">
          Request a quotation
        </Link>
      </div>
    </>
  );
}
