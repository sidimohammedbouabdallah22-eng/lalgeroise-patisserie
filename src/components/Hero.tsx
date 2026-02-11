interface HeroProps {
  locale: "fr" | "ar";
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaPrimary: string;
  ctaSecondary: string;
  cardTagline: string;
  cardTitle: string;
  cardBody: string;
  stats: Array<{
    value: string;
    label: string;
  }>;
}

export function Hero({
  locale,
  eyebrow,
  title,
  subtitle,
  ctaPrimary,
  ctaSecondary,
  cardTagline,
  cardTitle,
  cardBody,
  stats,
}: HeroProps) {
  const isArabic = locale === "ar";

  return (
    <section className="relative overflow-hidden px-4 pb-14 pt-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="animate-fade-rise space-y-6">
          <p
            className={`inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-[var(--color-caramel)] ${
              isArabic
                ? "font-[var(--font-arabic)]"
                : "uppercase tracking-[0.28em]"
            }`}
          >
            {eyebrow}
          </p>
          <h1
            className={`text-4xl leading-tight text-[var(--color-cream)] sm:text-5xl lg:text-6xl ${
              isArabic ? "font-[var(--font-arabic)]" : "font-serif"
            }`}
          >
            {title}
          </h1>
          <p
            className={`max-w-xl text-base leading-relaxed text-[var(--color-cream)]/80 sm:text-lg ${
              isArabic ? "font-[var(--font-arabic)]" : ""
            }`}
          >
            {subtitle}
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#products"
              className={`rounded-full bg-[var(--color-caramel)] px-6 py-3 text-sm font-semibold text-[var(--color-ink)] transition hover:bg-[var(--color-gold)] ${
                isArabic
                  ? "font-[var(--font-arabic)]"
                  : "uppercase tracking-[0.16em]"
              }`}
            >
              {ctaPrimary}
            </a>
            <a
              href="#contact"
              className={`rounded-full border border-[var(--color-caramel)]/70 px-6 py-3 text-sm font-semibold text-[var(--color-cream)] transition hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] ${
                isArabic
                  ? "font-[var(--font-arabic)]"
                  : "uppercase tracking-[0.16em]"
              }`}
            >
              {ctaSecondary}
            </a>
          </div>
        </div>

        <div className="animate-fade-rise" style={{ animationDelay: "220ms" }}>
          <div className="relative overflow-hidden rounded-[2.2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(182,122,66,0.3),rgba(17,13,11,0.95))] p-8 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
            <p
              className={`text-xs text-[var(--color-caramel)] ${
                isArabic
                  ? "font-[var(--font-arabic)]"
                  : "uppercase tracking-[0.2em]"
              }`}
            >
              {cardTagline}
            </p>
            <h2
              className={`mt-4 text-3xl leading-tight text-[var(--color-cream)] ${
                isArabic ? "font-[var(--font-arabic)]" : "font-serif"
              }`}
            >
              {cardTitle}
            </h2>
            <p
              className={`mt-4 text-sm leading-relaxed text-[var(--color-cream)]/75 ${
                isArabic ? "font-[var(--font-arabic)]" : ""
              }`}
            >
              {cardBody}
            </p>
            <div className="mt-8 grid grid-cols-3 gap-3 text-center">
              {stats.map((item) => (
                <div
                  key={`${item.value}-${item.label}`}
                  className="min-w-0 rounded-2xl border border-white/10 bg-black/20 px-3 py-4"
                >
                  <p
                    className={`text-2xl text-[var(--color-gold)] ${
                      isArabic ? "font-[var(--font-arabic)]" : "font-serif"
                    }`}
                  >
                    {item.value}
                  </p>
                  <p
                    className={`mt-1 mx-auto max-w-full break-words text-[10px] leading-tight text-[var(--color-cream)]/75 sm:text-[11px] ${
                      isArabic
                        ? "font-[var(--font-arabic)]"
                        : "uppercase tracking-[0.08em] sm:tracking-[0.12em]"
                    }`}
                  >
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
