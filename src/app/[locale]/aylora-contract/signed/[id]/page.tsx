import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AyloraSignedContractView from "@/components/sections/aylora/AyloraSignedContractView";
import { getSignedContract } from "@/lib/ayloraSignedStore";
import type { AyloraLocale } from "@/data/ayloraContract";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "AYLORA — Signed Contract",
  description: "Officially signed contract copy.",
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

export default async function AyloraSignedContractPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  const safeLocale = normalizeLocale(locale);
  const contract = await getSignedContract(id);

  if (!contract) {
    notFound();
  }

  return <AyloraSignedContractView contract={contract} locale={safeLocale} />;
}
