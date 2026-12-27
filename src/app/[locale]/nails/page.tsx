import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import NailsLandingView from "@/components/sections/nails/NailsLandingView";
import { NAILS_CONTENT, resolveNailsLocale } from "@/data/nailsApp";
import { buildLocalizedMetadata, SITE_URL } from "@/lib/seo";
import {
  buildBreadcrumbSchema,
  buildNailsAppSchema,
} from "@/lib/structuredData";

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
    pathname: "/nails",
    title: content.metaTitle,
    description: content.metaDesc.slice(0, 155),
  });
}

export default async function NailsAppPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const resolved = resolveNailsLocale(locale);
  const nailsSchema = buildNailsAppSchema(resolved);
  const homeCrumb =
    resolved === "ar" ? "الرئيسية" : resolved === "fr" ? "Accueil" : "Home";
  const breadcrumb = buildBreadcrumbSchema([
    { name: homeCrumb, url: `${SITE_URL}/${resolved}` },
    { name: "Nails DZ Tech", url: `${SITE_URL}/${resolved}/nails` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(nailsSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <Navbar />
      <NailsLandingView locale={resolved} />
      <Footer />
    </>
  );
}
