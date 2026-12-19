"use client";

import React from "react";
import {
  CheckCircle2,
  FileDown,
  Phone,
  ShieldCheck,
  User,
} from "lucide-react";
import ThemeToggle from "@/components/ui/ThemeToggle";
import {
  AYLORA_DESIGN_TIERS,
  AYLORA_DOMAIN_OPTIONS,
  AYLORA_MODULES,
  AYLORA_PROVIDER,
  AYLORA_TERMS,
  AYLORA_UI_COPY,
  formatDa,
  type AyloraLocale,
} from "@/data/ayloraContract";
import type { SignedAyloraContractRecord } from "@/lib/ayloraSignedStore";

interface AyloraSignedContractViewProps {
  contract: SignedAyloraContractRecord;
  locale: AyloraLocale;
}

const COPY = {
  verifiedBadge: {
    ar: "عقد موقّع ومحفوظ رسمياً",
    fr: "Contrat signé et archivé officiellement",
    en: "Officially Signed & Archived Contract",
  },
  contractId: {
    ar: "رقم العقد",
    fr: "Référence",
    en: "Contract ID",
  },
  signedAt: {
    ar: "تاريخ التوقيع",
    fr: "Signé le",
    en: "Signed on",
  },
  downloadPdf: {
    ar: "تحميل / طباعة العقد (PDF)",
    fr: "Télécharger / Imprimer le PDF",
    en: "Download / Print PDF",
  },
  summaryTitle: {
    ar: "الملخص المالي المعتمد",
    fr: "Récapitulatif Financier Validé",
    en: "Approved Financial Summary",
  },
  collabStatusLabel: {
    ar: "عرض Collab (IG + FB + TikTok + Stories)",
    fr: "Offre Collab (IG + FB + TikTok + Stories)",
    en: "Collab Offer (IG + FB + TikTok + Stories)",
  },
  collabYes: {
    ar: "مفعّل (Design Mid مجاناً)",
    fr: "Activé (Design Mid offert)",
    en: "Accepted (Design Mid FREE)",
  },
  collabNo: {
    ar: "غير مفعّل",
    fr: "Non inclus",
    en: "Not included",
  },
  modulesTitle: {
    ar: "تفاصيل الوحدات المشمولة",
    fr: "Détail des Modules Inclus",
    en: "Included Modules Breakdown",
  },
  agreedStatement: {
    ar: "أقرّ الطرف الثاني بموافقته الكاملة على كافة بنود العرض والشروط المذكورة أعلاه.",
    fr: "La partie 2 confirme son accord complet sur l'ensemble des clauses et conditions ci-dessus.",
    en: "Party 2 confirms full agreement to all proposal terms and conditions stated above.",
  },
};

