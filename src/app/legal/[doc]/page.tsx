import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";

// Placeholder legal pages. Full drafts are produced in Phase K and must be
// reviewed for the markets served before purchasing is enabled.
const docs = {
  terms: {
    title: "Terms of Use",
    body: "Our full terms of use will be published here before online purchasing opens. While the marketplace is in preview, no purchases can be made through this website.",
  },
  privacy: {
    title: "Privacy Policy",
    body: "This website currently does not offer customer accounts or collect personal information through forms. A full privacy policy will be published here before customer accounts and purchasing open.",
  },
  licence: {
    title: "Licensing",
    body: "Each product will be sold under a written licence agreement that sets out the number of installations, permitted modification, redistribution, white-label rights, updates and support. Third-party components remain under their own licences, and their notices are preserved. Licence agreements will be published with each product at release.",
  },
} as const;

type DocKey = keyof typeof docs;

export function generateStaticParams() {
  return Object.keys(docs).map((doc) => ({ doc }));
}

function getDoc(key: string) {
  return key in docs ? docs[key as DocKey] : undefined;
}

export async function generateMetadata({ params }: PageProps<"/legal/[doc]">): Promise<Metadata> {
  const { doc } = await params;
  const d = getDoc(doc);
  if (!d) return {};
  return { title: d.title, alternates: { canonical: `/legal/${doc}` } };
}

export default async function LegalPage({ params }: PageProps<"/legal/[doc]">) {
  const { doc } = await params;
  const d = getDoc(doc);
  if (!d) notFound();

  return (
    <>
      <PageHeader eyebrow="Legal" title={d.title} />
      <div className="container-page prose-page max-w-3xl py-14">
        <p>{d.body}</p>
      </div>
    </>
  );
}
