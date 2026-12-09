/**
 * Static product catalogue (Phase A/C preview).
 *
 * This file is temporary: in Phase B/E products move into PostgreSQL and are
 * managed from the admin panel. Until then, edit listings here.
 *
 * Rules (see docs/COMMERCIAL_READINESS.md):
 * - Do not set a price or "AVAILABLE" until the product has passed the
 *   onboarding checklist (rights, audit, demo, deliverable, licence terms).
 * - Only add a demoUrl once the demo is deployed on a public HTTPS URL.
 */

export type ProductStatus =
  | "DRAFT"
  | "COMING_SOON"
  | "BETA"
  | "AVAILABLE"
  | "DISCONTINUED";

export type OfferType =
  | "SOURCE_CODE"
  | "INSTALLATION"
  | "WHITE_LABEL"
  | "HOSTED_SUBSCRIPTION";

/** FREE = free download/use under its licence; PAID = sold via the marketplace. */
export type PricingModel = "FREE" | "PAID";

export const pricingLabels: Record<PricingModel, string> = {
  FREE: "Free",
  PAID: "Paid",
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  pricing: PricingModel;
  tagline: string;
  description: string;
  status: ProductStatus;
  /** Offers planned for this product. Shown as "planned" until AVAILABLE. */
  plannedOffers: OfferType[];
  technology: string[];
  demoUrl?: string;
  featured?: boolean;
};

export const statusLabels: Record<ProductStatus, string> = {
  DRAFT: "Draft",
  COMING_SOON: "Coming Soon",
  BETA: "Beta",
  AVAILABLE: "Available",
  DISCONTINUED: "Discontinued",
};

export const offerLabels: Record<OfferType, string> = {
  SOURCE_CODE: "Source-code licence",
  INSTALLATION: "Installation service",
  WHITE_LABEL: "White-label package",
  HOSTED_SUBSCRIPTION: "Hosted subscription",
};

/** Only these statuses may ever be purchasable (BETA only if a paid beta is deliberately offered). */
export function isPurchasable(p: Product): boolean {
  return p.status === "AVAILABLE";
}

// TODO(owner): review names, categories and descriptions for accuracy.
const allProducts: Product[] = [
  {
    slug: "cineflix",
    name: "CINEFLIX",
    category: "Entertainment",
    pricing: "PAID", // TODO(owner): set FREE or PAID
    tagline: "A film and entertainment web application.",
    description:
      "CINEFLIX is a Next.js web application for presenting film and entertainment content. Full feature details, screenshots and a live demo will be published once the product audit is complete.",
    status: "COMING_SOON",
    plannedOffers: ["SOURCE_CODE", "INSTALLATION"],
    technology: ["Next.js", "React", "TypeScript"],
    featured: true,
  },
  {
    slug: "jyotisha",
    name: "Jyotisha",
    category: "Astrology",
    pricing: "PAID", // TODO(owner): set FREE or PAID
    tagline: "A Jyotisha (Vedic astrology) web application.",
    description:
      "Jyotisha is a Next.js web application in the Vedic astrology domain. Full feature details, screenshots and a live demo will be published once the product audit is complete.",
    status: "COMING_SOON",
    plannedOffers: ["SOURCE_CODE", "INSTALLATION"],
    technology: ["Next.js", "React", "TypeScript"],
    featured: true,
  },
  {
    slug: "english-learning",
    name: "English Learning",
    category: "Education",
    pricing: "PAID", // TODO(owner): set FREE or PAID
    tagline: "An English-language learning web application.",
    description:
      "A Next.js web application for learning English. Full feature details, screenshots and a live demo will be published once the product audit is complete.",
    status: "COMING_SOON",
    plannedOffers: ["SOURCE_CODE", "INSTALLATION"],
    technology: ["Next.js", "React", "TypeScript"],
    featured: true,
  },
  {
    slug: "family-history",
    name: "Family History",
    category: "Genealogy",
    pricing: "PAID", // TODO(owner): set FREE or PAID
    tagline: "A family-history and genealogy web application.",
    description:
      "A Next.js web application for recording and presenting family history. Full feature details, screenshots and a live demo will be published once the product audit is complete.",
    status: "COMING_SOON",
    plannedOffers: ["SOURCE_CODE", "INSTALLATION"],
    technology: ["Next.js", "React", "TypeScript"],
  },
];

/** Public catalogue: drafts are never shown. */
export function getPublicProducts(): Product[] {
  return allProducts.filter((p) => p.status !== "DRAFT");
}

export function getProduct(slug: string): Product | undefined {
  return getPublicProducts().find((p) => p.slug === slug);
}

export function getProductsByPricing(pricing: PricingModel): Product[] {
  return getPublicProducts().filter((p) => p.pricing === pricing);
}

export function getCategories(): string[] {
  return [...new Set(getPublicProducts().map((p) => p.category))].sort();
}
