import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import Navbar from "@/components/layout/Navbar";
import HowItWorks from "@/components/sections/HowItWorks";
import Pricing from "@/components/sections/Pricing";
import Footer from "@/components/layout/Footer";
import {
  buildLocalizedMetadata,
  PRICING_SEO,
  normalizeLocale,
} from "@/lib/seo";
import { PRICING_NAMESPACES, pickMessages } from "@/lib/i18nNamespaces";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const seo = PRICING_SEO[locale];
  return buildLocalizedMetadata({
    locale,
    pathname: "/pricing",
    title: seo.title,
    description: seo.description,
  });
}

export default async function PricingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  setRequestLocale(locale);
  const allMessages = await getMessages();
  const pageMessages = pickMessages(allMessages, PRICING_NAMESPACES);

  return (
    <NextIntlClientProvider locale={locale} messages={pageMessages}>
      <Navbar />
      <main className="page-enter pt-16 sm:pt-20">
        <HowItWorks headingLevel="h1" />
        <Pricing />
      </main>
      <Footer />
    </NextIntlClientProvider>
  );
}
