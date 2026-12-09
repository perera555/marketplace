import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about buying software on the marketplace.",
  alternates: { canonical: "/faq" },
};

const faqs = [
  {
    q: "Can I buy a product today?",
    a: "Not yet. Products are being prepared for release. Each one opens for purchase only after it has passed technical, security, licensing and delivery checks.",
  },
  {
    q: "What does “Coming Soon” mean?",
    a: "The product is being prepared and is shown as a preview. It cannot be purchased until it is marked Available.",
  },
  {
    q: "What do I receive with a source-code licence?",
    a: "A licensed copy of the application source code, setup documentation and written licence terms that state exactly how you may use it.",
  },
  {
    q: "Can you install the software for me?",
    a: "Yes. Installation is quoted per project. We will never ask you to send passwords through an ordinary form or support ticket; a secure handover process is used instead.",
  },
  {
    q: "Can I resell or rebrand the software?",
    a: "Only under a White-Label or Extended licence where the product's code and assets permit it. The licence agreement for each product sets out what is allowed.",
  },
  {
    q: "How do I pay?",
    a: "By bank transfer to our Bank of Ceylon account (details on the Payment page). We send an official invoice with a unique payment reference; include it with your transfer. Once the funds are received, we confirm by email and deliver your order. We will never ask you to pay into a different account by message or phone.",
  },
  {
    q: "How will downloads work?",
    a: "After payment is verified, your purchase appears in your account and you download through a private, time-limited link.",
  },
];

export default function FaqPage() {
  return (
    <>
      <PageHeader eyebrow="Help" title="Frequently asked questions" />
      <div className="container-page max-w-3xl py-14">
        <ul className="divide-y divide-navy-100 border-y border-navy-100">
          {faqs.map((f) => (
            <li key={f.q}>
              <details className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="text-gold-600 transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-7 text-navy-700">{f.a}</p>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
