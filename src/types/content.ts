export type Locale = "fr" | "ar";

export type ProductCategory = "pastry" | "cake";

export interface LocalizedText {
  fr: string;
  ar: string;
}

export interface ProductItem {
  id: string;
  category: ProductCategory;
  image: string;
  title: LocalizedText;
  alt: LocalizedText;
}

export interface SiteDictionary {
  nav: {
    brand: string;
    items: {
      products: string;
      story: string;
      contact: string;
    };
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    card: {
      tagline: string;
      title: string;
      body: string;
      stats: Array<{
        value: string;
        label: string;
      }>;
    };
  };
  sections: {
    products: {
      kicker: string;
      title: string;
      subtitle: string;
      pastryLabel: string;
      cakeLabel: string;
    };
    story: {
      kicker: string;
      title: string;
      body: string;
      highlightsTitle: string;
      highlights: string[];
    };
    map: {
      kicker: string;
      title: string;
      subtitle: string;
    };
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    instagram: string;
    phone: string;
    whatsapp: string;
    whatsappHint: string;
  };
  footer: {
    rights: string;
  };
}
