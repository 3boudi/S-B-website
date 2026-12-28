import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import Navbar from "@/components/layout/Navbar";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/layout/Footer";
import { buildLocalizedMetadata, FAQ_SEO, normalizeLocale } from "@/lib/seo";
import { buildFaqSchema } from "@/lib/structuredData";
import { FAQ_NAMESPACES, pickMessages } from "@/lib/i18nNamespaces";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const seo = FAQ_SEO[locale];
  return buildLocalizedMetadata({
    locale,
    pathname: "/faq",
    title: seo.title,
    description: seo.description,
  });
}

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  setRequestLocale(locale);
  const allMessages = await getMessages();
  const pageMessages = pickMessages(allMessages, FAQ_NAMESPACES);

  const faqItems =
    (allMessages as { faq?: { items?: Array<{ q: string; a: string }> } }).faq
      ?.items || [];
  const faqSchema = buildFaqSchema(faqItems);

  return (
    <NextIntlClientProvider locale={locale} messages={pageMessages}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />
      <main className="page-enter pt-16 sm:pt-20">
        <FAQ headingLevel="h1" />
        <CTA />
      </main>
      <Footer />
    </NextIntlClientProvider>
  );
}
