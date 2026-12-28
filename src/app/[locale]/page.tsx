import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import Navbar from "@/components/layout/Navbar";
import EcosystemShowcase3D from "@/components/showcase3d/EcosystemShowcase3D";
import Footer from "@/components/layout/Footer";
import { buildLocalizedMetadata, HOME_SEO, normalizeLocale } from "@/lib/seo";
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

  return (
    <NextIntlClientProvider locale={locale} messages={homeMessages}>
      {/* Start fetching both 3D GLB models in parallel with initial JS chunks so the loading screen finishes as fast as possible */}
      <link rel="preload" href="/models/laptop.glb" as="fetch" crossOrigin="anonymous" />
      <link rel="preload" href="/models/smartphone.glb" as="fetch" crossOrigin="anonymous" />
      <Navbar />
      <main>
        <EcosystemShowcase3D />
      </main>
      <Footer />
    </NextIntlClientProvider>
  );
}
