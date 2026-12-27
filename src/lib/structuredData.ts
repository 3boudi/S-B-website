import {
  BRAND_NAME,
  DEFAULT_OG_IMAGE,
  OFFICIAL_SAME_AS,
  OFFICIAL_WHATSAPP_E164,
  SITE_URL,
  type SiteLocale,
} from "./seo";

export function buildCoreGraph(locale: SiteLocale) {
  const isAr = locale === "ar";
  const isFr = locale === "fr";

  const orgDescription = isAr
    ? "Salon DZ Tech هي الشركة المطوّرة لـ تطبيق صالون رقم 1 في الجزائر (Salon DZ Tech و Nails DZ Tech) لتسيير صالونات الحلاقة والتجميل ومتاجر الأظافر محلياً أوفلاين عبر 58 ولاية."
    : isFr
    ? "Salon DZ Tech développe le logiciel salon de coiffure N°1 en Algérie (Salon DZ Tech et Nails DZ Tech) : caisse hors ligne, chatbot WhatsApp, file d'attente TV et suivi mobile pour les 58 wilayas."
    : "Salon DZ Tech builds Algeria's #1 offline-first barbershop, beauty salon, and press-on nails management desktop software (Salon DZ Tech & Nails DZ Tech) across all 58 wilayas.";

  const appDescription = isAr
    ? "تطبيق صالون رقم 1 في الجزائر: برنامج تسيير صالونات الحلاقة والتجميل أوفلاين لويندوز (كاش POS، مواعيد، طابور TV، ولاء، شات بوت واتساب، تطبيق الزبائن وتحكم عن بُعد من الهاتف) مع تجربة مجانية 7 أيام."
    : isFr
    ? "Application salon N°1 en Algérie : logiciel bureau Windows hors ligne pour barbiers et salons de beauté (caisse POS, rendez-vous, file TV, fidélité, chatbot WhatsApp, appli clients et contrôle à distance) avec essai gratuit 7 jours."
    : "Algeria's #1 offline desktop software for barbershops and beauty salons on Windows 10/11: POS checkout, appointments, Lounge TV queue, loyalty cards, WhatsApp AI booking chatbot, client mobile portal, and remote owner control with a 7-day free trial.";

  const featureList = isAr
    ? [
        "يعمل 100% أوفلاين على Windows 10 و Windows 11 بدون اشتراك سحابي",
        "نقطة بيع POS وطباعة وصولات حرارية 58mm و 80mm",
        "شات بوت واتساب ذكي للحجز التلقائي والرد 24/7 (VIP)",
        "شاشة طابور انتظار حية على التلفاز Smart TV و HDMI",
        "تطبيق رقمي للزبائن ببطاقة ولاء ثلاثية الأبعاد (VIP)",
        "تحكم لحظي كامل بالصالون عن بُعد من هاتف المدير (VIP)",
        "إشعارات ويندوز في الخلفية ونظام تحديث تلقائي صامت",
        "دعم كامل للعربية (RTL) والفرنسية والإنجليزية وتجربة مجانية 7 أيام",
      ]
    : isFr
    ? [
        "Fonctionne 100% hors ligne sur Windows 10 et Windows 11",
        "Caisse POS rapide et tickets thermiques 58mm / 80mm",
        "Chatbot WhatsApp automatique 24h/24 pour réservations (VIP)",
        "Affichage de file d'attente en direct sur Smart TV et HDMI",
        "Application client dédiée avec carte de fidélité 3D (VIP)",
        "Contrôle à distance en temps réel depuis le smartphone du gérant (VIP)",
        "Notifications Windows en arrière-plan et mises à jour automatiques",
        "Interface Arabe (RTL), Français, Anglais et essai gratuit 7 jours",
      ]
    : [
        "100% offline-first desktop app for Windows 10 & Windows 11",
        "Fast POS checkout with 58mm & 80mm thermal receipt printing",
        "24/7 Smart WhatsApp AI booking chatbot & auto-reminders (VIP)",
        "Live Lounge TV waiting queue display over Wi-Fi or HDMI",
        "Dedicated client mobile portal with 3D loyalty card (VIP)",
        "Real-time remote owner control from iPhone or Android (VIP)",
        "Background Windows notifications and silent automatic updates",
        "Arabic (RTL), French & English UI with a 7-day free trial",
      ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: BRAND_NAME,
        alternateName: [
          "salondztech",
          "Salon DZ",
          "تطبيق صالون رقم 1",
          "لوجيسيال صالون حلاقة الجزائر",
          "لوجيسيال حفاف",
          "Logiciel Salon Coiffure Algérie",
        ],
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/logo2.png`,
          width: 512,
          height: 521,
        },
        image: DEFAULT_OG_IMAGE.url,
        description: orgDescription,
        areaServed: {
          "@type": "Country",
          name: "Algeria",
        },
        knowsAbout: [
          "Barbershop Management Software",
          "Beauty Salon POS",
          "WhatsApp Booking Automation",
          "Press-on Nails Wholesale Management",
          "برنامج تسيير صالون حلاقة وتجميل في الجزائر",
          "لوجيسيال حفاف وكوافور أوفلاين",
          "Logiciel de caisse salon de coiffure Algérie",
        ],
        sameAs: OFFICIAL_SAME_AS,
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: OFFICIAL_WHATSAPP_E164,
            contactType: "customer support",
            areaServed: "DZ",
            availableLanguage: ["Arabic", "French", "English"],
          },
          {
            "@type": "ContactPoint",
            telephone: OFFICIAL_WHATSAPP_E164,
            contactType: "sales",
            areaServed: "DZ",
            availableLanguage: ["Arabic", "French", "English"],
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: isAr ? "Salon DZ Tech — تطبيق صالون رقم 1" : BRAND_NAME,
        inLanguage: ["ar-DZ", "fr-DZ", "en"],
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#salondztech-app`,
        name: "Salon DZ Tech",
        alternateName: [
          "salondztech",
          "تطبيق صالون رقم 1",
          "برنامج تسيير صالون حلاقة وتجميل",
          "لوجيسيال حفاف",
          "Logiciel Salon de Coiffure Algérie",
        ],
        url: `${SITE_URL}/${locale}`,
        downloadUrl: `${SITE_URL}/${locale}/download`,
        screenshot: DEFAULT_OG_IMAGE.url,
        image: DEFAULT_OG_IMAGE.url,
        operatingSystem: "Windows 10, Windows 11",
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "Salon & Barbershop Management POS",
        inLanguage: ["ar-DZ", "fr-DZ", "en"],
        description: appDescription,
        featureList,
        publisher: { "@id": `${SITE_URL}/#organization` },
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "DZD",
          lowPrice: "1500",
          highPrice: "31000",
          offerCount: "5",
          offers: [
            {
              "@type": "Offer",
              name: "Salon DZ Tech Standard — Monthly",
              price: "1500",
              priceCurrency: "DZD",
              availability: "https://schema.org/InStock",
            },
            {
              "@type": "Offer",
              name: "Salon DZ Tech Standard — Yearly",
              price: "10990",
              priceCurrency: "DZD",
              availability: "https://schema.org/InStock",
            },
            {
              "@type": "Offer",
              name: "Salon DZ Tech Standard — Lifetime",
              price: "31000",
              priceCurrency: "DZD",
              availability: "https://schema.org/InStock",
            },
            {
              "@type": "Offer",
              name: "Salon DZ Tech VIP — Monthly",
              price: "2000",
              priceCurrency: "DZD",
              availability: "https://schema.org/InStock",
            },
            {
              "@type": "Offer",
              name: "Salon DZ Tech VIP — Yearly",
              price: "13990",
              priceCurrency: "DZD",
              availability: "https://schema.org/InStock",
            },
          ],
        },
        sameAs: OFFICIAL_SAME_AS,
      },
    ],
  };
}

