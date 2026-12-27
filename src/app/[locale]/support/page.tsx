import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SupportContent from "@/components/sections/SupportContent";
import { buildLocalizedMetadata, normalizeLocale, SITE_URL } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/structuredData";
import { LAYOUT_NAMESPACES, pickMessages } from "@/lib/i18nNamespaces";

const SUPPORT_TITLES = {
  ar: "الدعم الفني وحل المشاكل لبرنامج الصالون | Salon DZ Tech",
  fr: "Support Technique et Dépannage Windows | Salon DZ Tech",
  en: "Technical Support & Troubleshooting Hub | Salon DZ Tech",
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const t = await getTranslations({ locale, namespace: "supportPage" });

  return buildLocalizedMetadata({
    locale,
    pathname: "/support",
    title: SUPPORT_TITLES[locale],
    description: t("subtitle").slice(0, 155),
  });
}

export default async function SupportPage({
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
    "supportPage",
  ]);
  const homeCrumb =
    locale === "ar" ? "الرئيسية" : locale === "fr" ? "Accueil" : "Home";
  const crumb =
    locale === "ar"
      ? "الدعم الفني"
      : locale === "fr"
      ? "Support"
      : "Support";
  const breadcrumb = buildBreadcrumbSchema([
    { name: homeCrumb, url: `${SITE_URL}/${locale}` },
    { name: crumb, url: `${SITE_URL}/${locale}/support` },
  ]);

  return (
    <NextIntlClientProvider locale={locale} messages={pageMessages}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <Navbar />
      <main className="min-h-screen pt-24 pb-20">
        <SupportContent />
      </main>
      <Footer />
    </NextIntlClientProvider>
  );
}
