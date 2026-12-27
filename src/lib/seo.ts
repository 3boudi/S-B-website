import type { Metadata } from "next";

export type SiteLocale = "ar" | "fr" | "en";

export const SITE_URL = "https://salondz.tech";
export const BRAND_NAME = "Salon DZ Tech";

export const OFFICIAL_WHATSAPP_NUMBER = "213660996754";
export const OFFICIAL_WHATSAPP_E164 = "+213660996754";
export const OFFICIAL_WHATSAPP_DISPLAY = "0660 99 67 54";

export const SOCIAL_LINKS = {
  whatsapp: `https://wa.me/${OFFICIAL_WHATSAPP_NUMBER}`,
  youtube: "https://www.youtube.com/@SalonDZtech",
  tiktok: "https://www.tiktok.com/@salondztech",
  instagram: "https://www.instagram.com/salondz.tech/",
  facebook: "https://www.facebook.com/profile.php?id=61589267194870",
} as const;

export const OFFICIAL_SAME_AS: string[] = [
  SOCIAL_LINKS.youtube,
  SOCIAL_LINKS.tiktok,
  SOCIAL_LINKS.instagram,
  SOCIAL_LINKS.facebook,
];

export const DEFAULT_OG_IMAGE = {
  url: `${SITE_URL}/og-salondztech.png`,
  width: 1200,
  height: 630,
  type: "image/png",
} as const;

export function normalizeLocale(raw: string): SiteLocale {
  if (raw === "fr" || raw === "en" || raw === "ar") return raw;
  return "ar";
}

export function buildWhatsAppUrl(message?: string): string {
  if (!message) return SOCIAL_LINKS.whatsapp;
  return `${SOCIAL_LINKS.whatsapp}?text=${encodeURIComponent(message)}`;
}

const OG_LOCALES: Record<SiteLocale, { locale: string; alternates: string[] }> = {
  ar: { locale: "ar_DZ", alternates: ["fr_DZ", "en_US"] },
  fr: { locale: "fr_DZ", alternates: ["ar_DZ", "en_US"] },
  en: { locale: "en_US", alternates: ["ar_DZ", "fr_DZ"] },
};

export interface LocalizedPageSeoOptions {
  locale: string;
  /** Route path after locale, e.g. "" for home, "/download", "/nails" */
  pathname?: string;
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: {
    url: string;
    width?: number;
    height?: number;
    alt?: string;
    type?: string;
  };
  noIndex?: boolean;
}

export function buildLocalizedMetadata({
  locale: rawLocale,
  pathname = "",
  title,
  description,
  ogTitle,
  ogDescription,
  ogImage,
  noIndex = false,
}: LocalizedPageSeoOptions): Metadata {
  const locale = normalizeLocale(rawLocale);
  const cleanPath =
    pathname && !pathname.startsWith("/") ? `/${pathname}` : pathname;
  const canonicalUrl = `${SITE_URL}/${locale}${cleanPath}`;
  const ogLoc = OG_LOCALES[locale];

  const resolvedOgTitle = ogTitle ?? title;
  const resolvedOgDescription = ogDescription ?? description;
  const imageAlt =
    ogImage?.alt ??
    (locale === "ar"
      ? "Salon DZ Tech — تطبيق صالون رقم 1"
      : locale === "fr"
      ? "Salon DZ Tech — Application Salon N°1 en Algérie"
      : "Salon DZ Tech — #1 Barber & Salon Management App");

  const resolvedImage = {
    url: ogImage?.url ?? DEFAULT_OG_IMAGE.url,
    width: ogImage?.width ?? DEFAULT_OG_IMAGE.width,
    height: ogImage?.height ?? DEFAULT_OG_IMAGE.height,
    type: ogImage?.type ?? DEFAULT_OG_IMAGE.type,
    alt: imageAlt,
  };

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        ar: `${SITE_URL}/ar${cleanPath}`,
        fr: `${SITE_URL}/fr${cleanPath}`,
        en: `${SITE_URL}/en${cleanPath}`,
        "x-default": `${SITE_URL}/ar${cleanPath}`,
      },
    },
    openGraph: {
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      url: canonicalUrl,
      siteName: BRAND_NAME,
      locale: ogLoc.locale,
      alternateLocale: ogLoc.alternates,
      type: "website",
      images: [resolvedImage],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      images: [resolvedImage.url],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          nocache: true,
          googleBot: {
            index: false,
            follow: false,
            noimageindex: true,
          },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
  };
}

export const HOME_SEO: Record<
  SiteLocale,
  {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  }
> = {
  ar: {
    title: "Salon DZ Tech — تطبيق صالون رقم 1 لتسيير صالونات الحلاقة",
    description:
      "تطبيق صالون رقم 1 في الجزائر: برنامج تسيير صالونات الحلاقة والتجميل أوفلاين مع شات بوت واتساب ذكي، طابور TV وتطبيق الزبائن. تجربة 7 أيام مجاناً.",
    ogTitle: "Salon DZ Tech — تطبيق صالون رقم 1",
    ogDescription:
      "تطبيق صالون رقم 1 في الجزائر لتسيير صالونات الحلاقة والتجميل أوفلاين مع شات بوت واتساب ذكي وطابور TV وتطبيق الزبائن.",
  },
  fr: {
    title: "Salon DZ Tech — Logiciel Salon de Coiffure N°1 en Algérie",
    description:
      "Application salon N°1 en Algérie : logiciel hors ligne pour coiffeurs et beauté avec chatbot WhatsApp, file TV et appli clients. Essai gratuit 7 jours.",
    ogTitle: "Salon DZ Tech — Application Salon N°1",
    ogDescription:
      "Application salon N°1 en Algérie : gestion hors ligne pour salons de coiffure et beauté, chatbot WhatsApp et contrôle mobile.",
  },
  en: {
    title: "Salon DZ Tech — #1 Barber & Salon Management Software",
    description:
      "#1 salon app in Algeria: offline barbershop & beauty salon software with WhatsApp AI booking, TV queue display & client booking app. Free 7-day trial.",
    ogTitle: "Salon DZ Tech — #1 Salon Management App",
    ogDescription:
      "#1 Salon App in Algeria — Offline barbershop & beauty salon software with WhatsApp AI booking, TV queue & mobile remote control.",
  },
};
