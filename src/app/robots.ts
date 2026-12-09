import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/account", "/login", "/register", "/api", "/checkout"] },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
