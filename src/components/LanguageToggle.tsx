type Locale = "fr" | "ar";

interface LanguageToggleProps {
  active: Locale;
  onChange: (locale: Locale) => void;
}

export function LanguageToggle({ active, onChange }: LanguageToggleProps) {
  return (
    <div
      className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/20 p-1 backdrop-blur-sm"
      role="group"
      aria-label="Language switcher"
    >
      <button
        type="button"
        aria-pressed={active === "fr"}
        onClick={() => onChange("fr")}
        className={`rounded-full px-3 py-1 text-xs font-semibold tracking-[0.2em] transition ${
          active === "fr"
            ? "bg-[var(--color-caramel)] text-[var(--color-ink)]"
            : "text-[var(--color-cream)]/80 hover:text-[var(--color-cream)]"
        }`}
      >
        FR
      </button>
      <button
        type="button"
        aria-pressed={active === "ar"}
        onClick={() => onChange("ar")}
        className={`rounded-full px-3 py-1 text-xs font-semibold tracking-[0.2em] transition ${
          active === "ar"
            ? "bg-[var(--color-caramel)] text-[var(--color-ink)]"
            : "text-[var(--color-cream)]/80 hover:text-[var(--color-cream)]"
        }`}
      >
        AR
      </button>
    </div>
  );
}
