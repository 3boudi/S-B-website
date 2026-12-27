import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import GuidePdfViewer from "@/components/sections/GuidePdfViewer";
import { buildLocalizedMetadata, normalizeLocale, SITE_URL } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/structuredData";
import { LAYOUT_NAMESPACES, pickMessages } from "@/lib/i18nNamespaces";

const GUIDE_META = {
  ar: {
    title: "دليل المستخدم الشامل والمصوّر لبرنامج | Salon DZ Tech",
    description:
      "دليل استخدام تطبيق صالون رقم 1 في الجزائر (Salon DZ Tech): شرح التثبيت، الكاش POS، طابور TV، شات بوت واتساب وتطبيق الزبائن خطوة بخطوة.",
    crumb: "دليل المستخدم",
    homeCrumb: "الرئيسية",
  },
  fr: {
    title: "Guide Utilisateur Complet et Illustré | Salon DZ Tech",
    description:
      "Manuel complet de Salon DZ Tech : installation Windows, caisse POS, file d'attente TV, chatbot WhatsApp et portail client étape par étape.",
    crumb: "Guide",
    homeCrumb: "Accueil",
  },
  en: {
    title: "Complete Illustrated Salon User Guide | Salon DZ Tech",
    description:
      "Step-by-step manual for Salon DZ Tech: Windows setup, offline POS checkout, Lounge TV queue, WhatsApp AI booking bot, and remote access.",
    crumb: "User Guide",
    homeCrumb: "Home",
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const meta = GUIDE_META[locale];
  return buildLocalizedMetadata({
    locale,
    pathname: "/guide",
    title: meta.title,
    description: meta.description,
  });
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  setRequestLocale(locale);
  const allMessages = await getMessages();
  const pageMessages = pickMessages(allMessages, [
    ...LAYOUT_NAMESPACES,
    "guidePage",
  ]);
  const meta = GUIDE_META[locale];
  const breadcrumb = buildBreadcrumbSchema([
    { name: meta.homeCrumb, url: `${SITE_URL}/${locale}` },
    { name: meta.crumb, url: `${SITE_URL}/${locale}/guide` },
  ]);

  return (
    <NextIntlClientProvider locale={locale} messages={pageMessages}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <Navbar />
      <main className="relative min-h-screen pt-24 sm:pt-28 pb-16 z-10">
        <GuidePdfViewer />
      </main>
      <Footer />
    </NextIntlClientProvider>
  );
}
