"use client";

import React, { useMemo, useState } from "react";
import {
  CalendarClock,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  ExternalLink,
  FileDown,
  Globe,
  Layers,
  Loader2,
  Lock,
  MessageCircle,
  PenTool,
  Phone,
  Printer,
  ShieldCheck,
  Sparkles,
  User,
  Wallet,
} from "lucide-react";
import { Link } from "@/i18n/routing";
import ThemeToggle from "@/components/ui/ThemeToggle";
import AyloraSignaturePad from "@/components/sections/aylora/AyloraSignaturePad";
import {
  AYLORA_BASE_TOTAL_DA,
  AYLORA_COLLAB_OFFER,
  AYLORA_DESIGN_TIERS,
  AYLORA_DOMAIN_OPTIONS,
  AYLORA_LAUNCH_DISCOUNT_DA,
  AYLORA_MODULES,
  AYLORA_PROVIDER,
  AYLORA_REAL_VALUE_DA,
  AYLORA_TERMS,
  AYLORA_TIMELINE_PHASES,
  AYLORA_UI_COPY,
  buildAyloraWhatsAppUrl,
  calculateAyloraQuote,
  formatDa,
  type AyloraLocale,
  type DesignTierId,
  type DomainOptionId,
} from "@/data/ayloraContract";

const LOCALE_LABELS: { code: AyloraLocale; short: string; label: string }[] = [
  { code: "ar", short: "AR", label: "العربية" },
  { code: "fr", short: "FR", label: "Français" },
  { code: "en", short: "EN", label: "English" },
];

interface AyloraContractViewProps {
  locale: AyloraLocale;
}

