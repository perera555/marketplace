import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { CatalogueView } from "@/components/products/CatalogueView";
import { getProductsByPricing } from "@/data/products";

export const metadata: Metadata = {
  title: "Free software",
  description: "Free web applications you can download and use under their licence terms.",
  alternates: { canonical: "/free" },
};

export default function FreePage() {
  return (
    <>
      <PageHeader
        eyebrow="Free"
        title="Free software"
        intro="Applications you can download at no cost. Each is provided under its own licence terms, shown on the product page."
      />
      <CatalogueView
        active="free"
        products={getProductsByPricing("FREE")}
        emptyText="Free applications will be listed here as they are released."
      />
    </>
  );
}
