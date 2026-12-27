import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import NailsGuidePdfViewer from "@/components/sections/nails/NailsGuidePdfViewer";
import { NAILS_CONTENT, resolveNailsLocale } from "@/data/nailsApp";
import { buildLocalizedMetadata, SITE_URL } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/structuredData";

const NAILS_GUIDE_TITLES = {
  ar: "دليل مستخدم Nails DZ Tech المصوّر والكامل | Salon DZ Tech",
  fr: "Guide Utilisateur Complet Nails DZ Tech | Salon DZ Tech",
  en: "Complete Nails DZ Tech User Guide & Manual | Salon DZ Tech",
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const resolved = resolveNailsLocale(locale);
  const content = NAILS_CONTENT[resolved];

  return buildLocalizedMetadata({
    locale: resolved,
    pathname: "/nails/guide",
    title: NAILS_GUIDE_TITLES[resolved],
    description: content.guideSection.desc.slice(0, 155),
  });
}

export default async function NailsGuidePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const resolved = resolveNailsLocale(locale);
  const homeCrumb =
    resolved === "ar" ? "الرئيسية" : resolved === "fr" ? "Accueil" : "Home";
  const guideCrumb =
    resolved === "ar"
      ? "دليل المستخدم"
      : resolved === "fr"
      ? "Guide"
      : "User Guide";
  const breadcrumb = buildBreadcrumbSchema([
    { name: homeCrumb, url: `${SITE_URL}/${resolved}` },
    { name: "Nails DZ Tech", url: `${SITE_URL}/${resolved}/nails` },
    { name: guideCrumb, url: `${SITE_URL}/${resolved}/nails/guide` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <Navbar />
      <main className="relative min-h-screen pt-24 sm:pt-28 pb-16 bg-[#FAF9F8] dark:bg-[#0B090C] z-10">
        <NailsGuidePdfViewer locale={resolved} />
      </main>
      <Footer />
    </>
  );
}
