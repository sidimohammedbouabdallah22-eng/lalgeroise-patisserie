"use client";

import { useMemo, useState } from "react";

import { CategoryTabs } from "@/components/CategoryTabs";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MapSection } from "@/components/MapSection";
import { ProductGallery } from "@/components/ProductGallery";
import { StorySection } from "@/components/StorySection";
import {
  INSTAGRAM_URL,
  MAP_EMBED_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  WHATSAPP_URL_PLACEHOLDER,
} from "@/lib/config";
import { dictionary, products } from "@/lib/content";
import { Locale, ProductCategory } from "@/types/content";

export default function Home() {
  const [locale, setLocale] = useState<Locale>("fr");
  const [activeCategory, setActiveCategory] = useState<ProductCategory>("pastry");

  const isArabic = locale === "ar";
  const content = dictionary[locale];

  const filteredProducts = useMemo(
    () =>
      products
        .filter((item) => item.category === activeCategory)
        .map((item) => ({
          id: item.id,
          image: item.image,
          title: item.title[locale],
          alt: item.alt[locale],
        })),
    [activeCategory, locale],
  );

  return (
    <div
      lang={locale}
      dir={isArabic ? "rtl" : "ltr"}
      className={`relative min-h-screen overflow-hidden ${
        isArabic ? "locale-ar" : ""
      }`}
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-28 top-12 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(217,164,101,0.24),transparent_70%)] blur-2xl" />
        <div className="absolute right-0 top-1/4 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(182,122,66,0.2),transparent_70%)] blur-2xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(245,233,221,0.14),transparent_70%)] blur-2xl" />
      </div>

      <Header
        brand={content.nav.brand}
        locale={locale}
        onLocaleChange={setLocale}
        navItems={[
          { label: content.nav.items.products, href: "#products" },
          { label: content.nav.items.story, href: "#story" },
          { label: content.nav.items.contact, href: "#contact" },
        ]}
      />

      <main className="relative z-10 pb-10">
        <Hero
          locale={locale}
          eyebrow={content.hero.eyebrow}
          title={content.hero.title}
          subtitle={content.hero.subtitle}
          ctaPrimary={content.hero.ctaPrimary}
          ctaSecondary={content.hero.ctaSecondary}
          cardTagline={content.hero.card.tagline}
          cardTitle={content.hero.card.title}
          cardBody={content.hero.card.body}
          stats={content.hero.card.stats}
        />

        <section id="products" className="px-4 py-10 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-6xl">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div>
                <p
                  className={`text-xs text-[var(--color-caramel)] ${
                    isArabic
                      ? "font-[var(--font-arabic)]"
                      : "uppercase tracking-[0.24em]"
                  }`}
                >
                  {content.sections.products.kicker}
                </p>
                <h2
                  className={`mt-3 text-3xl text-[var(--color-cream)] sm:text-4xl ${
                    isArabic ? "font-[var(--font-arabic)]" : "font-serif"
                  }`}
                >
                  {content.sections.products.title}
                </h2>
                <p
                  className={`mt-3 max-w-2xl text-sm text-[var(--color-cream)]/75 sm:text-base ${
                    isArabic ? "font-[var(--font-arabic)]" : ""
                  }`}
                >
                  {content.sections.products.subtitle}
                </p>
              </div>
              <CategoryTabs
                activeCategory={activeCategory}
                onChange={setActiveCategory}
                locale={locale}
                pastryLabel={content.sections.products.pastryLabel}
                cakeLabel={content.sections.products.cakeLabel}
              />
            </div>
            <ProductGallery items={filteredProducts} />
          </div>
        </section>

        <StorySection
          locale={locale}
          kicker={content.sections.story.kicker}
          title={content.sections.story.title}
          body={content.sections.story.body}
          highlightsTitle={content.sections.story.highlightsTitle}
          highlights={content.sections.story.highlights}
        />

        <MapSection
          locale={locale}
          kicker={content.sections.map.kicker}
          title={content.sections.map.title}
          subtitle={content.sections.map.subtitle}
          mapUrl={MAP_EMBED_URL}
        />

        <ContactSection
          locale={locale}
          kicker={content.contact.kicker}
          title={content.contact.title}
          subtitle={content.contact.subtitle}
          instagramLabel={content.contact.instagram}
          phoneLabel={content.contact.phone}
          whatsappLabel={content.contact.whatsapp}
          whatsappHint={content.contact.whatsappHint}
          instagramUrl={INSTAGRAM_URL}
          phoneHref={PHONE_TEL}
          phoneDisplay={PHONE_DISPLAY}
          whatsappUrl={WHATSAPP_URL_PLACEHOLDER}
        />
      </main>

      <Footer
        locale={locale}
        brand={content.nav.brand}
        rights={content.footer.rights}
      />
    </div>
  );
}
