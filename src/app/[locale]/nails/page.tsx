import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import NailsLandingView from "@/components/sections/nails/NailsLandingView";
import { NAILS_CONTENT, resolveNailsLocale } from "@/data/nailsApp";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const resolved = resolveNailsLocale(locale);
  const content = NAILS_CONTENT[resolved];

  return {
    title: content.metaTitle,
    description: content.metaDesc,
    alternates: {
      canonical: `https://salondz.tech/${resolved}/nails`,
      languages: {
        ar: "https://salondz.tech/ar/nails",
        fr: "https://salondz.tech/fr/nails",
        en: "https://salondz.tech/en/nails",
      },
    },
  };
}

export default async function NailsAppPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const resolved = resolveNailsLocale(locale);

  return (
    <>
      <Navbar />
      <NailsLandingView locale={resolved} />
      <Footer />
    </>
  );
}
