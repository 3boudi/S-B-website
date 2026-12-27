import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import WhatsNewV2 from "@/components/sections/WhatsNewV2";
import Dashboard from "@/components/sections/Dashboard";
import Features from "@/components/sections/Features";
import HowItWorks from "@/components/sections/HowItWorks";
import Pricing from "@/components/sections/Pricing";
import AeoKnowledgeSection from "@/components/sections/AeoKnowledgeSection";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/layout/Footer";
import DemoButton from "@/components/ui/DemoButton";
import { buildLocalizedMetadata, HOME_SEO, normalizeLocale } from "@/lib/seo";
import { buildFaqSchema } from "@/lib/structuredData";
import { HOME_NAMESPACES, pickMessages } from "@/lib/i18nNamespaces";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const seo = HOME_SEO[locale];
  return buildLocalizedMetadata({
    locale,
    pathname: "",
    title: seo.title,
    description: seo.description,
    ogTitle: seo.ogTitle,
    ogDescription: seo.ogDescription,
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  setRequestLocale(locale);
  const allMessages = await getMessages();
  const homeMessages = pickMessages(allMessages, HOME_NAMESPACES);

  const faqItems =
    (allMessages as { faq?: { items?: Array<{ q: string; a: string }> } }).faq
      ?.items || [];
  const faqSchema = buildFaqSchema(faqItems);

  return (
    <NextIntlClientProvider locale={locale} messages={homeMessages}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />
      <main>
        <Hero />
        <WhatsNewV2 />
        <Dashboard />
        <div className="cv-auto">
          <Features />
        </div>
        <div className="cv-auto">
          <HowItWorks />
        </div>
        <div className="cv-auto">
          <Pricing />
        </div>
        <div className="cv-auto">
          <AeoKnowledgeSection locale={locale} />
        </div>
        <div className="cv-auto">
          <FAQ />
        </div>
        <div className="cv-auto">
          <CTA />
        </div>
      </main>
      <div className="cv-auto">
        <Footer />
      </div>
      <DemoButton />
    </NextIntlClientProvider>
  );
}
