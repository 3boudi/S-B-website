import type { Metadata } from "next";
import { cookies } from "next/headers";
import AyloraAccessGate from "@/components/sections/aylora/AyloraAccessGate";
import AyloraContractView from "@/components/sections/aylora/AyloraContractView";
import {
  AYLORA_COOKIE_NAME,
  verifySessionToken,
} from "@/lib/ayloraContractAuth";
import type { AyloraLocale } from "@/data/ayloraContract";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "AYLORA — Private Contract",
  description: "Confidential client proposal.",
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

  const cookieStore = await cookies();
  const sessionToken = cookieStore.get(AYLORA_COOKIE_NAME)?.value;
  const isUnlocked = await verifySessionToken(sessionToken);

  if (!isUnlocked) {
    return <AyloraAccessGate locale={safeLocale} />;
  }

  return <AyloraContractView locale={safeLocale} />;
}
