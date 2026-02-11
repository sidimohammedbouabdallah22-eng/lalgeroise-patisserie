interface MapSectionProps {
  locale: "fr" | "ar";
  kicker: string;
  title: string;
  subtitle: string;
  mapUrl: string;
}

export function MapSection({
  locale,
  kicker,
  title,
  subtitle,
  mapUrl,
}: MapSectionProps) {
  const isArabic = locale === "ar";

  return (
    <section className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl rounded-[2rem] border border-white/10 bg-[var(--color-surface-elevated)] p-8">
        <p
          className={`text-xs text-[var(--color-caramel)] ${
            isArabic
              ? "font-[var(--font-arabic)]"
              : "uppercase tracking-[0.22em]"
          }`}
        >
          {kicker}
        </p>
        <h2
          className={`mt-3 text-3xl text-[var(--color-cream)] sm:text-4xl ${
            isArabic ? "font-[var(--font-arabic)]" : "font-serif"
          }`}
        >
          {title}
        </h2>
        <p
          className={`mt-3 max-w-2xl text-sm text-[var(--color-cream)]/75 sm:text-base ${
            isArabic ? "font-[var(--font-arabic)]" : ""
          }`}
        >
          {subtitle}
        </p>
        <div className="mt-6 overflow-hidden rounded-[1.4rem] border border-white/10 bg-[linear-gradient(145deg,rgba(217,164,101,0.16),rgba(20,15,13,0.98))] p-2">
          <iframe
            src={mapUrl}
            title="Map of Oran center"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[22rem] w-full rounded-[1rem] border-0"
          />
        </div>
      </div>
    </section>
  );
}
