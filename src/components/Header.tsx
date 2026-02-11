import Image from "next/image";

import { LanguageToggle } from "@/components/LanguageToggle";

interface HeaderProps {
  brand: string;
  locale: "fr" | "ar";
  onLocaleChange: (locale: "fr" | "ar") => void;
  navItems: Array<{ label: string; href: string }>;
}

export function Header({
  brand,
  locale,
  onLocaleChange,
  navItems,
}: HeaderProps) {
  const isArabic = locale === "ar";

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[color-mix(in_oklab,var(--color-background)_82%,transparent)] backdrop-blur-lg">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#" className="group inline-flex items-center gap-3">
          <div className="relative h-10 w-10 overflow-hidden rounded-full border border-white/20 shadow-[0_0_24px_rgba(217,164,101,0.3)]">
            <Image
              src="/images/brand/logo.jpg"
              alt={`${brand} logo`}
              fill
              className="object-cover transition duration-500 group-hover:scale-105"
              sizes="40px"
            />
          </div>
          <span
            className={`text-base text-[var(--color-cream)] sm:text-lg ${
              isArabic
                ? "font-[var(--font-arabic)]"
                : "font-serif tracking-[0.14em]"
            }`}
          >
            {brand}
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 md:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`text-sm text-[var(--color-cream)]/80 transition hover:text-[var(--color-caramel)] ${
                isArabic
                  ? "font-[var(--font-arabic)]"
                  : "uppercase tracking-[0.22em]"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <LanguageToggle active={locale} onChange={onLocaleChange} />
      </div>
    </header>
  );
}
