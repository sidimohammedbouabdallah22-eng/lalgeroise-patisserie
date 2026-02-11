import { ProductCategory } from "@/types/content";

interface CategoryTabsProps {
  activeCategory: ProductCategory;
  onChange: (category: ProductCategory) => void;
  locale: "fr" | "ar";
  pastryLabel: string;
  cakeLabel: string;
}

export function CategoryTabs({
  activeCategory,
  onChange,
  locale,
  pastryLabel,
  cakeLabel,
}: CategoryTabsProps) {
  const isArabic = locale === "ar";

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 p-1">
      <button
        type="button"
        onClick={() => onChange("pastry")}
        aria-pressed={activeCategory === "pastry"}
        className={`rounded-full px-5 py-2 text-xs font-semibold text-[var(--color-ink)] transition ${
          activeCategory === "pastry"
            ? "bg-[var(--color-caramel)]"
            : "bg-transparent text-[var(--color-cream)]/75 hover:text-[var(--color-cream)]"
        } ${isArabic ? "font-[var(--font-arabic)]" : "uppercase tracking-[0.16em]"}`}
      >
        {pastryLabel}
      </button>
      <button
        type="button"
        onClick={() => onChange("cake")}
        aria-pressed={activeCategory === "cake"}
        className={`rounded-full px-5 py-2 text-xs font-semibold transition ${
          activeCategory === "cake"
            ? "bg-[var(--color-caramel)] text-[var(--color-ink)]"
            : "bg-transparent text-[var(--color-cream)]/75 hover:text-[var(--color-cream)]"
        } ${isArabic ? "font-[var(--font-arabic)]" : "uppercase tracking-[0.16em]"}`}
      >
        {cakeLabel}
      </button>
    </div>
  );
}
