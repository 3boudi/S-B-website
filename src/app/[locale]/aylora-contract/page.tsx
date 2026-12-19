import type { Metadata } from "next";
import AyloraContractView from "@/components/sections/aylora/AyloraContractView";
import type { AyloraLocale } from "@/data/ayloraContract";

export const metadata: Metadata = {
  title: "AYLORA — Project Proposal",
  description: "Custom storefront & WhatsApp order proposal for AYLORA.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

function normalizeLocale(raw: string): AyloraLocale {
  if (raw === "fr" || raw === "en" || raw === "ar") return raw;
  return "ar";
}

export default async function AyloraContractPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safeLocale = normalizeLocale(locale);

  return <AyloraContractView locale={safeLocale} />;
}
