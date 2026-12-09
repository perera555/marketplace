export function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
}) {
  return (
    <section className="border-b border-navy-100 bg-navy-50">
      <div className="container-page py-12 sm:py-16">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="mt-3 max-w-3xl text-3xl text-navy-900 sm:text-4xl">{title}</h1>
        <div aria-hidden className="mt-5 h-[3px] w-16 bg-gold-500" />
        {intro && <p className="mt-5 max-w-2xl text-lg leading-8 text-navy-700">{intro}</p>}
      </div>
    </section>
  );
}
