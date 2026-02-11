import Image from "next/image";

interface FooterProps {
  locale: "fr" | "ar";
  brand: string;
  rights: string;
}

export function Footer({ locale, brand, rights }: FooterProps) {
  const isArabic = locale === "ar";

  return (
    <footer className="border-t border-white/10 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div className="inline-flex items-center gap-3">
          <div className="relative h-10 w-10 overflow-hidden rounded-full border border-white/20">
            <Image
              src="/images/brand/logo.jpg"
              alt={`${brand} logo`}
              fill
              className="object-cover"
              sizes="40px"
            />
          </div>
          <p
            className={`text-lg text-[var(--color-cream)] ${
              isArabic
                ? "font-[var(--font-arabic)]"
                : "font-serif tracking-[0.12em]"
            }`}
          >
            {brand}
          </p>
        </div>
        <p
          className={`text-xs text-[var(--color-cream)]/60 ${
            isArabic
              ? "font-[var(--font-arabic)]"
              : "uppercase tracking-[0.14em]"
          }`}
        >
          {rights}
        </p>
      </div>
    </footer>
  );
}
