interface ContactSectionProps {
  locale: "fr" | "ar";
  kicker: string;
  title: string;
  subtitle: string;
  instagramLabel: string;
  phoneLabel: string;
  whatsappLabel: string;
  whatsappHint: string;
  instagramUrl: string;
  phoneHref: string;
  phoneDisplay: string;
  whatsappUrl: string;
}

export function ContactSection({
  locale,
  kicker,
  title,
  subtitle,
  instagramLabel,
  phoneLabel,
  whatsappLabel,
  whatsappHint,
  instagramUrl,
  phoneHref,
  phoneDisplay,
  whatsappUrl,
}: ContactSectionProps) {
  const isArabic = locale === "ar";
  const whatsappDisabled = whatsappUrl === "#" || whatsappUrl.trim().length === 0;

  return (
    <section id="contact" className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(145deg,rgba(182,122,66,0.26),rgba(16,12,10,0.98))] p-8">
        <p
          className={`text-xs text-[var(--color-gold)] ${
            isArabic
              ? "font-[var(--font-arabic)]"
              : "uppercase tracking-[0.24em]"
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
          className={`mt-3 max-w-2xl text-sm text-[var(--color-cream)]/80 sm:text-base ${
            isArabic ? "font-[var(--font-arabic)]" : ""
          }`}
        >
          {subtitle}
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <a
            href={instagramUrl}
            target="_blank"
            rel="noreferrer"
            className={`rounded-2xl border border-white/15 bg-black/20 px-5 py-5 text-sm text-[var(--color-cream)] transition hover:border-[var(--color-gold)]/80 ${
              isArabic
                ? "font-[var(--font-arabic)]"
                : "uppercase tracking-[0.14em]"
            }`}
          >
            <p>{instagramLabel}</p>
          </a>
          <a
            href={phoneHref}
            className={`rounded-2xl border border-white/15 bg-black/20 px-5 py-5 text-sm text-[var(--color-cream)] transition hover:border-[var(--color-gold)]/80 ${
              isArabic
                ? "font-[var(--font-arabic)]"
                : "uppercase tracking-[0.14em]"
            }`}
          >
            <p>{phoneLabel}</p>
            <p className="mt-1 text-xs text-[var(--color-cream)]/70">{phoneDisplay}</p>
          </a>
          {whatsappDisabled ? (
            <div
              className={`rounded-2xl border border-dashed border-[var(--color-gold)]/70 bg-black/20 px-5 py-5 text-sm text-[var(--color-cream)]/75 ${
                isArabic
                  ? "font-[var(--font-arabic)]"
                  : "uppercase tracking-[0.14em]"
              }`}
            >
              <p>{whatsappLabel}</p>
              <p className="mt-1 text-xs text-[var(--color-cream)]/60">
                {whatsappHint}
              </p>
            </div>
          ) : (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className={`rounded-2xl border border-white/15 bg-black/20 px-5 py-5 text-sm text-[var(--color-cream)] transition hover:border-[var(--color-gold)]/80 ${
                isArabic
                  ? "font-[var(--font-arabic)]"
                  : "uppercase tracking-[0.14em]"
              }`}
            >
              <p>{whatsappLabel}</p>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