export default function AyloraContractView({ locale }: AyloraContractViewProps) {
  const isRtl = locale === "ar";
  const copy = AYLORA_UI_COPY;

  const [domainId, setDomainId] = useState<DomainOptionId>("free");
  const [designTierId, setDesignTierId] = useState<DesignTierId>("simple");
  const [collabEnabled, setCollabEnabled] = useState<boolean>(false);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => new Set());
  const [clientName, setClientName] = useState<string>("");
  const [clientPhone, setClientPhone] = useState<string>("");
  const [signatureDataUrl, setSignatureDataUrl] = useState<string | null>(null);
  const [termsAccepted, setTermsAccepted] = useState<boolean>(false);
  const [signatureAttempted, setSignatureAttempted] = useState<boolean>(false);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [savedSignedUrl, setSavedSignedUrl] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  const hasValidName = clientName.trim().length >= 3;
  const phoneDigits = clientPhone.replace(/\D/g, "");
  const hasValidPhone = phoneDigits.length >= 9;
  const hasSignature = Boolean(signatureDataUrl);
  const isContractSigned =
    hasValidName && hasValidPhone && hasSignature && termsAccepted;

  const contractDate = useMemo(() => {
    const loc = locale === "ar" ? "ar-DZ" : locale === "fr" ? "fr-FR" : "en-GB";
    return new Date().toLocaleDateString(loc, {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
  }, [locale]);

  const allFeatureIds = useMemo(
    () => AYLORA_MODULES.flatMap((mod) => mod.items.map((item) => item.id)),
    []
  );
  const allExpanded = expandedIds.size === allFeatureIds.length;

  const quote = useMemo(
    () =>
      calculateAyloraQuote({
        domainId,
        designTierId,
        collabEnabled,
      }),
    [domainId, designTierId, collabEnabled]
  );

  const whatsappUrl = useMemo(
    () =>
      buildAyloraWhatsAppUrl(locale, quote, collabEnabled, {
        name: clientName,
        phone: clientPhone,
        signedUrl: savedSignedUrl ?? undefined,
      }),
    [locale, quote, collabEnabled, clientName, clientPhone, savedSignedUrl]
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

  function handleToggleCollab() {
    setCollabEnabled((prev) => {
      const next = !prev;
      if (next && designTierId === "simple") {
        setDesignTierId("mid");
      } else if (!next && designTierId === "mid") {
        setDesignTierId("simple");
      }
      return next;
    });
  }

  function scrollToSignatureWithWarning() {
    setSignatureAttempted(true);
    document
      .getElementById("aylora-signature")
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function handlePrint() {
    if (!isContractSigned) {
      scrollToSignatureWithWarning();
      return;
    }
    window.print();
  }

  async function handleConfirmAndSend() {
    if (!isContractSigned) {
      scrollToSignatureWithWarning();
      return;
    }
    if (isSaving) return;

    setSaveError(null);
    setIsSaving(true);

    try {
      const res = await fetch("/api/aylora-contract/signed", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locale,
          domainId,
          designTierId,
          collabEnabled,
          clientName: clientName.trim(),
          clientPhone: clientPhone.trim(),
          signatureDataUrl,
          termsAccepted: true,
        }),
      });

      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        url?: string;
      } | null;

      if (!res.ok || !data?.ok || !data.url) {
        setSaveError(copy.signature.saveError[locale]);
        setIsSaving(false);
        return;
      }

      setSavedSignedUrl(data.url);
      const waWithLink = buildAyloraWhatsAppUrl(locale, quote, collabEnabled, {
        name: clientName.trim(),
        phone: clientPhone.trim(),
        signedUrl: data.url,
      });
      window.open(waWithLink, "_blank", "noopener,noreferrer");
    } catch {
      setSaveError(copy.signature.saveError[locale]);
    } finally {
      setIsSaving(false);
    }
  }

  async function handleCopySignedLink() {
    if (!savedSignedUrl) return;
    try {
      await navigator.clipboard.writeText(savedSignedUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className="min-h-screen bg-background hairline-grid text-foreground print:bg-white print:bg-none"
    >
      {/* Floating Header — Single-row on mobile */}
      <header className="sticky top-0 z-40 px-2.5 sm:px-6 pt-2.5 sm:pt-4 print:hidden">
        <div className="mx-auto max-w-6xl apple-glass-prominent rounded-2xl px-3 sm:px-5 py-2 sm:py-2.5 flex items-center justify-between gap-2">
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
            <span className="text-muted-foreground/60 text-xs select-none">×</span>
            <img
              src="/images/aylora-logo.png"
              alt="AYLORA"
              className="h-6 sm:h-8 w-auto max-w-[82px] sm:max-w-[125px] object-contain mix-blend-multiply dark:invert dark:mix-blend-screen"
            />
          </div>

          {/* Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div
              role="tablist"
              aria-label="Language"
              className="inline-flex items-center rounded-xl border border-border bg-background/70 p-0.5"
            >
              {LOCALE_LABELS.map((item) => {
                const active = item.code === locale;
                return (
                  <Link
                    key={item.code}
                    href="/aylora-contract"
                    locale={item.code}
                    className={`px-2 sm:px-3 py-1.5 rounded-[10px] text-[11px] sm:text-xs font-medium transition-colors whitespace-nowrap ${
                      active
                        ? "bg-[#25d366] text-white shadow-sm"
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
              aria-label={copy.header.pdf[locale]}
              className="hidden sm:inline-flex items-center gap-1.5 h-10 px-3.5 rounded-lg border border-border bg-background text-xs font-medium text-foreground hover:bg-accent transition-colors cursor-pointer whitespace-nowrap"
            >
              {isContractSigned ? (
                <Printer className="h-3.5 w-3.5 text-[#16a34a] dark:text-[#25d366]" />
              ) : (
                <Lock className="h-3.5 w-3.5 text-muted-foreground" />
              )}
              {copy.header.pdf[locale]}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-3.5 sm:px-6 pt-6 sm:pt-10 pb-28 lg:pb-12 space-y-8 sm:space-y-12 print:py-4 print:space-y-6">
        {/* Print-only Brand Header */}
        <div className="hidden print:flex items-center justify-between border-b border-neutral-200 pb-4">
          <div className="flex items-center gap-3">
            <span className="font-bold text-lg text-neutral-900">Salon DZ Tech</span>
            <span className="text-neutral-400">×</span>
            <img
              src="/images/aylora-logo.png"
              alt="AYLORA"
              className="h-8 w-auto object-contain"
            />
          </div>
          <span className="text-xs text-neutral-500">{copy.header.privateLabel[locale]}</span>
        </div>

        {/* 1. Hero Card */}
        <section className="aylora-surface rounded-[24px] sm:rounded-[28px] p-5 sm:p-10 text-center print:rounded-xl print:p-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#25d366]/10 border border-[#25d366]/20 text-[#128c7e] dark:text-[#25d366] text-[11px] font-medium mb-4">
            <ShieldCheck className="h-3.5 w-3.5" />
            {copy.hero.eyebrow[locale]}
          </span>

          <h1 className="text-xl sm:text-4xl font-bold tracking-tight text-foreground mb-3">
            {copy.hero.title[locale]}
          </h1>
          <p className="max-w-3xl mx-auto text-sm sm:text-base text-muted-foreground leading-relaxed mb-7 sm:mb-8">
            {copy.hero.subtitle[locale]}
          </p>

          {/* 3 Balanced KPI Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse divide-border border-t border-border pt-5 sm:pt-6">
            <div className="py-3 sm:py-1 sm:px-4">
              <p className="text-xs text-muted-foreground mb-1">
                {copy.hero.kpiTotal[locale]}
              </p>
              <div className="flex items-baseline justify-center gap-2 flex-wrap">
                <span
                  dir="ltr"
                  className="text-sm sm:text-base font-mono text-muted-foreground line-through tabular-nums"
                >
                  {formatDa(AYLORA_REAL_VALUE_DA)}
                </span>
                <p
                  dir="ltr"
                  className="text-2xl sm:text-3xl font-bold font-mono tracking-tight text-foreground tabular-nums"
                >
                  {formatDa(AYLORA_BASE_TOTAL_DA)}
                </p>
              </div>
              <p
                dir={isRtl ? "rtl" : "ltr"}
                className="inline-flex items-center mt-1.5 px-2 py-0.5 rounded-full bg-[#25d366]/12 border border-[#25d366]/25 text-[10px] sm:text-[11px] font-semibold text-[#128c7e] dark:text-[#25d366]"
              >
                {copy.hero.kpiDiscountBadge[locale]}
              </p>
            </div>
            <div className="py-3 sm:py-1 sm:px-4">
              <p className="text-xs text-muted-foreground mb-1.5">
                {copy.hero.kpiCollab[locale]}
              </p>
              <p className="text-xl sm:text-2xl font-bold tracking-tight text-[#16a34a] dark:text-[#25d366]">
                {copy.hero.kpiCollabValue[locale]}
              </p>
              <p className="text-[11px] text-muted-foreground mt-1">
                {copy.hero.kpiCollabSub[locale]}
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

        {/* 2. Base Package Itemized Scope (20,000 DA) */}
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 px-1">
            <div>
              <h2 className="text-lg sm:text-2xl font-bold tracking-tight text-foreground">
                {copy.modules.sectionTitle[locale]}
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1 print:hidden">
                {copy.modules.sectionSubtitle[locale]}
              </p>
            </div>
            <button
              type="button"
              onClick={toggleExpandAll}
              className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-border bg-card text-xs font-medium text-foreground hover:border-[#25d366]/50 hover:bg-accent/60 transition-colors cursor-pointer print:hidden"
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
                  <div className="flex items-start justify-between gap-3 pb-3.5 mb-2.5 border-b border-border/80">
                    <div className="min-w-0">
                      <h3 className="text-base sm:text-[17px] font-bold tracking-tight text-foreground">
                        <span
                          dir="ltr"
                          className="font-mono text-[#128c7e] dark:text-[#25d366] me-2"
                        >
                          {mod.num}
                        </span>
                        <span className="text-muted-foreground/50 me-2">—</span>
                        {mod.title[locale]}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                        {mod.subtitle[locale]}
                      </p>
                    </div>
                    <div className="shrink-0 flex flex-col items-end gap-1">
                      <span
                        dir="ltr"
                        className="text-[11px] font-mono text-muted-foreground line-through tabular-nums"
                      >
                        {formatDa(mod.realTotalDa)}
                      </span>
                      <span
                        dir="ltr"
                        className="inline-flex items-center px-3 py-1 rounded-full bg-[#25d366]/12 border border-[#25d366]/25 text-[#128c7e] dark:text-[#25d366] font-mono text-xs sm:text-sm font-bold tabular-nums"
                      >
                        {formatDa(mod.totalDa)}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-1">
                    {mod.items.map((item) => {
                      const isExpanded = expandedIds.has(item.id);
                      return (
                        <li key={item.id} className="rounded-xl transition-colors">
                          <button
                            type="button"
                            onClick={() => toggleItem(item.id)}
                            aria-expanded={isExpanded}
                            className="w-full flex items-start sm:items-center justify-between gap-2.5 py-2 px-2 rounded-xl hover:bg-accent/60 transition-colors text-start cursor-pointer"
                          >
                            <span className="text-[13px] font-medium text-foreground leading-snug">
                              {item.label[locale]}
                            </span>
                            <span
                              aria-hidden="true"
                              className="hidden sm:block flex-1 min-w-[14px] border-b border-dotted border-border/90 translate-y-[-2px]"
                            />
                            <span className="shrink-0 flex items-center gap-1.5 pt-0.5 sm:pt-0">
                              <span
                                dir="ltr"
                                className="font-mono text-[11px] text-muted-foreground/80 line-through tabular-nums"
                              >
                                {formatDa(item.realPriceDa)}
                              </span>
                              <span
                                dir="ltr"
                                className="font-mono text-xs sm:text-[13px] font-semibold text-foreground/95 tabular-nums"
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
                            className={`text-xs text-muted-foreground leading-relaxed px-2.5 pb-2.5 pt-0.5 ${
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

          {/* Ledger Arithmetic Proof Strip */}
          <div className="aylora-surface rounded-2xl px-4 sm:px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
            <span className="font-semibold text-foreground">
              {copy.modules.ledgerProofLabel[locale]}
            </span>
            <div
              dir="ltr"
              className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-muted-foreground tabular-nums"
            >
              <span className="line-through">{formatDa(AYLORA_REAL_VALUE_DA)}</span>
              <span>−</span>
              <span className="text-[#16a34a] dark:text-[#25d366] font-semibold">
                {formatDa(AYLORA_LAUNCH_DISCOUNT_DA)}
              </span>
              <span>=</span>
              <span className="font-bold px-2.5 py-0.5 rounded-full bg-[#25d366]/12 border border-[#25d366]/25 text-[#128c7e] dark:text-[#25d366]">
                {formatDa(AYLORA_BASE_TOTAL_DA)}
              </span>
            </div>
          </div>
        </section>

        {/* 3. Proportional Execution Timeline (5 + 1 + 1 = 7 Days) */}
        <section className="aylora-surface rounded-[22px] sm:rounded-[24px] p-5 sm:p-8 print:rounded-xl print:p-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
            <div>
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
                <CalendarClock className="h-5 w-5 text-[#25d366]" />
                {copy.timeline.sectionTitle[locale]}
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                {copy.timeline.sectionSubtitle[locale]}
              </p>
            </div>
            <span
              dir="ltr"
              className="self-start sm:self-auto px-3 py-1 rounded-full border border-border bg-background font-mono text-xs font-semibold text-foreground"
            >
              5 + 1 + 1 = 7
            </span>
          </div>

          <div className="flex w-full h-3.5 rounded-full overflow-hidden gap-1 bg-secondary/50 p-0.5 mb-6">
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
                    <span className={`h-2.5 w-2.5 rounded-full shrink-0 ${dotClass}`} />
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

        {/* 4. Asymmetric Configurator (Design Tiers + Collab + Domain) + Sticky Obsidian Receipt */}
        <section id="aylora-summary" className="space-y-5">
          <h2 className="text-lg sm:text-2xl font-bold tracking-tight text-foreground px-1">
            {copy.configurator.sectionTitle[locale]}
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left 7 Cols */}
            <div className="lg:col-span-7 space-y-5">
              {/* Design Tier Selector */}
              <div className="aylora-surface rounded-[22px] sm:rounded-[24px] p-4 sm:p-6 print:rounded-xl print:p-4">
                <h3 className="text-sm sm:text-base font-bold text-foreground flex items-center gap-2 mb-1">
                  <Layers className="h-4 w-4 text-[#25d366]" />
                  {copy.configurator.designTitle[locale]}
                </h3>
                <p className="text-xs text-muted-foreground mb-4">
                  {copy.configurator.designSubtitle[locale]}
                </p>

                <div className="space-y-3">
                  {AYLORA_DESIGN_TIERS.map((tier) => {
                    const selected = designTierId === tier.id;
                    const effectivePrice =
                      tier.id === "mid" && collabEnabled
                        ? 0
                        : tier.id === "professional" && collabEnabled
                          ? tier.priceDa - AYLORA_COLLAB_OFFER.creditDa
                          : tier.priceDa;

                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setDesignTierId(tier.id)}
                        aria-pressed={selected}
                        className={`w-full p-4 rounded-xl border text-start transition-all cursor-pointer ${
                          selected
                            ? "border-[#25d366] bg-[#25d366]/8 ring-1 ring-[#25d366]/30"
                            : "border-border bg-background/60 hover:border-foreground/25"
                        }`}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                          <div className="flex items-center gap-2.5 min-w-0">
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
                            <span className="text-sm font-bold text-foreground">
                              {tier.title[locale]}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 ms-6 sm:ms-0">
                            {tier.id === "mid" && collabEnabled ? (
                              <span className="inline-flex items-center gap-1.5">
                                <span
                                  dir="ltr"
                                  className="text-xs font-mono line-through text-muted-foreground"
                                >
                                  +{formatDa(tier.priceDa)}
                                </span>
                                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#25d366]/15 text-[#128c7e] dark:text-[#25d366]">
                                  {copy.configurator.freeWithCollabLabel[locale]}
                                </span>
                              </span>
                            ) : (
                              <span
                                dir="ltr"
                                className="font-mono text-xs sm:text-sm font-bold text-foreground"
                              >
                                {effectivePrice === 0
                                  ? copy.configurator.includedLabel[locale]
                                  : `+${formatDa(effectivePrice)}`}
                              </span>
                            )}
                          </div>
                        </div>

                        <ul className="space-y-1 ps-6">
                          {tier.features.map((feat, idx) => (
                            <li
                              key={idx}
                              className="text-xs text-muted-foreground flex items-start gap-2 leading-relaxed"
                            >
                              <span className="mt-1.5 h-1 w-1 rounded-full bg-[#25d366] shrink-0" />
                              <span>{feat[locale]}</span>
                            </li>
                          ))}
                        </ul>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Collab Offer Card */}
              <div className="aylora-surface rounded-[22px] sm:rounded-[24px] p-4 sm:p-6 print:rounded-xl print:p-4">
                <h3 className="text-sm sm:text-base font-bold text-foreground flex items-center gap-2 mb-1">
                  <Sparkles className="h-4 w-4 text-[#25d366]" />
                  {copy.configurator.collabTitle[locale]}
                </h3>
                <p className="text-xs text-muted-foreground mb-4">
                  {copy.configurator.collabNote[locale]}
                </p>

                <button
                  type="button"
                  onClick={handleToggleCollab}
                  role="checkbox"
                  aria-checked={collabEnabled}
                  className={`w-full flex items-start justify-between gap-3 p-4 rounded-xl border text-start transition-all cursor-pointer ${
                    collabEnabled
                      ? "border-[#25d366] bg-[#25d366]/8 ring-1 ring-[#25d366]/30"
                      : "border-border bg-background/60 hover:border-foreground/25"
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <span
                      className={`mt-0.5 h-5 w-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                        collabEnabled
                          ? "bg-[#25d366] border-[#25d366] text-white"
                          : "border-muted-foreground/40 bg-background"
                      }`}
                    >
                      {collabEnabled && <Check className="h-3.5 w-3.5" strokeWidth={2.75} />}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-foreground">
                        {AYLORA_COLLAB_OFFER.title[locale]}
                      </p>
                      <p className="text-[11px] font-mono text-[#128c7e] dark:text-[#25d366] mt-0.5">
                        {AYLORA_COLLAB_OFFER.channels[locale]}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                        {AYLORA_COLLAB_OFFER.description[locale]}
                      </p>
                    </div>
                  </div>
                  <span
                    dir="ltr"
                    className="shrink-0 font-mono text-xs sm:text-sm font-bold text-[#16a34a] dark:text-[#25d366] whitespace-nowrap"
                  >
                    -{formatDa(AYLORA_COLLAB_OFFER.creditDa)}
                  </span>
                </button>
              </div>

              {/* Domain Picker */}
              <div className="aylora-surface rounded-[22px] sm:rounded-[24px] p-4 sm:p-6 print:rounded-xl print:p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <h3 className="text-sm sm:text-base font-bold text-foreground flex items-center gap-2">
                    <Globe className="h-4 w-4 text-[#25d366]" />
                    {copy.configurator.domainTitle[locale]}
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
                        className={`w-full flex items-center justify-between gap-3 p-3.5 rounded-xl border text-start transition-all cursor-pointer ${
                          selected
                            ? "border-[#25d366] bg-[#25d366]/8 ring-1 ring-[#25d366]/30"
                            : "border-border bg-background/60 hover:border-foreground/25"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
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
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                dir="ltr"
                                className="font-mono text-sm font-semibold text-foreground"
                              >
                                {opt.label}
                              </span>
                              {opt.recommended && (
                                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#25d366]/15 text-[#128c7e] dark:text-[#25d366]">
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

              {/* Payment Schedule (30% + 70%) */}
              <div className="aylora-surface rounded-[22px] sm:rounded-[24px] p-4 sm:p-6 print:rounded-xl print:p-4">
                <h3 className="text-sm sm:text-base font-bold text-foreground flex items-center gap-2 mb-4">
                  <Wallet className="h-4 w-4 text-[#25d366]" />
                  {copy.configurator.paymentTitle[locale]}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-xl border border-[#25d366]/35 bg-[#25d366]/6 p-4">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-xs font-bold text-foreground">
                        {copy.configurator.paymentStep1Title[locale]}
                      </span>
                      <span
                        dir="ltr"
                        className="font-mono text-sm font-bold text-[#128c7e] dark:text-[#25d366] tabular-nums"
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
                        className="font-mono text-sm font-bold text-foreground tabular-nums"
                      >
                        {formatDa(quote.secondPaymentDa)}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {copy.configurator.paymentStep2Desc[locale]}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Sticky Obsidian Receipt */}
            <aside className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="rounded-[24px] sm:rounded-[26px] bg-[#0d1511] text-white border border-white/10 shadow-2xl p-5 sm:p-7 space-y-5 print:bg-white print:text-neutral-900 print:border-neutral-300 print:shadow-none">
                <div className="pb-4 border-b border-white/10 print:border-neutral-200">
                  <h3 className="text-base sm:text-lg font-bold tracking-tight">
                    {copy.receipt.title[locale]}
                  </h3>
                </div>

                {/* Price Breakdown */}
                <div className="space-y-2.5 text-sm">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-white/60 print:text-neutral-500">
                      {copy.receipt.realValueLabel[locale]}
                    </span>
                    <span
                      dir="ltr"
                      className="font-mono text-white/60 print:text-neutral-500 line-through tabular-nums"
                    >
                      {formatDa(quote.realValueDa)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 text-[#25d366]">
                    <span>{copy.receipt.launchDiscountLabel[locale]}</span>
                    <span dir="ltr" className="font-mono font-semibold tabular-nums">
                      -{formatDa(quote.launchDiscountDa)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-1.5 border-t border-white/10 print:border-neutral-200">
                    <span className="text-white/80 print:text-neutral-700">
                      {copy.receipt.baseProject[locale]}
                    </span>
                    <span dir="ltr" className="font-mono font-semibold tabular-nums">
                      {formatDa(quote.baseTotalDa)}
                    </span>
                  </div>

                  {quote.designUpgradeDa > 0 && (
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-white/75 print:text-neutral-600">
                        {copy.receipt.designUpgrade[locale]}
                      </span>
                      <span dir="ltr" className="font-mono font-semibold tabular-nums">
                        +{formatDa(quote.designUpgradeDa)}
                      </span>
                    </div>
                  )}

                  {quote.collabCreditDa > 0 && (
                    <div className="flex items-center justify-between gap-3 text-[#25d366]">
                      <span>{copy.receipt.collabBonus[locale]}</span>
                      <span dir="ltr" className="font-mono font-semibold tabular-nums">
                        -{formatDa(quote.collabCreditDa)}
                      </span>
                    </div>
                  )}
                </div>

                {/* Net Total */}
                <div className="py-4 border-y border-white/12 print:border-neutral-200 flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-white/90 print:text-neutral-800">
                    {copy.receipt.netTotal[locale]}
                  </span>
                  <span
                    dir="ltr"
                    className="font-mono text-2xl sm:text-[26px] font-bold text-[#25d366] tabular-nums"
                  >
                    {formatDa(quote.netTotalDa)}
                  </span>
                </div>

                {/* Design & Domain Meta */}
                <div className="space-y-2 text-xs sm:text-[13px]">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-white/65 print:text-neutral-500">
                      {copy.receipt.selectedDesign[locale]}
                    </span>
                    <span className="font-medium text-white/95 print:text-neutral-900 text-end">
                      {quote.designTier.title[locale]}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-white/65 print:text-neutral-500">
                      {copy.receipt.selectedDomain[locale]}
                    </span>
                    <span dir="ltr" className="font-mono text-white/95 print:text-neutral-900">
                      {quote.domain.label} (${quote.domain.annualUsd} {copy.configurator.perYear[locale]})
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-white/65 print:text-neutral-500">
                      {copy.receipt.hostingLabel[locale]}
                    </span>
                    <span dir="ltr" className="font-mono text-[#25d366]">
                      0 DA
                    </span>
                  </div>
                </div>

                {/* 30% + 70% Payment Split Box */}
                <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-2.5 print:bg-neutral-50 print:border-neutral-200">
                  <div className="flex items-center justify-between gap-2 text-xs sm:text-[13px]">
                    <span className="text-white/80 print:text-neutral-700">
                      {copy.receipt.pay1Label[locale]}
                    </span>
                    <span dir="ltr" className="font-mono font-bold text-[#25d366] tabular-nums">
                      {formatDa(quote.firstPaymentDa)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs sm:text-[13px] pt-2.5 border-t border-white/10 print:border-neutral-200">
                    <span className="text-white/80 print:text-neutral-700">
                      {copy.receipt.pay2Label[locale]}
                    </span>
                    <span dir="ltr" className="font-mono font-bold text-white print:text-neutral-900 tabular-nums">
                      {formatDa(quote.secondPaymentDa)}
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2.5 pt-1 print:hidden">
                  <button
                    type="button"
                    onClick={handleConfirmAndSend}
                    disabled={isSaving}
                    className={`w-full h-12 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-65 ${
                      isContractSigned
                        ? "apple-btn-primary"
                        : "bg-white/10 hover:bg-white/15 border border-white/20 text-white/85"
                    }`}
                  >
                    {isSaving ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : isContractSigned ? (
                      <MessageCircle className="h-4 w-4" />
                    ) : (
                      <Lock className="h-4 w-4" />
                    )}
                    {isSaving
                      ? copy.signature.savingBtn[locale]
                      : copy.signature.confirmAndSendBtn[locale]}
                  </button>

                  <button
                    type="button"
                    onClick={handlePrint}
                    className={`w-full h-11 rounded-xl border font-medium text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                      isContractSigned
                        ? "border-[#25d366]/60 bg-[#25d366]/15 hover:bg-[#25d366]/25 text-[#25d366]"
                        : "border-white/20 bg-transparent hover:bg-white/8 text-white/85"
                    }`}
                  >
                    {isContractSigned ? (
                      <>
                        <FileDown className="h-4 w-4" />
                        {copy.signature.downloadBtn[locale]}
                      </>
                    ) : (
                      <>
                        <Lock className="h-4 w-4" />
                        {copy.signature.lockedBtn[locale]}
                      </>
                    )}
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* 5. Terms */}
        <section className="aylora-surface rounded-[22px] sm:rounded-[24px] p-5 sm:p-7 print:rounded-xl print:p-5">
          <h2 className="text-base sm:text-lg font-bold tracking-tight text-foreground mb-4 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-[#25d366]" />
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

        {/* 6. Contract Parties & Electronic Signature (unlocks PDF download) */}
        <section
          id="aylora-signature"
          className="aylora-surface rounded-[22px] sm:rounded-[26px] p-5 sm:p-8 scroll-mt-24 print:rounded-xl print:p-5 print:break-inside-avoid"
        >
          <div className="mb-6">
            <h2 className="text-lg sm:text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
              <PenTool className="h-5 w-5 text-[#25d366] shrink-0" />
              {copy.signature.sectionTitle[locale]}
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1 print:hidden">
              {copy.signature.sectionSubtitle[locale]}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 print:grid-cols-2 print:gap-4">
            {/* Party 1: Salon DZ Tech (Aya Hidouk) */}
            <div className="rounded-2xl border border-[#25d366]/30 bg-[#25d366]/5 p-5 flex flex-col justify-between gap-5">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#25d366]/15 text-[#128c7e] dark:text-[#25d366] text-[11px] font-semibold">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {copy.signature.party1Badge[locale]}
                  </span>
                  <span className="text-[11px] font-mono text-muted-foreground">
                    {contractDate}
                  </span>
                </div>

                <div className="space-y-2.5 text-sm">
                  <div className="flex items-center gap-2.5">
                    <img
                      src="/logo.png"
                      alt="Salon DZ Tech"
                      className="h-9 w-9 rounded-[9px] object-cover shrink-0"
                    />
                    <div>
                      <p className="font-bold text-foreground">
                        {AYLORA_PROVIDER.company}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {AYLORA_PROVIDER.role[locale]}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-border bg-background/80 p-3.5 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                        <User className="h-3.5 w-3.5" />
                        {copy.signature.fullNameLabel[locale]}
                      </span>
                      <span className="font-bold text-foreground">
                        {AYLORA_PROVIDER.name[locale]}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-border/70">
                      <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                        <Phone className="h-3.5 w-3.5" />
                        {copy.signature.phoneLabel[locale]}
                      </span>
                      <a
                        href={`tel:${AYLORA_PROVIDER.phone}`}
                        dir="ltr"
                        className="font-mono font-bold text-[#128c7e] dark:text-[#25d366] hover:underline"
                      >
                        {AYLORA_PROVIDER.phone}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Electronic Stamp / Signature for Provider */}
              <div className="rounded-xl border border-dashed border-[#25d366]/45 bg-white dark:bg-[#0d1511] p-4 flex flex-col items-center justify-center gap-1.5 min-h-[120px]">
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
                <span className="text-[11px] font-medium text-[#128c7e] dark:text-[#25d366]">
                  {AYLORA_PROVIDER.name[locale]} — {copy.signature.providerSignedNote[locale]}
                </span>
              </div>
            </div>

            {/* Party 2: Client (AYLORA) */}
            <div className="rounded-2xl border border-border bg-background/60 p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary text-foreground text-[11px] font-semibold">
                  <User className="h-3.5 w-3.5 text-[#25d366]" />
                  {copy.signature.party2Badge[locale]}
                </span>
                <span className="text-[11px] font-mono text-muted-foreground">
                  {copy.signature.dateLabel[locale]}: {contractDate}
                </span>
              </div>

              {/* Full Name */}
              <div className="space-y-1.5">
                <label
                  htmlFor="aylora-client-name"
                  className="text-xs font-semibold text-foreground flex items-center gap-1.5"
                >
                  <User className="h-3.5 w-3.5 text-muted-foreground" />
                  {copy.signature.fullNameLabel[locale]} *
                </label>
                <input
                  id="aylora-client-name"
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder={copy.signature.fullNamePlaceholder[locale]}
                  className={`w-full h-11 rounded-xl border bg-background px-3.5 text-base sm:text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 transition-all print:border-neutral-300 ${
                    signatureAttempted && !hasValidName
                      ? "border-destructive focus:ring-destructive/25"
                      : "border-border focus:border-[#25d366] focus:ring-[#25d366]/25"
                  }`}
                />
              </div>

              {/* Phone Number */}
              <div className="space-y-1.5">
                <label
                  htmlFor="aylora-client-phone"
                  className="text-xs font-semibold text-foreground flex items-center gap-1.5"
                >
                  <Phone className="h-3.5 w-3.5 text-muted-foreground" />
                  {copy.signature.phoneLabel[locale]} *
                </label>
                <input
                  id="aylora-client-phone"
                  type="tel"
                  inputMode="tel"
                  dir="ltr"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  placeholder={copy.signature.phonePlaceholder[locale]}
                  className={`w-full h-11 rounded-xl border bg-background px-3.5 text-base sm:text-sm font-mono text-foreground placeholder:font-sans placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 transition-all print:border-neutral-300 ${
                    signatureAttempted && !hasValidPhone
                      ? "border-destructive focus:ring-destructive/25"
                      : "border-border focus:border-[#25d366] focus:ring-[#25d366]/25"
                  }`}
                />
              </div>

              {/* Electronic Signature Pad */}
              <div className="space-y-1.5">
                <span className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                  <PenTool className="h-3.5 w-3.5 text-muted-foreground" />
                  {copy.signature.signatureLabel[locale]} *
                </span>

                <div className="print:hidden">
                  <AyloraSignaturePad
                    value={signatureDataUrl}
                    onChange={setSignatureDataUrl}
                    placeholder={copy.signature.signaturePlaceholder[locale]}
                    clearLabel={copy.signature.clearSignature[locale]}
                    signedLabel={copy.signature.signedOk[locale]}
                  />
                </div>

                {/* Print-only exported signature image */}
                <div className="hidden print:flex items-center justify-center rounded-xl border border-neutral-300 bg-white h-[110px] p-2">
                  {signatureDataUrl ? (
                    <img
                      src={signatureDataUrl}
                      alt={clientName || "Client signature"}
                      className="max-h-full max-w-full object-contain"
                    />
                  ) : null}
                </div>
              </div>
            </div>
          </div>

          {/* Mandatory Terms Acceptance Checkbox */}
          <div className="mt-5">
            <label
              htmlFor="aylora-accept-terms"
              className={`flex items-start gap-3 p-4 rounded-2xl border transition-all cursor-pointer select-none ${
                termsAccepted
                  ? "border-[#25d366] bg-[#25d366]/8 ring-1 ring-[#25d366]/25"
                  : signatureAttempted
                    ? "border-destructive bg-destructive/5 ring-1 ring-destructive/25"
                    : "border-border bg-background/70 hover:border-foreground/25"
              }`}
            >
              <input
                id="aylora-accept-terms"
                type="checkbox"
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
                className="sr-only"
              />
              <span
                className={`mt-0.5 h-5 w-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                  termsAccepted
                    ? "bg-[#25d366] border-[#25d366] text-white"
                    : "border-muted-foreground/45 bg-background"
                }`}
              >
                {termsAccepted && <Check className="h-3.5 w-3.5" strokeWidth={2.75} />}
              </span>
              <span className="text-xs sm:text-sm font-semibold text-foreground leading-relaxed">
                {copy.signature.acceptTermsLabel[locale]}
              </span>
            </label>
          </div>

          {/* Save error alert */}
          {saveError && (
            <p
              role="alert"
              className="mt-4 text-xs font-medium text-destructive bg-destructive/8 border border-destructive/25 rounded-xl px-4 py-2.5 print:hidden"
            >
              {saveError}
            </p>
          )}

          {/* Saved permanent link card */}
          {savedSignedUrl && (
            <div className="mt-5 rounded-2xl border border-[#25d366]/40 bg-[#25d366]/10 p-4 sm:p-5 space-y-3 print:hidden">
              <p className="text-xs sm:text-sm font-bold text-[#128c7e] dark:text-[#25d366] flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                {copy.signature.savedTitle[locale]}
              </p>
              <div
                dir="ltr"
                className="rounded-xl border border-border bg-background px-3 py-2 font-mono text-xs text-foreground break-all"
              >
                {savedSignedUrl}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 px-4 rounded-xl apple-btn-primary text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  {copy.signature.savedOpenWhatsapp[locale]}
                </a>
                <a
                  href={savedSignedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 px-3.5 rounded-xl border border-border bg-background text-xs font-semibold text-foreground inline-flex items-center gap-1.5 hover:bg-accent transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  {copy.signature.savedOpenLink[locale]}
                </a>
                <button
                  type="button"
                  onClick={handleCopySignedLink}
                  className="h-10 px-3.5 rounded-xl border border-border bg-background text-xs font-semibold text-foreground inline-flex items-center gap-1.5 hover:bg-accent transition-colors cursor-pointer"
                >
                  {copiedLink ? (
                    <Check className="h-3.5 w-3.5 text-[#25d366]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copiedLink
                    ? copy.signature.savedCopied[locale]
                    : copy.signature.savedCopyLink[locale]}
                </button>
              </div>
            </div>
          )}

          {/* Warning Banner when trying to print/confirm before completing */}
          {signatureAttempted && !isContractSigned && (
            <p
              role="alert"
              className="mt-4 text-xs font-medium text-destructive bg-destructive/8 border border-destructive/25 rounded-xl px-4 py-2.5 print:hidden"
            >
              {copy.signature.lockedWarning[locale]}
            </p>
          )}

          {/* Checklist + Unlockable PDF & Confirm/Send Buttons */}
          <div className="mt-5 pt-5 border-t border-border/80 flex flex-col gap-4 print:hidden">
            <div className="space-y-2">
              {isContractSigned ? (
                <p className="text-xs sm:text-sm font-medium text-[#128c7e] dark:text-[#25d366] flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  {copy.signature.readyHint[locale]}
                </p>
              ) : (
                <>
                  <p className="text-xs font-semibold text-muted-foreground">
                    {copy.signature.missingHint[locale]}
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {[
                      { ok: hasValidName, label: copy.signature.reqName[locale] },
                      { ok: hasValidPhone, label: copy.signature.reqPhone[locale] },
                      { ok: hasSignature, label: copy.signature.reqSig[locale] },
                      { ok: termsAccepted, label: copy.signature.reqTerms[locale] },
                    ].map((req) => (
                      <span
                        key={req.label}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium border ${
                          req.ok
                            ? "bg-[#25d366]/12 border-[#25d366]/30 text-[#128c7e] dark:text-[#25d366]"
                            : "bg-secondary/60 border-border text-muted-foreground"
                        }`}
                      >
                        {req.ok ? (
                          <Check className="h-3 w-3" strokeWidth={2.75} />
                        ) : (
                          <Lock className="h-3 w-3" />
                        )}
                        {req.label}
                      </span>
                    ))}
                  </div>
                </>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={handlePrint}
                className={`h-12 px-5 rounded-xl border font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  isContractSigned
                    ? "border-[#25d366]/50 bg-[#25d366]/10 hover:bg-[#25d366]/20 text-[#128c7e] dark:text-[#25d366]"
                    : "border-border bg-secondary/50 text-muted-foreground hover:bg-secondary"
                }`}
              >
                {isContractSigned ? (
                  <FileDown className="h-4 w-4" />
                ) : (
                  <Lock className="h-4 w-4" />
                )}
                {copy.signature.downloadBtn[locale]}
              </button>

              <button
                type="button"
                onClick={handleConfirmAndSend}
                disabled={isSaving}
                className={`flex-1 h-12 px-6 rounded-xl font-semibold text-sm inline-flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-65 ${
                  isContractSigned
                    ? "apple-btn-primary"
                    : "bg-secondary/70 border border-border text-muted-foreground hover:bg-secondary"
                }`}
              >
                {isSaving ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : isContractSigned ? (
                  <MessageCircle className="h-4 w-4" />
                ) : (
                  <Lock className="h-4 w-4" />
                )}
                {isSaving
                  ? copy.signature.savingBtn[locale]
                  : copy.signature.confirmAndSendBtn[locale]}
              </button>
            </div>
          </div>
        </section>

        {/* Minimal Footer */}
        <footer className="pt-2 pb-4 text-center text-xs text-muted-foreground border-t border-border/60">
          {copy.footer.note[locale]}
        </footer>
      </main>

      {/* Mobile Sticky Bottom Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 lg:hidden px-3 pb-3 pt-1 safe-bottom print:hidden">
        <div className="mx-auto max-w-md apple-glass-prominent rounded-2xl px-4 py-2.5 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] text-muted-foreground truncate">
              {quote.designTier.title[locale]}
            </p>
            <p
              dir="ltr"
              className="font-mono text-base font-bold text-[#128c7e] dark:text-[#25d366] tabular-nums"
            >
              {formatDa(quote.netTotalDa)}
            </p>
          </div>
          <button
            type="button"
            onClick={handleConfirmAndSend}
            className={`shrink-0 h-10 px-3.5 sm:px-4 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-all ${
              isContractSigned
                ? "apple-btn-primary"
                : "bg-secondary border border-border text-foreground"
            }`}
          >
            {isContractSigned ? (
              <MessageCircle className="h-3.5 w-3.5" />
            ) : (
              <Lock className="h-3.5 w-3.5 text-muted-foreground" />
            )}
            <span>{copy.receipt.whatsappCta[locale]}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
