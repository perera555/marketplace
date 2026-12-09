import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Services",
  description: "Source-code licences, installation services, white-label packages and hosted subscriptions.",
  alternates: { canonical: "/services" },
};

const services = [
  {
    title: "Source-code licence",
    who: "For developers and technical teams.",
    points: [
      "A licensed copy of the application source code",
      "Setup documentation and environment guide",
      "Written licence terms stating permitted use",
      "Third-party notices included",
    ],
  },
  {
    title: "Installation service",
    who: "For businesses that want it set up for them.",
    points: [
      "Deployment to your hosting and domain",
      "Database and environment configuration",
      "Quoted per project before any work starts",
      "Secure credential handover (never by plain email or form)",
    ],
  },
  {
    title: "White-label package",
    who: "For agencies and resellers.",
    points: [
      "Your brand name, logo and colours",
      "Configuration for your market",
      "Separate white-label licence terms",
      "Offered only where all code and assets permit it",
    ],
  },
  {
    title: "Hosted subscription",
    who: "Planned for selected applications.",
    points: [
      "Application hosted and maintained for you",
      "Only for apps audited for multi-tenant hosting",
      "Not yet available",
    ],
  },
];

const steps = [
  { n: "1", title: "Choose", text: "Pick an application and the option that suits you." },
  { n: "2", title: "Confirm", text: "Review the licence terms, deliverables and price." },
  { n: "3", title: "Pay by bank transfer", text: "Pay against your invoice. Payment is confirmed before anything is delivered." },
  { n: "4", title: "Receive", text: "Download through your account, or we install it for you." },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="How you can buy"
        intro="Four ways to get a proven application working for your business."
      />
      <div className="container-page py-14">
        <ul className="grid gap-6 md:grid-cols-2">
          {services.map((s) => (
            <li key={s.title} className="card p-7">
              <h2 className="text-lg font-semibold">{s.title}</h2>
              <p className="mt-1 text-sm text-gold-700">{s.who}</p>
              <ul className="mt-4 space-y-2">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-2 text-sm text-navy-700">
                    <span aria-hidden className="text-gold-600">✓</span>
                    {p}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <h2 className="mt-20 text-3xl text-navy-900">How It Works</h2>
        <div aria-hidden className="mt-4 h-[3px] w-14 bg-gold-500" />
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <li key={s.n} className="border border-navy-100 border-t-[3px] border-t-navy-900 bg-white p-6">
              <span className="flex size-9 items-center justify-center rounded-full bg-navy-900 text-sm font-bold text-gold-400">
                {s.n}
              </span>
              <h3 className="mt-4 font-semibold">{s.title}</h3>
              <p className="mt-1 text-sm leading-6 text-navy-700">{s.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14">
          <Link href="/contact" className="btn-navy">
            Ask about a service
          </Link>
        </div>
      </div>
    </>
  );
}
