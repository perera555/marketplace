import Link from "next/link";
import { claimFree, requestPurchase } from "@/app/account/actions";
import type { Product } from "@/data/products";
import { licenceTypeLabels, paidLicenceTypes } from "@/lib/commerce";
import { getCurrentUser } from "@/lib/session";

/** Reads the session, so it must be rendered inside <Suspense>. */
export async function PurchasePanel({ product }: { product: Product }) {
  const user = await getCurrentUser();
  const next = `/products/${product.slug}`;

  if (!user) {
    return (
      <div className="space-y-3">
        <Link href={`/login?next=${encodeURIComponent(next)}`} className="btn-navy w-full">
          {product.pricing === "FREE" ? "Sign in to download" : "Sign in to buy"}
        </Link>
        <Link href={`/register?next=${encodeURIComponent(next)}`} className="btn-outline w-full">
          Create an account
        </Link>
      </div>
    );
  }

  if (product.pricing === "FREE") {
    return (
      <form action={claimFree}>
        <input type="hidden" name="productSlug" value={product.slug} />
        <button className="btn-navy w-full">Get free licence &amp; download</button>
      </form>
    );
  }

  return (
    <form action={requestPurchase} className="space-y-3">
      <input type="hidden" name="productSlug" value={product.slug} />
      <label className="block text-sm text-navy-800">
        Licence type
        <select
          name="licenceType"
          className="mt-1 block w-full border border-navy-200 px-3 py-2 text-sm focus:border-navy-900 focus:outline-none"
        >
          {paidLicenceTypes.map((t) => (
            <option key={t} value={t}>
              {licenceTypeLabels[t]}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm text-navy-800">
        Note (optional)
        <textarea
          name="note"
          maxLength={1000}
          rows={2}
          placeholder="Company name for the invoice, questions…"
          className="mt-1 block w-full border border-navy-200 px-3 py-2 text-sm focus:border-navy-900 focus:outline-none"
        />
      </label>
      <button className="btn-navy w-full">Request invoice (bank transfer)</button>
      <p className="text-xs leading-5 text-navy-600">
        We send the amount and a payment reference to your account. Your download unlocks
        after the transfer is confirmed.
      </p>
    </form>
  );
}
