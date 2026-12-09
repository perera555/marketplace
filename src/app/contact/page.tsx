import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Dhanushka Software for product enquiries and installation quotations.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Talk to us"
        intro="Product enquiries, installation quotations and white-label requests."
      />
      <div className="container-page grid max-w-4xl gap-8 py-14 md:grid-cols-2">
        <div className="card p-7">
          <h2 className="text-lg font-semibold">Email</h2>
          {site.contactEmail ? (
            <p className="mt-3">
              <a
                href={`mailto:${site.contactEmail}`}
                className="font-semibold text-gold-700 hover:underline"
              >
                {site.contactEmail}
              </a>
            </p>
          ) : (
            <p className="mt-3 text-navy-700">
              Contact details will be published here shortly.
            </p>
          )}
          <p className="mt-4 text-sm leading-6 text-navy-700">
            Please tell us which product you are interested in and what you need. Do
            not send passwords or other credentials by email.
          </p>
        </div>
        <div className="card p-7">
          <h2 className="text-lg font-semibold">Before you write</h2>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-navy-700">
            <li>
              See the <Link href="/faq" className="text-gold-700 underline">FAQ</Link> for
              common questions.
            </li>
            <li>
              Compare options on the{" "}
              <Link href="/services" className="text-gold-700 underline">Services</Link> page.
            </li>
            <li>An online enquiry form and customer accounts are on the way.</li>
          </ul>
        </div>
      </div>
    </>
  );
}
