import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import TutorialsPlaylistViewer from "@/components/sections/TutorialsPlaylistViewer";
import { buildLocalizedMetadata, normalizeLocale, SITE_URL } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/structuredData";
import { LAYOUT_NAMESPACES, pickMessages } from "@/lib/i18nNamespaces";

const TUTORIALS_TITLES = {
  ar: "سلسلة فيديوهات تعلم برنامج صالون الحلاقة | Salon DZ Tech",
  fr: "Tutoriels Vidéo de Formation Coiffure | Salon DZ Tech",
  en: "Video Tutorials & Salon Training Series | Salon DZ Tech",
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const t = await getTranslations({ locale, namespace: "tutorialsPage" });

  return buildLocalizedMetadata({
    locale,
    pathname: "/tutorials",
    title: TUTORIALS_TITLES[locale],
    description: t("desc").slice(0, 155),
  });
}

export default async function TutorialsPage({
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
    "tutorialsPage",
  ]);
  const homeCrumb =
    locale === "ar" ? "الرئيسية" : locale === "fr" ? "Accueil" : "Home";
  const crumb =
    locale === "ar"
      ? "سلسلة التعلم"
      : locale === "fr"
      ? "Tutoriels"
      : "Tutorials";
  const breadcrumb = buildBreadcrumbSchema([
    { name: homeCrumb, url: `${SITE_URL}/${locale}` },
    { name: crumb, url: `${SITE_URL}/${locale}/tutorials` },
  ]);

  return (
    <NextIntlClientProvider locale={locale} messages={pageMessages}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <Navbar />
      <main className="relative min-h-screen pt-24 sm:pt-28 pb-16 z-10">
        <TutorialsPlaylistViewer locale={locale} />
      </main>
      <Footer />
    </NextIntlClientProvider>
  );
}
