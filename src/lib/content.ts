import { Locale, ProductItem, SiteDictionary } from "@/types/content";

export const products: ProductItem[] = [
  {
    id: "pic-1",
    category: "pastry",
    image: "/images/pastries/pic-1.png",
    title: { fr: "Gousse de vanille", ar: "غلاف الفانيلا" },
    alt: {
      fr: "Patisserie trompe-l'oeil en forme de gousse de vanille",
      ar: "حلوى ترومب لوي على شكل غلاف فانيلا",
    },
  },
  {
    id: "pic-2",
    category: "pastry",
    image: "/images/pastries/pic-2.png",
    title: { fr: "Cacahuete signature", ar: "فول سوداني سيغنتشر" },
    alt: {
      fr: "Patisserie trompe-l'oeil en forme de cacahuete",
      ar: "حلوى ترومب لوي على شكل فول سوداني",
    },
  },
  {
    id: "pic-3",
    category: "pastry",
    image: "/images/pastries/pic-3.png",
    title: { fr: "Fruit de la passion", ar: "باشن فروت" },
    alt: {
      fr: "Patisserie trompe-l'oeil fruit de la passion",
      ar: "حلوى ترومب لوي بنكهة فاكهة الباشن",
    },
  },
  {
    id: "pic-4",
    category: "pastry",
    image: "/images/pastries/pic-4.png",
    title: { fr: "Creation maison", ar: "إبداع منزلي" },
    alt: {
      fr: "Creation patissiere artisanale maison",
      ar: "إبداع حلويات حرفية منزلية",
    },
  },
  {
    id: "pic-5",
    category: "pastry",
    image: "/images/pastries/pic-5.png",
    title: { fr: "Trompe-l'oeil beurre", ar: "ترومب لوي زبدة" },
    alt: {
      fr: "Patisserie trompe-l'oeil en forme de beurre",
      ar: "حلوى ترومب لوي على شكل زبدة",
    },
  },
  {
    id: "pic-6",
    category: "pastry",
    image: "/images/pastries/pic-6.png",
    title: { fr: "Framboise", ar: "توت العليق" },
    alt: {
      fr: "Patisserie trompe-l'oeil framboise",
      ar: "حلوى ترومب لوي على شكل توت العليق",
    },
  },
  {
    id: "pic-7",
    category: "pastry",
    image: "/images/pastries/pic-7.png",
    title: { fr: "Citron", ar: "ليمون" },
    alt: {
      fr: "Patisserie trompe-l'oeil citron",
      ar: "حلوى ترومب لوي على شكل ليمون",
    },
  },
  {
    id: "pic-8",
    category: "pastry",
    image: "/images/pastries/pic-8.png",
    title: { fr: "Chocolat infini", ar: "شوكولا لا نهائية" },
    alt: {
      fr: "Gateau infiniment chocolat",
      ar: "كيك شوكولا غني جدا",
    },
  },
  {
    id: "pic-9",
    category: "cake",
    image: "/images/cakes/pic-9.png",
    title: { fr: "Cabosse", ar: "كابوس" },
    alt: {
      fr: "Gateau style trompe-l'oeil cabosse",
      ar: "كيك ترومب لوي على شكل كابوس",
    },
  },
  {
    id: "pic-10",
    category: "cake",
    image: "/images/cakes/pic-10.png",
    title: { fr: "Amande", ar: "لوز" },
    alt: {
      fr: "Gateau trompe-l'oeil amande",
      ar: "كيك ترومب لوي على شكل لوز",
    },
  },
  {
    id: "pic-11",
    category: "cake",
    image: "/images/cakes/pic-11.png",
    title: { fr: "Noisette", ar: "بندق" },
    alt: {
      fr: "Gateau trompe-l'oeil noisette",
      ar: "كيك ترومب لوي على شكل بندق",
    },
  },
  {
    id: "pic-12",
    category: "cake",
    image: "/images/cakes/pic-12.png",
    title: { fr: "Cacahuetes", ar: "فول سوداني" },
    alt: {
      fr: "Gateau trompe-l'oeil cacahuetes",
      ar: "كيك ترومب لوي على شكل فول سوداني",
    },
  },
];

