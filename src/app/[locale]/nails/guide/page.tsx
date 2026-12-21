import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import NailsGuidePdfViewer from "@/components/sections/nails/NailsGuidePdfViewer";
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
    title: `${content.guideSection.title} | Salon DZ Tech`,
    description: content.guideSection.desc,
    alternates: {
      canonical: `https://salondz.tech/${resolved}/nails/guide`,
      languages: {
        ar: "https://salondz.tech/ar/nails/guide",
        fr: "https://salondz.tech/fr/nails/guide",
        en: "https://salondz.tech/en/nails/guide",
      },
    },
  };
}

export default async function NailsGuidePage({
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
      <main className="relative min-h-screen pt-24 sm:pt-28 pb-16 bg-[#FAF9F8] dark:bg-[#0B090C] z-10">
        <NailsGuidePdfViewer locale={resolved} />
      </main>
      <Footer />
    </>
  );
}
