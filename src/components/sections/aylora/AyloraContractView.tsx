"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowDown,
  CalendarClock,
  Check,
  CheckCircle2,
  ChevronDown,
  Globe,
  Lock,
  MessageCircle,
  Printer,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";
import { Link } from "@/i18n/routing";
import ThemeToggle from "@/components/ui/ThemeToggle";
import {
  AYLORA_BASE_TOTAL_DA,
  AYLORA_COLLAB_DISCOUNT_DA,
  AYLORA_COLLAB_OFFER,
  AYLORA_DOMAIN_OPTIONS,
  AYLORA_MODULES,
  AYLORA_TERMS,
  AYLORA_TIMELINE_PHASES,
  AYLORA_UI_COPY,
  buildAyloraWhatsAppUrl,
  calculateAyloraQuote,
  formatDa,
  type AyloraLocale,
  type DomainOptionId,
  type PaymentPlanId,
} from "@/data/ayloraContract";

const LOCALE_LABELS: { code: AyloraLocale; label: string; short: string }[] = [
  { code: "ar", label: "العربية", short: "AR" },
  { code: "fr", label: "Français", short: "FR" },
  { code: "en", label: "English", short: "EN" },
];

interface AyloraContractViewProps {
  locale: AyloraLocale;
}

export default function AyloraContractView({ locale }: AyloraContractViewProps) {
  const router = useRouter();
  const isRtl = locale === "ar";
  const copy = AYLORA_UI_COPY;

  const [domainId, setDomainId] = useState<DomainOptionId>("dz-com");
  const [collabEnabled, setCollabEnabled] = useState<boolean>(false);
  const [paymentPlan, setPaymentPlan] = useState<PaymentPlanId>("standard");
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => new Set());
  const [locking, setLocking] = useState(false);

  const allFeatureIds = useMemo(
    () => AYLORA_MODULES.flatMap((mod) => mod.items.map((item) => item.id)),
    []
  );
  const allExpanded = expandedIds.size === allFeatureIds.length;

  const quote = useMemo(
    () =>
      calculateAyloraQuote({
        domainId,
        collabEnabled,
        paymentPlan,
      }),
    [domainId, collabEnabled, paymentPlan]
  );

  const whatsappUrl = useMemo(
    () => buildAyloraWhatsAppUrl(locale, quote, collabEnabled),
    [locale, quote, collabEnabled]
  );

  function toggleItem(id: string) {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleExpandAll() {
    setExpandedIds(allExpanded ? new Set() : new Set(allFeatureIds));
  }

  async function handleLock() {
    if (locking) return;
    setLocking(true);
    try {
      await fetch("/api/aylora-contract/auth", { method: "DELETE" });
    } finally {
      router.refresh();
    }
  }

  function handlePrint() {
    window.print();
  }

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className="min-h-screen bg-background hairline-grid text-foreground overflow-x-clip print:bg-white print:bg-none"
    >
      {/* Single-Row Compact Floating Private Header (never wraps down to 360px) */}
      <header className="sticky top-0 z-40 px-2.5 sm:px-6 pt-2.5 sm:pt-4 print:hidden">
        <div className="mx-auto max-w-6xl apple-glass-prominent rounded-2xl px-2.5 sm:px-5 py-2 flex flex-nowrap items-center justify-between gap-2">
          {/* Brand Lockup */}
          <div className="flex items-center gap-1.5 sm:gap-3 min-w-0 shrink">
            <img
              src="/logo.png"
              alt="Salon DZ Tech"
              className="h-8 w-8 sm:h-9 sm:w-9 shrink-0 rounded-[8px] sm:rounded-[9px] shadow-xs object-cover"
            />
            <span className="hidden md:inline text-sm font-semibold tracking-tight text-foreground whitespace-nowrap">
              Salon DZ Tech
            </span>
            <span className="text-muted-foreground/60 text-xs select-none shrink-0">
              ×
            </span>
            <img
              src="/images/aylora-logo.png"
              alt="AYLORA"
              className="h-6 sm:h-8 w-auto max-w-[68px] sm:max-w-[130px] object-contain shrink mix-blend-multiply dark:invert dark:mix-blend-screen"
            />
          </div>

          {/* Controls (40x40 touch targets on mobile) */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Compact AR/FR/EN pills on mobile, full names on sm+ */}
            <div
              role="tablist"
              aria-label="Language"
              className="inline-flex items-center h-10 rounded-xl border border-border bg-background/70 p-0.5 shrink-0"
            >
              {LOCALE_LABELS.map((item) => {
                const active = item.code === locale;
                return (
                  <Link
                    key={item.code}
                    href="/aylora-contract"
                    locale={item.code}
                    className={`h-full inline-flex items-center justify-center px-2 sm:px-3 rounded-[9px] text-[11px] sm:text-xs font-semibold sm:font-medium transition-colors whitespace-nowrap ${
                      active
                        ? "bg-[#25d366] text-white shadow-xs"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <span className="sm:hidden">{item.short}</span>
                    <span className="hidden sm:inline">{item.label}</span>
                  </Link>
                );
              })}
            </div>

            <ThemeToggle />

            <button
              type="button"
              onClick={handlePrint}
              className="hidden sm:inline-flex items-center gap-1.5 h-10 px-3.5 rounded-lg border border-border bg-background text-xs font-medium text-foreground hover:bg-accent transition-colors cursor-pointer whitespace-nowrap"
            >
              <Printer className="h-3.5 w-3.5" />
              {copy.header.pdf[locale]}
            </button>

            <button
              type="button"
              onClick={handleLock}
              disabled={locking}
              aria-label={copy.header.lock[locale]}
              className="inline-flex items-center justify-center gap-1.5 h-10 w-10 md:w-auto md:px-3 rounded-lg border border-border bg-background text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-accent transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Lock className="h-4 w-4 md:h-3.5 md:w-3.5" />
              <span className="hidden md:inline">{copy.header.lock[locale]}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-3.5 sm:px-6 pt-6 sm:pt-12 pb-28 lg:pb-12 space-y-8 sm:space-y-12 print:py-4 print:space-y-6">
        {/* Print-only Brand Header */}
        <div className="hidden print:flex items-center justify-between border-b border-neutral-200 pb-4">
          <div className="flex items-center gap-3">
            <span className="font-bold text-lg text-neutral-900">
              Salon DZ Tech
            </span>
            <span className="text-neutral-400">×</span>
            <img
              src="/images/aylora-logo.png"
              alt="AYLORA"
              className="h-8 w-auto object-contain"
            />
          </div>
          <span className="text-xs text-neutral-500">
            {copy.header.privateLabel[locale]}
          </span>
        </div>

        {/* 1. Hero Card */}
        <section className="aylora-surface rounded-[24px] sm:rounded-[28px] p-5 sm:p-10 text-center print:rounded-xl print:p-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#25d366]/10 border border-[#25d366]/20 text-[#128c7e] dark:text-[#25d366] text-[11px] font-medium mb-4">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
            {copy.hero.eyebrow[locale]}
          </span>

          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground mb-3">
            {copy.hero.title[locale]}
          </h1>
          <p className="max-w-3xl mx-auto text-sm sm:text-base text-muted-foreground leading-relaxed mb-7 sm:mb-8">
            {copy.hero.subtitle[locale]}
          </p>

          {/* 3 Balanced KPI Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse divide-border border-t border-border pt-5 sm:pt-6">
            <div className="py-3 sm:py-1 sm:px-4">
              <p className="text-xs text-muted-foreground mb-1.5">
                {copy.hero.kpiTotal[locale]}
              </p>
              <p
                dir="ltr"
                className="text-2xl sm:text-3xl font-bold font-mono tracking-tight text-foreground tabular-nums"
              >
                {formatDa(AYLORA_BASE_TOTAL_DA)}
              </p>
              <p className="text-[11px] text-muted-foreground mt-1">
                {copy.hero.kpiTotalSub[locale]}
              </p>
            </div>
            <div className="py-3 sm:py-1 sm:px-4">
              <p className="text-xs text-muted-foreground mb-1.5">
                {copy.hero.kpiDiscount[locale]}
              </p>
              <p
                dir="ltr"
                className="text-2xl sm:text-3xl font-bold font-mono tracking-tight text-[#16a34a] dark:text-[#25d366] tabular-nums"
              >
                -{formatDa(AYLORA_COLLAB_DISCOUNT_DA)}
              </p>
              <p className="text-[11px] text-muted-foreground mt-1">
                {copy.hero.kpiDiscountSub[locale]}
              </p>
            </div>
            <div className="py-3 sm:py-1 sm:px-4">
              <p className="text-xs text-muted-foreground mb-1.5">
                {copy.hero.kpiTimeline[locale]}
              </p>
              <p className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                {copy.hero.kpiDaysValue[locale]}
              </p>
              <p className="text-[11px] text-muted-foreground mt-1 font-mono">
                {copy.hero.kpiDaysBreak[locale]}
              </p>
            </div>
          </div>
        </section>

        {/* 2. Four Itemized Modules Ledger */}
        <section className="space-y-4 sm:space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 px-0.5">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                {copy.modules.sectionTitle[locale]}
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1 print:hidden">
                {copy.modules.sectionSubtitle[locale]}
              </p>
            </div>
            <button
              type="button"
              onClick={toggleExpandAll}
              className="self-start sm:self-auto inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl border border-border bg-card text-xs font-medium text-foreground hover:border-[#25d366]/50 hover:bg-accent/60 transition-colors cursor-pointer print:hidden"
            >
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  allExpanded ? "rotate-180 text-[#25d366]" : ""
                }`}
              />
              {allExpanded
                ? copy.modules.collapseAll[locale]
                : copy.modules.expandAll[locale]}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 print:grid-cols-2 print:gap-3">
            {AYLORA_MODULES.map((mod) => (
              <article
                key={mod.id}
                className="aylora-surface rounded-[22px] sm:rounded-[24px] p-4 sm:p-6 flex flex-col justify-between print:rounded-xl print:p-4"
              >
                <div>
                  {/* Module Header */}
                  <div className="flex items-start justify-between gap-2.5 sm:gap-3 pb-3.5 sm:pb-4 mb-2.5 sm:mb-3 border-b border-border/80">
                    <div className="min-w-0">
                      <h3 className="text-[15px] sm:text-[17px] font-bold tracking-tight text-foreground leading-snug">
                        <span
                          dir="ltr"
                          className="font-mono text-[#128c7e] dark:text-[#25d366] me-1.5 sm:me-2"
                        >
                          {mod.num}
                        </span>
                        <span className="text-muted-foreground/50 me-1.5 sm:me-2">
                          —
                        </span>
                        {mod.title[locale]}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                        {mod.subtitle[locale]}
                      </p>
                    </div>
                    <span
                      dir="ltr"
                      className="shrink-0 inline-flex items-center px-2.5 sm:px-3 py-1 rounded-full bg-[#25d366]/12 border border-[#25d366]/25 text-[#128c7e] dark:text-[#25d366] font-mono text-xs sm:text-sm font-bold tabular-nums whitespace-nowrap"
                    >
                      {formatDa(mod.totalDa)}
                    </span>
                  </div>

                  {/* Line Items: clean justify-between on mobile, dotted leaders on sm+ */}
                  <ul className="divide-y divide-border/40 sm:divide-y-0 sm:space-y-1">
                    {mod.items.map((item) => {
                      const isExpanded = expandedIds.has(item.id);
                      return (
                        <li key={item.id} className="sm:rounded-xl transition-colors">
                          <button
                            type="button"
                            onClick={() => toggleItem(item.id)}
                            aria-expanded={isExpanded}
                            className="w-full flex items-start sm:items-center justify-between gap-2.5 sm:gap-2 py-2.5 sm:py-2 px-1.5 sm:px-2 rounded-xl hover:bg-accent/60 transition-colors text-start cursor-pointer"
                          >
                            <span className="flex-1 sm:flex-initial min-w-0 text-[13px] font-medium text-foreground leading-snug">
                              {item.label[locale]}
                            </span>
                            <span
                              aria-hidden="true"
                              className="hidden sm:block flex-1 min-w-[16px] border-b border-dotted border-border/90 translate-y-[-2px]"
                            />
                            <span className="shrink-0 flex items-center gap-1.5 pt-0.5 sm:pt-0">
                              <span
                                dir="ltr"
                                className="font-mono text-xs sm:text-[13px] font-semibold text-foreground/90 tabular-nums whitespace-nowrap"
                              >
                                {formatDa(item.priceDa)}
                              </span>
                              <ChevronDown
                                className={`h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform duration-200 print:hidden ${
                                  isExpanded ? "rotate-180 text-[#25d366]" : ""
                                }`}
                              />
                            </span>
                          </button>
                          <p
                            className={`text-xs text-muted-foreground leading-relaxed px-2 pb-2.5 pt-0.5 ${
                              isExpanded ? "block" : "hidden print:block"
                            }`}
                          >
                            {item.detail[locale]}
                          </p>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          {/* Transparent Ledger Arithmetic Proof Strip */}
          <div className="aylora-surface rounded-2xl px-4 sm:px-5 py-3.5 flex flex-wrap items-center justify-between gap-2.5 text-xs sm:text-sm">
            <span className="font-semibold text-foreground">
              {copy.modules.ledgerProofLabel[locale]}
            </span>
            <div
              dir="ltr"
              className="flex flex-wrap items-center gap-x-1.5 sm:gap-x-2 gap-y-1 font-mono text-muted-foreground tabular-nums"
            >
              <span>46,000</span>
              <span>+</span>
              <span>21,000</span>
              <span>+</span>
              <span>42,000</span>
              <span>+</span>
              <span>16,000</span>
              <span>=</span>
              <span className="font-bold px-2.5 py-0.5 rounded-full bg-[#25d366]/12 border border-[#25d366]/25 text-[#128c7e] dark:text-[#25d366]">
                {formatDa(AYLORA_BASE_TOTAL_DA)}
              </span>
            </div>
          </div>
        </section>

        {/* 3. Proportional Execution Timeline (21 + 3 + 1 = 25 Days) */}
        <section className="aylora-surface rounded-[22px] sm:rounded-[24px] p-5 sm:p-8 print:rounded-xl print:p-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5 sm:mb-6">
            <div>
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
                <CalendarClock className="h-5 w-5 text-[#25d366] shrink-0" />
                {copy.timeline.sectionTitle[locale]}
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                {copy.timeline.sectionSubtitle[locale]}
              </p>
            </div>
            <span
              dir="ltr"
              className="self-start sm:self-auto px-3 py-1 rounded-full border border-border bg-background font-mono text-xs font-semibold text-foreground whitespace-nowrap"
            >
              21 + 3 + 1 = 25
            </span>
          </div>

          {/* Horizontal Proportional Bar */}
          <div className="flex w-full h-3.5 rounded-full overflow-hidden gap-1 bg-secondary/50 p-0.5 mb-5 sm:mb-6">
            {AYLORA_TIMELINE_PHASES.map((phase) => {
              const bgClass =
                phase.tone === "emerald"
                  ? "bg-[#25d366]"
                  : phase.tone === "charcoal"
                    ? "bg-[#1c1e21] dark:bg-neutral-300"
                    : "bg-[#c8bca8] dark:bg-[#a99a82]";
              return (
                <div
                  key={phase.id}
                  style={{ width: `${phase.percent}%` }}
                  className={`h-full rounded-full ${bgClass} transition-all`}
                  title={`${phase.label[locale]} (${phase.percent}%)`}
                />
              );
            })}
          </div>

          {/* Phase Breakdown Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4">
            {AYLORA_TIMELINE_PHASES.map((phase) => {
              const dotClass =
                phase.tone === "emerald"
                  ? "bg-[#25d366]"
                  : phase.tone === "charcoal"
                    ? "bg-[#1c1e21] dark:bg-neutral-300"
                    : "bg-[#c8bca8] dark:bg-[#a99a82]";
              return (
                <div
                  key={phase.id}
                  className="rounded-2xl border border-border bg-background/60 p-4"
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <span
                      className={`h-2.5 w-2.5 rounded-full shrink-0 ${dotClass}`}
                    />
                    <h3 className="text-sm font-bold text-foreground">
                      {phase.label[locale]}
                    </h3>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {phase.detail[locale]}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. Asymmetric Interactive Configurator + Sticky Obsidian Receipt */}
        <section className="space-y-4 sm:space-y-5">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground px-0.5">
            {copy.configurator.sectionTitle[locale]}
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
            {/* Left 7 Cols: Controls */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-5">
              {/* Annual Domain Picker */}
              <div className="aylora-surface rounded-[22px] sm:rounded-[24px] p-4 sm:p-6 print:rounded-xl print:p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <h3 className="text-sm sm:text-base font-bold text-foreground flex items-center gap-2">
                    <Globe className="h-4 w-4 text-[#25d366] shrink-0" />
                    <span>{copy.configurator.domainTitle[locale]}</span>
                  </h3>
                  <span className="text-[11px] font-medium text-[#128c7e] dark:text-[#25d366] bg-[#25d366]/10 border border-[#25d366]/20 rounded-full px-2.5 py-0.5">
                    {copy.configurator.hostingNote[locale]}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {AYLORA_DOMAIN_OPTIONS.map((opt) => {
                    const selected = domainId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setDomainId(opt.id)}
                        className={`w-full flex items-center justify-between gap-2.5 sm:gap-3 p-3 sm:p-3.5 rounded-xl border text-start transition-all cursor-pointer ${
                          selected
                            ? "border-[#25d366] bg-[#25d366]/8 ring-1 ring-[#25d366]/30"
                            : "border-border bg-background/60 hover:border-foreground/25"
                        }`}
                      >
                        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                          <span
                            className={`h-4 w-4 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                              selected
                                ? "border-[#25d366] bg-[#25d366]"
                                : "border-muted-foreground/40"
                            }`}
                          >
                            {selected && (
                              <span className="h-1.5 w-1.5 rounded-full bg-white" />
                            )}
                          </span>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                              <span
                                dir="ltr"
                                className="font-mono text-[13px] sm:text-sm font-semibold text-foreground break-all sm:break-normal"
                              >
                                {opt.label}
                              </span>
                              {opt.recommended && (
                                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#25d366]/15 text-[#128c7e] dark:text-[#25d366] whitespace-nowrap">
                                  {copy.configurator.recommended[locale]}
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-muted-foreground mt-0.5">
                              {opt.note[locale]}
                            </p>
                          </div>
                        </div>
                        <span
                          dir="ltr"
                          className="shrink-0 font-mono text-xs sm:text-sm font-bold text-foreground whitespace-nowrap"
                        >
                          ${opt.annualUsd} {copy.configurator.perYear[locale]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Single Collab + Stories Across All Media Discount */}
              <div className="aylora-surface rounded-[22px] sm:rounded-[24px] p-4 sm:p-6 print:rounded-xl print:p-4">
                <h3 className="text-sm sm:text-base font-bold text-foreground flex items-center gap-2 mb-1">
                  <Sparkles className="h-4 w-4 text-[#25d366] shrink-0" />
                  <span>{copy.configurator.collabTitle[locale]}</span>
                </h3>
                <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
                  {copy.configurator.collabNote[locale]}
                </p>

                <button
                  type="button"
                  onClick={() => setCollabEnabled((v) => !v)}
                  role="checkbox"
                  aria-checked={collabEnabled}
                  className={`w-full flex items-start justify-between gap-2.5 sm:gap-3 p-3.5 sm:p-4 rounded-xl border text-start transition-all cursor-pointer ${
                    collabEnabled
                      ? "border-[#25d366] bg-[#25d366]/8 ring-1 ring-[#25d366]/30"
                      : "border-border bg-background/60 hover:border-foreground/25"
                  }`}
                >
                  <div className="flex items-start gap-2.5 sm:gap-3 min-w-0">
                    <span
                      className={`mt-0.5 h-5 w-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                        collabEnabled
                          ? "bg-[#25d366] border-[#25d366] text-white"
                          : "border-muted-foreground/40 bg-background"
                      }`}
                    >
                      {collabEnabled && (
                        <Check className="h-3.5 w-3.5" strokeWidth={2.75} />
                      )}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-foreground leading-snug">
                        {AYLORA_COLLAB_OFFER.title[locale]}
                      </p>
                      <p className="text-[11px] font-mono text-[#128c7e] dark:text-[#25d366] mt-1 break-words">
                        {AYLORA_COLLAB_OFFER.channels[locale]}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                        {AYLORA_COLLAB_OFFER.description[locale]}
                      </p>
                    </div>
                  </div>
                  <span
                    dir="ltr"
                    className="shrink-0 font-mono text-xs sm:text-sm font-bold text-[#16a34a] dark:text-[#25d366] whitespace-nowrap pt-0.5"
                  >
                    -{formatDa(AYLORA_COLLAB_OFFER.discountDa)}
                  </span>
                </button>
              </div>

              {/* Payment Method Selector: Standard (15% + 85%) vs 3-Month Installments */}
              <div className="aylora-surface rounded-[22px] sm:rounded-[24px] p-4 sm:p-6 print:rounded-xl print:p-4 space-y-4">
                <h3 className="text-sm sm:text-base font-bold text-foreground flex items-center gap-2">
                  <Wallet className="h-4 w-4 text-[#25d366] shrink-0" />
                  <span>{copy.configurator.paymentTitle[locale]}</span>
                </h3>

                {/* 2-Option Segmented Toggle */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentPlan("standard")}
                    aria-pressed={paymentPlan === "standard"}
                    className={`p-3.5 rounded-xl border text-start transition-all cursor-pointer ${
                      paymentPlan === "standard"
                        ? "border-[#25d366] bg-[#25d366]/8 ring-1 ring-[#25d366]/30"
                        : "border-border bg-background/60 hover:border-foreground/25"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs sm:text-sm font-bold text-foreground">
                        {copy.configurator.planStandardTitle[locale]}
                      </span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#25d366]/15 text-[#128c7e] dark:text-[#25d366] whitespace-nowrap">
                        {copy.configurator.planStandardBadge[locale]}
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentPlan("installments_3m")}
                    aria-pressed={paymentPlan === "installments_3m"}
                    className={`p-3.5 rounded-xl border text-start transition-all cursor-pointer ${
                      paymentPlan === "installments_3m"
                        ? "border-[#25d366] bg-[#25d366]/8 ring-1 ring-[#25d366]/30"
                        : "border-border bg-background/60 hover:border-foreground/25"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs sm:text-sm font-bold text-foreground">
                        {copy.configurator.planInstallmentsTitle[locale]}
                      </span>
                      <span
                        dir="ltr"
                        className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-secondary text-foreground whitespace-nowrap"
                      >
                        {copy.configurator.planInstallmentsBadge[locale]}
                      </span>
                    </div>
                  </button>
                </div>

                {/* Live Schedule Breakdown */}
                {paymentPlan === "standard" ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="rounded-xl border border-[#25d366]/35 bg-[#25d366]/6 p-4">
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-xs font-bold text-foreground">
                          {copy.configurator.paymentStep1Title[locale]}
                        </span>
                        <span
                          dir="ltr"
                          className="font-mono text-sm font-bold text-[#128c7e] dark:text-[#25d366] tabular-nums whitespace-nowrap"
                        >
                          {formatDa(quote.firstPaymentDa)}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {copy.configurator.paymentStep1Desc[locale]}
                      </p>
                    </div>

                    <div className="rounded-xl border border-border bg-background/60 p-4">
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-xs font-bold text-foreground">
                          {copy.configurator.paymentStep2Title[locale]}
                        </span>
                        <span
                          dir="ltr"
                          className="font-mono text-sm font-bold text-foreground tabular-nums whitespace-nowrap"
                        >
                          {formatDa(quote.remainingPrincipalDa)}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {copy.configurator.paymentStep2Desc[locale]}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {copy.configurator.installmentExplain[locale]}
                    </p>

                    {/* Kickoff 15% */}
                    <div className="rounded-xl border border-[#25d366]/35 bg-[#25d366]/6 p-3.5 flex flex-wrap items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-foreground">
                          {copy.configurator.paymentStep1Title[locale]}
                        </p>
                        <p className="text-[11px] text-muted-foreground mt-0.5">
                          {copy.configurator.paymentStep1Desc[locale]}
                        </p>
                      </div>
                      <span
                        dir="ltr"
                        className="font-mono text-sm font-bold text-[#128c7e] dark:text-[#25d366] tabular-nums whitespace-nowrap"
                      >
                        {formatDa(quote.firstPaymentDa)}
                      </span>
                    </div>

                    {/* 3 Monthly Installments */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {quote.installmentRows.map((row) => (
                        <div
                          key={row.month}
                          className="rounded-xl border border-border bg-background/70 p-3.5 flex sm:flex-col items-center sm:items-start justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <span className="block text-[11px] font-semibold text-muted-foreground">
                              {copy.configurator.monthLabels[row.month][locale]}
                            </span>
                            <span
                              dir="ltr"
                              className="block sm:hidden text-[10px] font-mono text-muted-foreground tabular-nums mt-0.5"
                            >
                              {row.baseShareDa.toLocaleString("en-US")} +{" "}
                              {row.monthlyFeeDa.toLocaleString("en-US")} DA
                            </span>
                          </div>
                          <span
                            dir="ltr"
                            className="font-mono text-base font-bold text-foreground tabular-nums whitespace-nowrap"
                          >
                            {formatDa(row.totalDueDa)}
                          </span>
                          <span
                            dir="ltr"
                            className="hidden sm:block text-[10px] font-mono text-muted-foreground tabular-nums"
                          >
                            {row.baseShareDa.toLocaleString("en-US")} +{" "}
                            {row.monthlyFeeDa.toLocaleString("en-US")} DA
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right 5 Cols: Sticky Obsidian Receipt */}
            <aside
              id="aylora-summary"
              className="lg:col-span-5 lg:sticky lg:top-24 scroll-mt-20"
            >
              <div className="rounded-[24px] sm:rounded-[26px] bg-[#0d1511] text-white border border-white/10 shadow-2xl p-5 sm:p-7 space-y-5 print:bg-white print:text-neutral-900 print:border-neutral-300 print:shadow-none">
                <div className="pb-4 border-b border-white/10 print:border-neutral-200">
                  <h3 className="text-base sm:text-lg font-bold tracking-tight">
                    {copy.receipt.title[locale]}
                  </h3>
                </div>

                {/* Price Breakdown */}
                <div className="space-y-2.5 text-sm">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-white/75 print:text-neutral-600 min-w-0">
                      {copy.receipt.baseProject[locale]}
                    </span>
                    <span
                      dir="ltr"
                      className="font-mono font-semibold tabular-nums shrink-0 whitespace-nowrap"
                    >
                      {formatDa(quote.baseTotalDa)}
                    </span>
                  </div>

                  {collabEnabled && (
                    <div className="flex items-center justify-between gap-3 text-[#25d366]">
                      <span className="min-w-0">
                        {copy.receipt.discountCollab[locale]}
                      </span>
                      <span
                        dir="ltr"
                        className="font-mono font-semibold tabular-nums shrink-0 whitespace-nowrap"
                      >
                        -{formatDa(quote.collabDiscountDa)}
                      </span>
                    </div>
                  )}

                  {quote.installmentFeeTotalDa > 0 && (
                    <div className="flex items-center justify-between gap-3 text-amber-300 print:text-amber-700">
                      <span className="min-w-0">
                        {copy.receipt.installmentFee[locale]}
                      </span>
                      <span
                        dir="ltr"
                        className="font-mono font-semibold tabular-nums shrink-0 whitespace-nowrap"
                      >
                        +{formatDa(quote.installmentFeeTotalDa)}
                      </span>
                    </div>
                  )}
                </div>

                {/* Grand Total Payable */}
                <div className="py-4 border-y border-white/12 print:border-neutral-200 flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-white/90 print:text-neutral-800">
                    {copy.receipt.netTotal[locale]}
                  </span>
                  <span
                    dir="ltr"
                    className="font-mono text-2xl sm:text-[26px] font-bold text-[#25d366] tabular-nums shrink-0 whitespace-nowrap"
                  >
                    {formatDa(quote.grandTotalPayableDa)}
                  </span>
                </div>

                {/* Domain & Hosting Meta */}
                <div className="space-y-2 text-xs sm:text-[13px]">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-white/65 print:text-neutral-500 shrink-0">
                      {copy.receipt.selectedDomain[locale]}
                    </span>
                    <span
                      dir="ltr"
                      className="font-mono text-white/95 print:text-neutral-900 text-end break-all sm:break-normal"
                    >
                      {quote.domain.label} (${quote.domain.annualUsd}{" "}
                      {copy.configurator.perYear[locale]})
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-white/65 print:text-neutral-500">
                      {copy.receipt.hostingLabel[locale]}
                    </span>
                    <span
                      dir="ltr"
                      className="font-mono text-[#25d366] shrink-0 whitespace-nowrap"
                    >
                      0 DA
                    </span>
                  </div>
                </div>

                {/* Payment Schedule Summary Box */}
                <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-2.5 print:bg-neutral-50 print:border-neutral-200">
                  <div className="flex items-center justify-between gap-2 text-xs sm:text-[13px]">
                    <span className="text-white/80 print:text-neutral-700 min-w-0">
                      {copy.receipt.pay1Label[locale]}
                    </span>
                    <span
                      dir="ltr"
                      className="font-mono font-bold text-[#25d366] tabular-nums shrink-0 whitespace-nowrap"
                    >
                      {formatDa(quote.firstPaymentDa)}
                    </span>
                  </div>

                  {paymentPlan === "standard" ? (
                    <div className="flex items-center justify-between gap-2 text-xs sm:text-[13px] pt-2.5 border-t border-white/10 print:border-neutral-200">
                      <span className="text-white/80 print:text-neutral-700 min-w-0">
                        {copy.receipt.pay2Label[locale]}
                      </span>
                      <span
                        dir="ltr"
                        className="font-mono font-bold text-white print:text-neutral-900 tabular-nums shrink-0 whitespace-nowrap"
                      >
                        {formatDa(quote.remainingPrincipalDa)}
                      </span>
                    </div>
                  ) : (
                    quote.installmentRows.map((row) => (
                      <div
                        key={row.month}
                        className="flex items-center justify-between gap-2 text-xs sm:text-[13px] pt-2 border-t border-white/10 print:border-neutral-200"
                      >
                        <span className="text-white/80 print:text-neutral-700 min-w-0">
                          {copy.configurator.monthLabels[row.month][locale]}
                        </span>
                        <span
                          dir="ltr"
                          className="font-mono font-bold text-white print:text-neutral-900 tabular-nums shrink-0 whitespace-nowrap"
                        >
                          {formatDa(row.totalDueDa)}
                        </span>
                      </div>
                    ))
                  )}
                </div>

                {/* Action Buttons */}
                <div className="space-y-2.5 pt-1 print:hidden">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full h-12 rounded-xl apple-btn-primary font-semibold text-sm flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {copy.receipt.whatsappCta[locale]}
                  </a>

                  <button
                    type="button"
                    onClick={handlePrint}
                    className="w-full h-11 rounded-xl border border-white/20 bg-transparent hover:bg-white/8 text-white font-medium text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Printer className="h-4 w-4" />
                    {copy.receipt.printCta[locale]}
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* 5. Clear Terms & Guarantees */}
        <section className="aylora-surface rounded-[22px] sm:rounded-[24px] p-5 sm:p-7 print:rounded-xl print:p-5">
          <h2 className="text-base sm:text-lg font-bold tracking-tight text-foreground mb-4 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-[#25d366] shrink-0" />
            {copy.terms.sectionTitle[locale]}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4">
            {AYLORA_TERMS.map((term) => (
              <div
                key={term.id}
                className="rounded-2xl border border-border bg-background/60 p-4"
              >
                <h3 className="text-sm font-bold text-foreground mb-1">
                  {term.title[locale]}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {term.description[locale]}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Minimal Footer */}
        <footer className="pt-2 pb-4 text-center text-xs text-muted-foreground border-t border-border/60">
          {copy.footer.note[locale]}
        </footer>
      </main>

      {/* Sleek Sticky Mobile Bottom Summary Bar (lg:hidden) */}
      <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden print:hidden bg-white/95 dark:bg-[#0d1511]/95 backdrop-blur-xl border-t border-black/10 dark:border-white/12 shadow-[0_-8px_28px_-10px_rgba(0,0,0,0.14)] dark:shadow-[0_-10px_32px_-8px_rgba(0,0,0,0.65)] px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto max-w-lg flex items-center justify-between gap-2">
          {/* Live Total + Active Plan Pill */}
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 mb-0.5">
              <span
                dir={paymentPlan === "standard" ? "ltr" : undefined}
                className="inline-flex items-center px-1.5 py-0.5 rounded-md bg-secondary text-[10px] font-semibold text-foreground whitespace-nowrap"
              >
                {paymentPlan === "standard"
                  ? copy.mobileBar.planStandard[locale]
                  : copy.mobileBar.planInstallments[locale]}
              </span>
              {collabEnabled && (
                <span
                  dir="ltr"
                  className="inline-flex items-center px-1.5 py-0.5 rounded-md bg-[#25d366]/15 text-[10px] font-mono font-semibold text-[#128c7e] dark:text-[#25d366] whitespace-nowrap"
                >
                  {copy.mobileBar.collabBadge[locale]}
                </span>
              )}
            </div>
            <p
              dir="ltr"
              className="font-mono text-[17px] font-bold text-foreground tabular-nums leading-tight truncate"
            >
              {formatDa(quote.grandTotalPayableDa)}
            </p>
          </div>

          {/* Quick Jump-to-Summary + WhatsApp Confirm CTA */}
          <div className="flex items-center gap-1.5 shrink-0">
            <a
              href="#aylora-summary"
              className="h-10 px-2.5 sm:px-3 rounded-xl border border-border bg-background/90 text-xs font-semibold text-foreground inline-flex items-center gap-1 hover:bg-accent transition-colors whitespace-nowrap"
            >
              <span>{copy.mobileBar.summaryBtn[locale]}</span>
              <ArrowDown className="h-3.5 w-3.5 text-muted-foreground" />
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 px-3 sm:px-3.5 rounded-xl apple-btn-primary text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>{copy.mobileBar.confirmBtn[locale]}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
