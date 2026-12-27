import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ContactContent from "@/components/sections/ContactContent";
import { buildLocalizedMetadata, normalizeLocale, SITE_URL } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/structuredData";

const CONTACT_META = {
  ar: {
    title: "اتصل بنا لطلب رخصة Salon DZ Tech | واتساب 0660 99 67 54",
    description:
      "تواصل مع فريق Salon DZ Tech عبر واتساب (0660 99 67 54) أو فيسبوك أو إنستغرام لطلب كود التفعيل أو استشارة مجانية لمشروعك.",
    crumb: "اتصل بنا",
    homeCrumb: "الرئيسية",
  },
  fr: {
    title: "Contactez Salon DZ Tech en Algérie | WhatsApp 0660996754",
    description:
      "Contactez l'équipe Salon DZ Tech sur WhatsApp (0660 99 67 54), Facebook ou Instagram pour activer votre licence ou demander un devis.",
    crumb: "Contact",
    homeCrumb: "Accueil",
  },
  en: {
    title: "Contact Salon DZ Tech Algeria | WhatsApp +213660996754",
    description:
      "Message Salon DZ Tech on WhatsApp (+213 660 99 67 54), Facebook, or Instagram for instant activation codes or custom salon software quotes.",
    crumb: "Contact",
    homeCrumb: "Home",
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const meta = CONTACT_META[locale];
  return buildLocalizedMetadata({
    locale,
    pathname: "/contact",
    title: meta.title,
    description: meta.description,
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  setRequestLocale(locale);
  const meta = CONTACT_META[locale];
  const breadcrumb = buildBreadcrumbSchema([
    { name: meta.homeCrumb, url: `${SITE_URL}/${locale}` },
    { name: meta.crumb, url: `${SITE_URL}/${locale}/contact` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <Navbar />
      <main className="min-h-screen pt-24 pb-20">
        <ContactContent />
      </main>
      <Footer />
    </>
  );
}
