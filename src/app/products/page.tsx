import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { CatalogueView } from "@/components/products/CatalogueView";
import { getPublicProducts } from "@/data/products";

export const metadata: Metadata = {
  title: "All software",
  description:
    "Browse free and paid web applications available as source-code licences, installation services and white-label packages.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Catalogue"
        title="All software"
        intro="Every application is listed with its current status. Products marked Coming Soon are being prepared and cannot be downloaded or purchased yet."
      />
      <CatalogueView
        active="all"
        products={getPublicProducts()}
        emptyText="Products are being prepared for release."
      />
    </>
  );
}
