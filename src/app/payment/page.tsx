import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { bankTransfer } from "@/lib/site";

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
    text: "Your invoice confirms the amount, our bank account details and a unique payment reference for your order.",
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
            <div className="relative isolate overflow-hidden rounded-2xl bg-navy-950 p-7 text-white shadow-xl shadow-navy-900/20">
              <div aria-hidden className="bg-grid-dark absolute inset-0 -z-10" />
              <div aria-hidden className="absolute -right-16 -top-16 -z-10 size-56 rounded-full bg-gold-500/20 blur-3xl" />
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">
                Bank account
              </p>
              <h2 className="mt-2 text-xl font-semibold">{bankTransfer.bankName}</h2>
              <dl className="mt-5 space-y-3 text-sm">
                {[
                  ...(bankTransfer.accountName
                    ? [["Account name", bankTransfer.accountName] as const]
                    : []),
                  ["Account number", bankTransfer.accountNumber],
                  ["Branch", `${bankTransfer.branch} (code ${bankTransfer.branchCode})`],
                  ["SWIFT / BIC", `${bankTransfer.swift} · ${bankTransfer.swift11}`],
                  ["Country", bankTransfer.country],
                ].map(([label, value]) => (
                  <div key={label} className="flex flex-col border-b border-white/10 pb-3 last:border-0 last:pb-0">
                    <dt className="text-xs text-navy-200">{label}</dt>
                    <dd className="mt-0.5 font-mono text-base font-semibold tracking-wide text-white select-all">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 rounded-lg bg-gold-500/10 px-3 py-2 text-xs leading-5 text-gold-100">
                Always include your invoice reference in the transfer description.
                SWIFT code is for international transfers.
              </p>
            </div>

            <div className="card relative overflow-hidden p-7">
              <div aria-hidden className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-gold-400 to-gold-600" />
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
                Only pay into the {bankTransfer.bankName} account shown on this page and on
                your invoice. We will never ask you to pay into a different account by
                message or phone. If anything looks unusual, contact us before paying.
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
