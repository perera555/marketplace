export const site = {
  name: "Dhanushka Software Marketplace",
  shortName: "Dhanushka Software",
  description:
    "Professional web applications built with Next.js — source-code licences, installation services and white-label packages from an independent Sri Lankan developer.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://marketplace.dhanushkaperera.com",
  // Optional public contact address. Leave unset until a business inbox is ready.
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || null,
} as const;

export const mainNav = [
  { href: "/products", label: "Software" },
  { href: "/free", label: "Free" },
  { href: "/buy", label: "Buy" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;