export function buildFaqSchema(items: Array<{ q: string; a: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function buildNailsAppSchema(locale: SiteLocale) {
  const isAr = locale === "ar";
  const isFr = locale === "fr";

  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${SITE_URL}/#nailsdztech-app`,
    name: "Nails DZ Tech",
    alternateName: [
      "برنامج إدارة تجارة الأظافر الجزائر",
      "تطبيق أظافر Press-on Nails",
      "Logiciel Gestion Onglerie & Press-on Nails Algérie",
    ],
    url: `${SITE_URL}/${locale}/nails`,
    downloadUrl: `${SITE_URL}/${locale}/nails`,
    image: `${SITE_URL}/images/nails/icon.png`,
    operatingSystem: "Windows 10, Windows 11",
    applicationCategory: "BusinessApplication",
    inLanguage: ["ar-DZ", "fr-DZ", "en"],
    description: isAr
      ? "نظام سطح مكتب محلي أوفلاين من Salon DZ Tech لإدارة تجارة Press-on Nails ومستحضرات التجميل في الجزائر: المخزون، الطلبيات، ملصقات الشحن لـ 58 ولاية والمحاسبة مع تجربة مجانية 7 أيام."
      : isFr
      ? "Logiciel bureau hors ligne par Salon DZ Tech pour la gestion de vente en gros et détail de Press-on Nails et cosmétiques en Algérie (58 wilayas) avec essai gratuit 7 jours."
      : "Offline-first Windows desktop management suite by Salon DZ Tech for Press-on Nails and beauty wholesale/retail businesses in Algeria across 58 wilayas, with a 7-day free trial.",
    publisher: { "@id": `${SITE_URL}/#organization` },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "DZD",
      lowPrice: "11000",
      highPrice: "28000",
      offerCount: "2",
      offers: [
        {
          "@type": "Offer",
          name: "Nails DZ Tech — Lifetime License (One-Time)",
          price: "28000",
          priceCurrency: "DZD",
          availability: "https://schema.org/InStock",
        },
        {
          "@type": "Offer",
          name: "Nails DZ Tech — 3-Installment Plan (per payment)",
          price: "11000",
          priceCurrency: "DZD",
          availability: "https://schema.org/InStock",
        },
      ],
    },
  };
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; url: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
