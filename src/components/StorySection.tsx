interface StorySectionProps {
  locale: "fr" | "ar";
  kicker: string;
  title: string;
  body: string;
  highlightsTitle: string;
  highlights: string[];
}

export function StorySection({
  locale,
  kicker,
  title,
  body,
  highlightsTitle,
  highlights,
}: StorySectionProps) {
  const isArabic = locale === "ar";

  return (
    <section id="story" className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto grid w-full max-w-6xl items-stretch gap-8 lg:grid-cols-[1fr_1fr]">
        <article className="rounded-[2rem] border border-white/10 bg-[var(--color-surface-elevated)] p-8">
          <p
            className={`text-xs text-[var(--color-caramel)] ${
              isArabic
                ? "font-[var(--font-arabic)]"
                : "uppercase tracking-[0.24em]"
            }`}
          >
            {kicker}
          </p>
          <h2
            className={`mt-4 text-3xl text-[var(--color-cream)] sm:text-4xl ${
              isArabic ? "font-[var(--font-arabic)]" : "font-serif"
            }`}
          >
            {title}
          </h2>
          <p
            className={`mt-5 text-base leading-relaxed text-[var(--color-cream)]/80 ${
              isArabic ? "font-[var(--font-arabic)]" : ""
            }`}
          >
            {body}
          </p>
        </article>

        <article className="rounded-[2rem] border border-white/10 bg-[linear-gradient(155deg,rgba(182,122,66,0.2),rgba(16,12,10,0.96))] p-8">
          <p
            className={`text-xs text-[var(--color-gold)] ${
              isArabic
                ? "font-[var(--font-arabic)]"
                : "uppercase tracking-[0.24em]"
            }`}
          >
            {highlightsTitle}
          </p>
          <ul
            className={`mt-6 space-y-3 text-sm text-[var(--color-cream)]/80 ${
              isArabic ? "font-[var(--font-arabic)]" : ""
            }`}
          >
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
