import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Payment methods",
  description: "How to pay for software licences and services by bank transfer.",
  alternates: { canonical: "/payment" },
};

const steps = [
  {
    title: "Request a quotation",
    text: "Tell us which product, licence or service you need. We confirm the deliverables and price in writing.",
  },
  {
    title: "Receive your invoice",
    text: "Your invoice includes our bank account details and a unique payment reference for your order.",
  },
  {
    title: "Pay by bank transfer",
    text: "Transfer the exact invoice amount from your bank, using the payment reference so we can match it.",
  },
  {
    title: "We confirm and deliver",
    text: "Once the funds are received in our account, we confirm by email and deliver your licence, download or installation.",
  },
];

export default function PaymentPage() {
  return (
    <>
      <PageHeader
        eyebrow="Payment"
        title="Pay by bank transfer"
        intro="Bank transfer is our accepted payment method. Online card payments may be added later."
      />
      <div className="container-page py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="text-2xl font-semibold">How it works</h2>
            <ol className="mt-8 space-y-6">
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-5">
                  <span className="font-display flex size-11 shrink-0 items-center justify-center rounded-full bg-navy-900 text-lg font-semibold text-gold-400">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold">{s.title}</h3>
                    <p className="mt-1 leading-7 text-navy-700">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <aside className="space-y-6">
            <div className="card relative overflow-hidden p-7">
              <div aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold-400 to-gold-600" />
              <p className="eyebrow">Accepted method</p>
              <h2 className="mt-2 text-xl font-semibold">Bank transfer</h2>
              <ul className="mt-4 space-y-2 text-sm text-navy-700">
                <li className="flex gap-2"><span aria-hidden className="text-gold-600">✓</span>Local and international transfers</li>
                <li className="flex gap-2"><span aria-hidden className="text-gold-600">✓</span>Unique reference on every invoice</li>
                <li className="flex gap-2"><span aria-hidden className="text-gold-600">✓</span>Written confirmation when funds arrive</li>
              </ul>
              <p className="mt-5 text-xs leading-5 text-navy-600">
                Any bank or transfer fees charged by your bank are your responsibility, so
                that the full invoice amount is received.
              </p>
            </div>

            <div className="rounded-2xl border border-gold-100 bg-gold-50 p-6">
              <h2 className="font-semibold text-navy-900">Protect yourself</h2>
              <p className="mt-2 text-sm leading-6 text-gold-700">
                Our bank details are only sent on an official invoice. We will never ask
                you to pay into a different account by message or phone. If anything
                looks unusual, contact us before paying.
              </p>
            </div>

            <Link href="/contact" className="btn-navy w-full">
              Request an invoice
            </Link>
          </aside>
        </div>
      </div>
    </>
  );
}
