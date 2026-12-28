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
      {/* Preload original scissors loader & both 3D GLB models in parallel on millisecond 1 */}
      <link rel="preload" href="/loading.webp" as="image" type="image/webp" />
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
