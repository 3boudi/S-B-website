import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import Navbar from "@/components/layout/Navbar";
import Dashboard from "@/components/sections/Dashboard";
import Features from "@/components/sections/Features";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/layout/Footer";
import {
  buildLocalizedMetadata,
  FEATURES_SEO,
  normalizeLocale,
} from "@/lib/seo";
import { FEATURES_NAMESPACES, pickMessages } from "@/lib/i18nNamespaces";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const seo = FEATURES_SEO[locale];
  return buildLocalizedMetadata({
    locale,
    pathname: "/features",
    title: seo.title,
    description: seo.description,
  });
}

export default async function FeaturesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  setRequestLocale(locale);
  const allMessages = await getMessages();
  const pageMessages = pickMessages(allMessages, FEATURES_NAMESPACES);

  return (
    <NextIntlClientProvider locale={locale} messages={pageMessages}>
      <Navbar />
      <main className="page-enter pt-16 sm:pt-20">
        <Dashboard headingLevel="h1" />
        <Features />
        <CTA />
      </main>
      <Footer />
    </NextIntlClientProvider>
  );
}