export default function AyloraSignedContractView({
  contract,
  locale,
}: AyloraSignedContractViewProps) {
  const isRtl = locale === "ar";
  const ui = AYLORA_UI_COPY;

  const designTier =
    AYLORA_DESIGN_TIERS.find((t) => t.id === contract.designTierId) ??
    AYLORA_DESIGN_TIERS[0];
  const domain =
    AYLORA_DOMAIN_OPTIONS.find((d) => d.id === contract.domainId) ??
    AYLORA_DOMAIN_OPTIONS[0];

  const formattedDate = new Date(contract.createdAt).toLocaleString(
    locale === "ar" ? "ar-DZ" : locale === "fr" ? "fr-FR" : "en-GB",
    {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    }
  );

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className="min-h-screen bg-background hairline-grid text-foreground print:bg-white print:bg-none"
    >
      {/* Floating Header */}
      <header className="sticky top-0 z-40 px-3 sm:px-6 pt-3 sm:pt-4 print:hidden">
        <div className="mx-auto max-w-4xl apple-glass-prominent rounded-2xl px-3.5 sm:px-5 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <img
              src="/logo.png"
              alt="Salon DZ Tech"
              className="h-8 w-8 sm:h-9 sm:w-9 shrink-0 rounded-[8px] object-cover"
            />
            <span className="text-muted-foreground/60 text-xs select-none">×</span>
            <img
              src="/images/aylora-logo.png"
              alt="AYLORA"
              className="h-6 sm:h-7 w-auto max-w-[110px] object-contain mix-blend-multiply dark:invert dark:mix-blend-screen"
            />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => window.print()}
              className="h-10 px-3.5 sm:px-4 rounded-xl apple-btn-primary text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <FileDown className="h-4 w-4" />
              <span>{COPY.downloadPdf[locale]}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 sm:px-6 py-7 sm:py-10 space-y-6 print:py-2 print:space-y-4">
        {/* Print-only Brand Header */}
        <div className="hidden print:flex items-center justify-between border-b border-neutral-200 pb-3">
          <div className="flex items-center gap-3">
            <span className="font-bold text-lg text-neutral-900">Salon DZ Tech</span>
            <span className="text-neutral-400">×</span>
            <img
              src="/images/aylora-logo.png"
              alt="AYLORA"
              className="h-7 w-auto object-contain"
            />
          </div>
          <span className="text-xs font-mono text-neutral-500">
            ID: {contract.id.toUpperCase()}
          </span>
        </div>

        {/* Verified Banner */}
        <section className="aylora-surface rounded-[24px] p-5 sm:p-8 print:rounded-xl print:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#25d366]/15 border border-[#25d366]/30 text-[#128c7e] dark:text-[#25d366] text-xs font-semibold">
              <CheckCircle2 className="h-4 w-4" />
              {COPY.verifiedBadge[locale]}
            </span>
            <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground font-mono">
              <span>
                {COPY.contractId[locale]}:{" "}
                <strong className="text-foreground">{contract.id.toUpperCase()}</strong>
              </span>
              <span>
                {COPY.signedAt[locale]}: <strong dir="ltr">{formattedDate}</strong>
              </span>
            </div>
          </div>

          <h1 className="text-xl sm:text-3xl font-bold tracking-tight text-foreground mb-2">
            {ui.hero.title[locale]}
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {ui.hero.subtitle[locale]}
          </p>
        </section>

        {/* Financial Summary */}
        <section className="rounded-[24px] bg-[#0d1511] text-white border border-white/10 p-5 sm:p-7 space-y-4 print:bg-white print:text-neutral-900 print:border-neutral-300 print:rounded-xl print:p-5">
          <h2 className="text-base sm:text-lg font-bold">{COPY.summaryTitle[locale]}</h2>

          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between gap-3">
              <span className="text-white/65 print:text-neutral-500">
                {ui.receipt.realValueLabel[locale]}
              </span>
              <span dir="ltr" className="font-mono line-through text-white/65 print:text-neutral-500 tabular-nums">
                {formatDa(contract.realValueDa)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-3 text-[#25d366]">
              <span>{ui.receipt.launchDiscountLabel[locale]}</span>
              <span dir="ltr" className="font-mono font-semibold tabular-nums">
                -{formatDa(contract.launchDiscountDa)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-white/80 print:text-neutral-700">
                {ui.receipt.baseProject[locale]}
              </span>
              <span dir="ltr" className="font-mono font-semibold tabular-nums">
                {formatDa(contract.baseTotalDa)}
              </span>
            </div>
            {contract.designUpgradeDa > 0 && (
              <div className="flex items-center justify-between gap-3">
                <span className="text-white/80 print:text-neutral-700">
                  {ui.receipt.designUpgrade[locale]} ({designTier.title[locale]})
                </span>
                <span dir="ltr" className="font-mono font-semibold tabular-nums">
                  +{formatDa(contract.designUpgradeDa)}
                </span>
              </div>
            )}
            {contract.collabCreditDa > 0 && (
              <div className="flex items-center justify-between gap-3 text-[#25d366]">
                <span>{ui.receipt.collabBonus[locale]}</span>
                <span dir="ltr" className="font-mono font-semibold tabular-nums">
                  -{formatDa(contract.collabCreditDa)}
                </span>
              </div>
            )}
          </div>

          <div className="py-3.5 border-y border-white/15 print:border-neutral-200 flex items-center justify-between gap-3">
            <span className="text-sm font-semibold">{ui.receipt.netTotal[locale]}</span>
            <span dir="ltr" className="font-mono text-2xl font-bold text-[#25d366] tabular-nums">
              {formatDa(contract.netTotalDa)}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
            <div className="rounded-xl bg-white/[0.05] border border-white/10 p-3.5 print:bg-neutral-50 print:border-neutral-200 flex items-center justify-between gap-2">
              <span className="text-white/80 print:text-neutral-700">
                {ui.receipt.pay1Label[locale]}
              </span>
              <span dir="ltr" className="font-mono font-bold text-[#25d366] tabular-nums">
                {formatDa(contract.firstPaymentDa)}
              </span>
            </div>
            <div className="rounded-xl bg-white/[0.05] border border-white/10 p-3.5 print:bg-neutral-50 print:border-neutral-200 flex items-center justify-between gap-2">
              <span className="text-white/80 print:text-neutral-700">
                {ui.receipt.pay2Label[locale]}
              </span>
              <span dir="ltr" className="font-mono font-bold tabular-nums">
                {formatDa(contract.secondPaymentDa)}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-xs pt-1 text-white/75 print:text-neutral-600">
            <div>
              <span className="opacity-70">{ui.receipt.selectedDesign[locale]}: </span>
              <strong className="text-white print:text-neutral-900">
                {designTier.title[locale]}
              </strong>
            </div>
            <div>
              <span className="opacity-70">{COPY.collabStatusLabel[locale]}: </span>
              <strong className="text-white print:text-neutral-900">
                {contract.collabEnabled ? COPY.collabYes[locale] : COPY.collabNo[locale]}
              </strong>
            </div>
            <div>
              <span className="opacity-70">{ui.receipt.selectedDomain[locale]}: </span>
              <strong dir="ltr" className="font-mono text-white print:text-neutral-900">
                {domain.label} (${domain.annualUsd})
              </strong>
            </div>
            <div>
              <span className="opacity-70">{ui.receipt.renewalLabel[locale]}: </span>
              <strong dir="ltr" className="font-mono text-white print:text-neutral-900">
                {ui.receipt.renewalValue[locale]}
              </strong>
            </div>
          </div>
        </section>

        {/* Included Modules */}
        <section className="aylora-surface rounded-[24px] p-5 sm:p-7 print:rounded-xl print:p-5 print:break-inside-avoid">
          <h2 className="text-base sm:text-lg font-bold mb-4">{COPY.modulesTitle[locale]}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {AYLORA_MODULES.map((mod) => (
              <div
                key={mod.id}
                className="rounded-2xl border border-border bg-background/60 p-4 space-y-2"
              >
                <div className="flex items-start justify-between gap-2 pb-2 border-b border-border/70">
                  <h3 className="text-xs sm:text-sm font-bold text-foreground">
                    <span dir="ltr" className="font-mono text-[#128c7e] dark:text-[#25d366] me-1.5">
                      {mod.num}
                    </span>
                    {mod.title[locale]}
                  </h3>
                  <span dir="ltr" className="font-mono text-xs font-bold text-[#128c7e] dark:text-[#25d366] shrink-0">
                    {formatDa(mod.totalDa)}
                  </span>
                </div>
                <ul className="space-y-1 text-xs text-muted-foreground">
                  {mod.items.map((item) => (
                    <li key={item.id} className="flex items-start justify-between gap-2">
                      <span>{item.label[locale]}</span>
                      <span dir="ltr" className="font-mono shrink-0 text-foreground/85">
                        {formatDa(item.priceDa)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* All 6 Agreed Terms */}
        <section className="aylora-surface rounded-[24px] p-5 sm:p-7 print:rounded-xl print:p-5 print:break-inside-avoid">
          <h2 className="text-base sm:text-lg font-bold mb-4 flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#25d366]" />
            {ui.terms.sectionTitle[locale]}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {AYLORA_TERMS.map((term) => (
              <div
                key={term.id}
                className="rounded-xl border border-border bg-background/60 p-3.5"
              >
                <h3 className="text-xs sm:text-sm font-bold text-foreground mb-1">
                  {term.title[locale]}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {term.description[locale]}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-4 pt-3 border-t border-border/70 text-xs font-semibold text-[#128c7e] dark:text-[#25d366] flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {COPY.agreedStatement[locale]}
          </p>
        </section>

        {/* Both Signed Parties */}
        <section className="aylora-surface rounded-[24px] p-5 sm:p-7 print:rounded-xl print:p-5 print:break-inside-avoid">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Party 1: Salon DZ Tech (Aya Hidouk) */}
            <div className="rounded-2xl border border-[#25d366]/30 bg-[#25d366]/5 p-4 space-y-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#25d366]/15 text-[#128c7e] dark:text-[#25d366] text-[11px] font-semibold">
                <ShieldCheck className="h-3.5 w-3.5" />
                {ui.signature.party1Badge[locale]}
              </span>
              <div className="space-y-1.5 text-sm">
                <p className="font-bold text-foreground flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  {AYLORA_PROVIDER.company} — {AYLORA_PROVIDER.name[locale]}
                </p>
                <p className="text-xs font-mono text-muted-foreground flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5" />
                  <span dir="ltr">{AYLORA_PROVIDER.phone}</span>
                </p>
              </div>
              <div className="rounded-xl border border-dashed border-[#25d366]/45 bg-white dark:bg-[#0d1511] p-3 flex flex-col items-center justify-center h-[120px]">
                <svg
                  viewBox="0 0 240 60"
                  aria-label="Aya Hidouk signature"
                  className="h-12 w-auto text-[#128c7e] dark:text-[#25d366]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 44 C26 14, 34 14, 42 42 C32 34, 22 34, 15 36" />
                  <path d="M46 28 C48 40, 54 42, 60 28 C58 46, 52 54, 44 50" />
                  <path d="M68 40 C66 26, 80 26, 78 40 C84 39, 90 36, 94 34" />
                  <path d="M110 18 L108 44 M126 18 L124 44 M109 32 L125 31" />
                  <path d="M135 28 L134 42 M136 22 L136 22.5" />
                  <path d="M158 18 L156 42 C146 44, 142 30, 156 28" />
                  <path d="M166 35 C166 26, 178 26, 178 35 C178 42, 166 42, 166 35 Z" />
                  <path d="M186 28 C186 42, 198 42, 198 28" />
                  <path d="M206 18 L205 42 M218 26 L207 35 L220 42" />
                  <path d="M22 50 C85 46, 155 48, 222 45" strokeWidth="1.5" opacity="0.65" />
                </svg>
                <span className="text-[10px] font-medium text-[#128c7e] dark:text-[#25d366] mt-1">
                  {ui.signature.providerSignedNote[locale]}
                </span>
              </div>
            </div>

            {/* Party 2: Client (AYLORA) */}
            <div className="rounded-2xl border border-border bg-background/60 p-4 space-y-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary text-foreground text-[11px] font-semibold">
                <User className="h-3.5 w-3.5 text-[#25d366]" />
                {ui.signature.party2Badge[locale]}
              </span>
              <div className="space-y-1.5 text-sm">
                <p className="font-bold text-foreground flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  {contract.clientName}
                </p>
                <p className="text-xs font-mono text-muted-foreground flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5" />
                  <span dir="ltr">{contract.clientPhone}</span>
                </p>
              </div>
              <div className="rounded-xl border border-dashed border-border bg-white p-3 flex items-center justify-center h-[120px]">
                <img
                  src={contract.signatureDataUrl}
                  alt={`${contract.clientName} signature`}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </div>
          </div>
        </section>

        <footer className="pt-2 pb-6 text-center text-xs text-muted-foreground border-t border-border/60">
          {ui.footer.note[locale]}
        </footer>
      </main>
    </div>
  );
}
