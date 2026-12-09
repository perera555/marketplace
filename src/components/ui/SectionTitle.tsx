export function SectionTitle({
  eyebrow,
  title,
  center = false,
  dark = false,
}: {
  eyebrow?: string;
  title: string;
  center?: boolean;
  dark?: boolean;
}) {
  return (
    <div className={center ? "text-center" : undefined}>
      {eyebrow && (
        <p
          className={`text-xs font-semibold uppercase tracking-[0.18em] ${
            dark ? "text-gold-400" : "text-gold-700"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2 className={`mt-2 text-3xl ${dark ? "text-white" : "text-navy-900"}`}>{title}</h2>
      <div aria-hidden className={`mt-4 h-[3px] w-14 bg-gold-500 ${center ? "mx-auto" : ""}`} />
    </div>
  );
}