export const dictionary: Record<Locale, SiteDictionary> = {
  fr: {
    nav: {
      brand: "L'Algeroise Oran",
      items: {
        products: "Creations",
        story: "Notre histoire",
        contact: "Contact",
      },
    },
    hero: {
      eyebrow: "Patisserie artisanale d'Oran",
      title: "Des trompe-l'oeil precis et elegants",
      subtitle:
        "Collection signature maison inspiree par la finesse de la patisserie moderne.",
      ctaPrimary: "Voir les creations",
      ctaSecondary: "Nous contacter",
      card: {
        tagline: "Signature atelier",
        title: "L'illusion patissiere, sculptee a la main",
        body: "Un univers visuel raffine ou chaque piece met en valeur la technique et la finition.",
        stats: [
          { value: "68", label: "Posts" },
          { value: "1.6k", label: "Communaute" },
          { value: "100%", label: "Maison" },
        ],
      },
    },
    sections: {
      products: {
        kicker: "Collection",
        title: "Nos creations",
        subtitle: "Une selection de patisseries et gateaux signatures.",
        pastryLabel: "Patisseries",
        cakeLabel: "Gateaux",
      },
      story: {
        kicker: "Maison",
        title: "L'art du detail",
        body: "Chaque piece est realisee a la main avec une attention precise aux textures, a l'equilibre et a la finition.",
        highlightsTitle: "Experience",
        highlights: [
          "Finitions nettes et textures contrastees",
          "Palette chocolat, caramel et creme",
          "Narration premium adaptee aux reseaux sociaux",
        ],
      },
      map: {
        kicker: "Oran",
        title: "Ou nous trouver",
        subtitle:
          "Oran centre - emplacement provisoire en attendant l'adresse finale.",
      },
    },
    contact: {
      kicker: "Contact",
      title: "Passez commande ou demandez une creation",
      subtitle: "Instagram et telephone sont actifs. WhatsApp sera active bientot.",
      instagram: "Instagram",
      phone: "Telephone",
      whatsapp: "WhatsApp",
      whatsappHint: "Lien temporairement indisponible",
    },
    footer: {
      rights: "L'Algeroise Oran. Tous droits reserves.",
    },
  },
  ar: {
    nav: {
      brand: "لألجيرواز وهران",
      items: {
        products: "الإبداعات",
        story: "قصتنا",
        contact: "اتصل بنا",
      },
    },
    hero: {
      eyebrow: "حلويات حرفية من وهران",
      title: "ترومب لوي راق ودقيق",
      subtitle: "تشكيلة منزلية مميزة مستوحاة من فن الحلويات الحديثة.",
      ctaPrimary: "استعرض الإبداعات",
      ctaSecondary: "تواصل معنا",
      card: {
        tagline: "توقيع الأتيلييه",
        title: "وهم بصري حلواني مصنوع يدويا",
        body: "هوية بصرية راقية تبرز التقنية العالية ودقة اللمسات النهائية.",
        stats: [
          { value: "68", label: "منشور" },
          { value: "1.6k", label: "متابع" },
          { value: "100%", label: "منزلي" },
        ],
      },
    },
    sections: {
      products: {
        kicker: "التشكيلة",
        title: "منتجاتنا",
        subtitle: "مجموعة من الحلويات والكيك المميز.",
        pastryLabel: "حلويات",
        cakeLabel: "كيك",
      },
      story: {
        kicker: "الورشة",
        title: "فن التفاصيل",
        body: "كل قطعة تصنع يدويا بعناية عالية في الملمس والتوازن واللمسة النهائية.",
        highlightsTitle: "الخبرة",
        highlights: [
          "تشطيبات دقيقة وتباين واضح في القوام",
          "لوحة ألوان شوكولا وكراميل وكريمة",
          "سرد بصري فاخر مناسب لمنصات التواصل",
        ],
      },
      map: {
        kicker: "وهران",
        title: "موقعنا",
        subtitle: "وسط وهران - موقع مؤقت إلى حين تأكيد العنوان النهائي.",
      },
    },
    contact: {
      kicker: "تواصل",
      title: "اطلب الآن أو احجز تصميمك الخاص",
      subtitle: "إنستغرام والهاتف مفعّلان. واتساب سيتوفر قريبا.",
      instagram: "إنستغرام",
      phone: "الهاتف",
      whatsapp: "واتساب",
      whatsappHint: "الرابط غير متاح حاليا",
    },
    footer: {
      rights: "لألجيرواز وهران. جميع الحقوق محفوظة.",
    },
  },
};
