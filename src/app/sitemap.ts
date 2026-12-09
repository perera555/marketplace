import type { MetadataRoute } from "next";
import { getPublicProducts } from "@/data/products";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["", "/products", "/free", "/buy", "/services", "/pricing", "/payment", "/about", "/faq", "/contact"];
  return [
    ...staticPaths.map((p) => ({ url: `${site.url}${p}` })),
    ...getPublicProducts().map((p) => ({ url: `${site.url}/products/${p.slug}` })),
  ];
}
