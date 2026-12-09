import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { CatalogueView } from "@/components/products/CatalogueView";
import { getProductsByPricing } from "@/data/products";

export const metadata: Metadata = {
  title: "Buy software",
  description:
    "Premium web applications available as source-code licences, installation services and white-label packages.",
  alternates: { canonical: "/buy" },
};

export default function BuyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Buy"
        title="Premium software"
        intro="Commercial applications with source-code licences, installation and white-label options. Online purchasing opens as each product is released."
      />
      <CatalogueView
        active="buy"
        products={getProductsByPricing("PAID")}
        emptyText="Paid applications will be listed here as they are released."
      />
    </>
  );
}
