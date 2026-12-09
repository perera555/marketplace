import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "About",
  description: "About Dhanushka Software Marketplace.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Software built and supported by its developer"
      />
      <div className="container-page prose-page max-w-3xl py-14">
        <p>
          Dhanushka Software Marketplace is the official home for web applications
          developed by Dhanushka Perera, an independent software developer based in
          Sri Lanka. Each application is built with modern, widely used technology
          including Next.js, React and TypeScript.
        </p>
        <h2>Our approach</h2>
        <ul>
          <li>Every product is reviewed technically and for licensing before it is sold.</li>
          <li>Listings show an honest status: Coming Soon, Beta or Available.</li>
          <li>Licence terms are written clearly, and third-party notices are preserved.</li>
          <li>Customers deal directly with the developer for support and installation.</li>
        </ul>
        <h2>What we offer</h2>
        <p>
          Source-code licences, installation services and white-label packages, with
          hosted subscriptions planned for selected applications in the future.
        </p>
      </div>
    </>
  );
}
