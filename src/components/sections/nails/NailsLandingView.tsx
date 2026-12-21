"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Truck,
  Users,
  ClipboardList,
  CreditCard,
  BarChart3,
  Smartphone,
  Settings,
  Download,
  BookOpen,
  CheckCircle2,
  ShieldAlert,
  AlertTriangle,
  Palette,
  Cpu,
  ArrowUpRight,
  Calendar,
  Award,
  MessageCircle,
  Lock,
  Check,
} from "lucide-react";
import {
  NAILS_CONTENT,
  NAILS_DOWNLOAD_URL,
  NAILS_WHATSAPP_NUMBER,
  type NailsFeatureIconKey,
  type NailsLocale,
} from "@/data/nailsApp";

const ICON_MAP: Record<
  NailsFeatureIconKey,
  React.ComponentType<{ className?: string }>
> = {
  dashboard: LayoutDashboard,
  products: ShoppingBag,
  stock: Package,
  suppliers: Truck,
  clients: Users,
  orders: ClipboardList,
  payments: CreditCard,
  reports: BarChart3,
  remote: Smartphone,
  settings: Settings,
};

type FeatureTab = "all" | "operations" | "finance";
type SelectedPlan = "cash" | "installment";

export default function NailsLandingView({ locale }: { locale: NailsLocale }) {
  const c = NAILS_CONTENT[locale];
  const [featureTab, setFeatureTab] = useState<FeatureTab>("all");
  const [selectedPlan, setSelectedPlan] = useState<SelectedPlan>("cash");
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [showAgreementWarning, setShowAgreementWarning] = useState(false);

  const visibleFeatures = useMemo(() => {
    if (featureTab === "all") return c.featuresSection.items;
    return c.featuresSection.items.filter((item) => item.group === featureTab);
  }, [c.featuresSection.items, featureTab]);

  const handleOrderClick = () => {
    if (!agreedToTerms) {
      setShowAgreementWarning(true);
      return;
    }
    setShowAgreementWarning(false);
    const msg =
      selectedPlan === "cash"
        ? c.termsSection.whatsappMessages.cash
        : c.termsSection.whatsappMessages.installment;
    const url = `https://wa.me/${NAILS_WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const activePlanSummary =
    selectedPlan === "cash"
      ? `${c.pricingSection.cashPlan.title} — ${c.pricingSection.cashPlan.price} ${c.pricingSection.cashPlan.currency}`
      : `${c.pricingSection.installmentPlan.title} — ${c.pricingSection.installmentPlan.perInstallment} ${c.pricingSection.installmentPlan.currency} ${c.pricingSection.installmentPlan.timesLabel}`;

  return (
    <main
      dir={c.dir}
      className="min-h-screen pt-16 pb-20 bg-[#FAF9F8] dark:bg-[#0B090C] text-[#0E0E0E] dark:text-[#F8F5F7] selection:bg-[#F3A8C6] selection:text-[#0E0E0E]"
    >
      {/* Top Clean Brand Ribbon */}
      <div className="bg-[#D9468F] text-white text-xs font-bold py-2.5 px-4 text-center tracking-wide">
        <span>{c.ribbon}</span>
      </div>

      {/* ===================================================================== */}
      {/* HERO SECTION (PORCELAIN WHITE + DEEP BEAUTY PINK) */}
      {/* ===================================================================== */}
      <section className="relative overflow-hidden border-b border-[#EAE7E4] dark:border-white/10 bg-white dark:bg-[#100D12]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-72 opacity-60 dark:opacity-30"
          style={{
            background:
              "radial-gradient(ellipse at 50% 0%, rgba(243,168,198,0.42) 0%, transparent 72%)",
          }}
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-3xl text-center space-y-5">
            {/* Brand Emblem + Eyebrow */}
            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-2xl bg-[#FDF2F7] dark:bg-[#23141D] border border-[#F3A8C6]/60 dark:border-[#D9468F]/40 flex items-center justify-center p-2 shadow-sm">
                <Image
                  src="/images/nails/icon.png"
                  alt="Nails DZ Tech"
                  width={48}
                  height={48}
                  className="w-12 h-12 object-contain rounded-xl"
                />
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FDF2F7] dark:bg-[#23141D] border border-[#F3A8C6]/70 dark:border-[#D9468F]/40 text-[#BE2E76] dark:text-[#F3A8C6] text-[11px] font-bold tracking-wider uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D9468F]" />
                <span>{c.hero.eyebrow}</span>
              </div>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] text-[#0E0E0E] dark:text-white">
              {c.hero.titleLead}{" "}
              <span className="text-[#D9468F] dark:text-[#F3A8C6]">
                {c.hero.titleAccent}
              </span>
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-[#555250] dark:text-zinc-300 leading-relaxed max-w-2xl mx-auto">
              {c.hero.subtitle}
            </p>

            {/* Primary Action Row */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
              <a
                href={NAILS_DOWNLOAD_URL}
                download="nailsdztech-setup.exe"
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-2xl bg-[#D9468F] hover:bg-[#BE2E76] text-white font-bold text-sm shadow-md shadow-[#D9468F]/25 transition-colors cursor-pointer"
              >
                <Download className="h-4 w-4 shrink-0" />
                <span>{c.hero.downloadTrialCta}</span>
              </a>

              <a
                href="#nails-pricing"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-2xl bg-[#0E0E0E] dark:bg-white text-white dark:text-[#0E0E0E] hover:opacity-90 font-bold text-sm transition-opacity cursor-pointer"
              >
                <Award className="h-4 w-4 shrink-0" />
                <span>{c.hero.pricingCta}</span>
              </a>

              <Link
                href="/nails/guide"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-2xl bg-white dark:bg-[#19141C] border border-[#E589AE]/60 dark:border-[#D9468F]/40 text-[#BE2E76] dark:text-[#F3A8C6] hover:bg-[#FDF2F7] dark:hover:bg-[#23141D] font-bold text-sm transition-colors cursor-pointer"
              >
                <BookOpen className="h-4 w-4 shrink-0" />
                <span>{c.hero.guideCta}</span>
              </Link>
            </div>

            {/* Clean Trust Chips */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-3">
              {c.hero.trustChips.map((chip) => (
                <span
                  key={chip}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF9F8] dark:bg-white/5 border border-[#EAE7E4] dark:border-white/10 text-xs font-semibold text-[#3D3B3A] dark:text-zinc-300"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#D9468F] shrink-0" />
                  <span>{chip}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Custom Brand Highlight Strip */}
          <div className="mt-10 mx-auto max-w-4xl rounded-3xl bg-[#FDF2F7] dark:bg-[#1E1219] border border-[#F3A8C6]/70 dark:border-[#D9468F]/40 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white dark:bg-[#2B1924] border border-[#F3A8C6]/70 text-[#D9468F] flex items-center justify-center shrink-0 shadow-2xs">
              <Palette className="h-6 w-6" />
            </div>
            <div className="space-y-1 text-start">
              <h2 className="text-sm sm:text-base font-extrabold text-[#0E0E0E] dark:text-white">
                {c.hero.customBrandBannerTitle}
              </h2>
              <p className="text-xs sm:text-sm text-[#555250] dark:text-zinc-300 leading-relaxed">
                {c.hero.customBrandBannerDesc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* ALL 10 REAL APP MODULES */}
      {/* ===================================================================== */}
      <section
        id="nails-features"
        className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-20 scroll-mt-20"
      >
        <div className="mx-auto max-w-3xl text-center space-y-3 mb-10">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white dark:bg-[#19141C] border border-[#F3A8C6]/60 dark:border-[#D9468F]/35 text-[#BE2E76] dark:text-[#F3A8C6] text-xs font-bold uppercase tracking-wider">
            {c.featuresSection.eyebrow}
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0E0E0E] dark:text-white">
            {c.featuresSection.title}
          </h2>
          <p className="text-sm sm:text-base text-[#555250] dark:text-zinc-400 leading-relaxed">
            {c.featuresSection.subtitle}
          </p>
        </div>

        {/* Clean Filter Pills */}
        <div
          role="tablist"
          className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-8"
        >
          {(["all", "operations", "finance"] as const).map((tab) => {
            const active = featureTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFeatureTab(tab)}
                className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-bold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? "bg-[#D9468F] border-[#D9468F] text-white shadow-sm"
                    : "bg-white dark:bg-[#161218] border-[#EAE7E4] dark:border-white/10 text-[#4D4A48] dark:text-zinc-300 hover:border-[#D9468F]/50"
                }`}
              >
                {c.featuresSection.tabs[tab]}
              </button>
            );
          })}
        </div>

        {/* 10 Module Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {visibleFeatures.map((item) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <article
                key={item.id}
                className="rounded-3xl bg-white dark:bg-[#141017] border border-[#EAE7E4] dark:border-white/10 hover:border-[#E589AE] dark:hover:border-[#D9468F]/60 p-6 shadow-xs transition-colors flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-[#FDF2F7] dark:bg-[#24141E] border border-[#F3A8C6]/50 text-[#D9468F] dark:text-[#F3A8C6] flex items-center justify-center shrink-0">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[11px] font-bold text-[#BE2E76] dark:text-[#F3A8C6] bg-[#FDF2F7] dark:bg-[#24141E] px-2.5 py-1 rounded-full">
                      {item.code}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-extrabold text-[#0E0E0E] dark:text-white leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#555250] dark:text-zinc-300 leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <ul className="space-y-2 pt-3 border-t border-[#F0EDE9] dark:border-white/10">
                  {item.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-start gap-2 text-xs text-[#3D3B3A] dark:text-zinc-300 leading-relaxed"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#D9468F] shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* PRICING SECTION (7-DAY FREE TRIAL + 28,000 DA CASH OR 3 × 11,000 DA) */}
      {/* ===================================================================== */}
      <section
        id="nails-pricing"
        className="border-y border-[#EAE7E4] dark:border-white/10 bg-white dark:bg-[#100D12] py-14 sm:py-20 scroll-mt-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center space-y-3 mb-10">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FDF2F7] dark:bg-[#24141E] border border-[#F3A8C6]/70 text-[#BE2E76] dark:text-[#F3A8C6] text-xs font-bold uppercase tracking-wider">
              {c.pricingSection.eyebrow}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0E0E0E] dark:text-white">
              {c.pricingSection.title}
            </h2>
            <p className="text-sm sm:text-base text-[#555250] dark:text-zinc-400 leading-relaxed">
              {c.pricingSection.subtitle}
            </p>
            <p className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FAF9F8] dark:bg-white/5 border border-[#EAE7E4] dark:border-white/10 text-xs font-bold text-[#0E0E0E] dark:text-white">
              <CheckCircle2 className="h-4 w-4 text-[#D9468F] shrink-0" />
              <span>{c.pricingSection.noMonthlyNotice}</span>
            </p>
          </div>

          {/* Step 1: Mandatory 7-Day Free Trial Card */}
          <div className="mb-8 rounded-3xl bg-[#FDF2F7] dark:bg-[#1E1219] border-2 border-[#E589AE]/70 dark:border-[#D9468F]/50 p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#D9468F] text-white text-[11px] font-bold uppercase tracking-wider">
                {c.pricingSection.trialBanner.badge}
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0E0E0E] dark:text-white">
                {c.pricingSection.trialBanner.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#4D4A48] dark:text-zinc-300 leading-relaxed">
                {c.pricingSection.trialBanner.desc}
              </p>
              <p className="text-[11px] font-mono text-[#6F6F6F] dark:text-zinc-400">
                {c.pricingSection.trialBanner.fileNote}
              </p>
            </div>

            <a
              href={NAILS_DOWNLOAD_URL}
              download="nailsdztech-setup.exe"
              className="w-full lg:w-auto inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3.5 rounded-2xl bg-[#0E0E0E] dark:bg-white text-white dark:text-[#0E0E0E] hover:opacity-90 font-bold text-sm shrink-0 transition-opacity cursor-pointer"
            >
              <Download className="h-4 w-4 shrink-0" />
              <span>{c.pricingSection.trialBanner.cta}</span>
            </a>
          </div>

          {/* 2 Purchase Plans Side by Side */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
            {/* Option 1: 28,000 DA Cash Lifetime */}
            <div
              className={`rounded-3xl p-6 sm:p-8 border-2 transition-all flex flex-col justify-between bg-[#FAF9F8] dark:bg-[#16111A] ${
                selectedPlan === "cash"
                  ? "border-[#D9468F] shadow-xl shadow-[#D9468F]/10"
                  : "border-[#EAE7E4] dark:border-white/10"
              }`}
            >
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#6F6F6F] dark:text-zinc-400">
                    {c.pricingSection.cashPlan.eyebrow}
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#D9468F] text-white text-[11px] font-bold">
                    {c.pricingSection.cashPlan.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#0E0E0E] dark:text-white">
                    {c.pricingSection.cashPlan.title}
                  </h3>
                  <div className="mt-3 flex flex-wrap items-baseline gap-2" dir="ltr">
                    <span className="text-4xl sm:text-5xl font-black font-mono text-[#D9468F] dark:text-[#F3A8C6]">
                      {c.pricingSection.cashPlan.price}
                    </span>
                    <span className="text-lg font-extrabold text-[#0E0E0E] dark:text-white">
                      {c.pricingSection.cashPlan.currency}
                    </span>
                    <span className="text-xs font-semibold text-[#6F6F6F] dark:text-zinc-400">
                      · {c.pricingSection.cashPlan.period}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-bold text-[#BE2E76] dark:text-[#F3A8C6]">
                    {c.pricingSection.cashPlan.savingsLine}
                  </p>
                  <p className="text-xs text-[#6F6F6F] dark:text-zinc-400 mt-0.5">
                    {c.pricingSection.cashPlan.subline}
                  </p>
                </div>

                <ul className="space-y-3 pt-4 border-t border-[#EAE7E4] dark:border-white/10">
                  {c.pricingSection.cashPlan.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#2D2B2A] dark:text-zinc-200 leading-relaxed"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#D9468F] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 mt-6 border-t border-[#EAE7E4] dark:border-white/10">
                <a
                  href="#nails-terms"
                  onClick={() => setSelectedPlan("cash")}
                  className={`w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-2xl font-bold text-sm transition-colors cursor-pointer ${
                    selectedPlan === "cash"
                      ? "bg-[#D9468F] hover:bg-[#BE2E76] text-white shadow-md shadow-[#D9468F]/25"
                      : "bg-white dark:bg-[#1E1822] border border-[#D9468F]/50 text-[#BE2E76] dark:text-[#F3A8C6] hover:bg-[#FDF2F7]"
                  }`}
                >
                  {selectedPlan === "cash" && <Check className="h-4 w-4 shrink-0" />}
                  <span>
                    {selectedPlan === "cash"
                      ? c.pricingSection.cashPlan.selectedLabel
                      : c.pricingSection.cashPlan.selectLabel}
                  </span>
                </a>
              </div>
            </div>

            {/* Option 2: 3 × 11,000 DA Installments */}
            <div
              className={`rounded-3xl p-6 sm:p-8 border-2 transition-all flex flex-col justify-between bg-[#FAF9F8] dark:bg-[#16111A] ${
                selectedPlan === "installment"
                  ? "border-[#D9468F] shadow-xl shadow-[#D9468F]/10"
                  : "border-[#EAE7E4] dark:border-white/10"
              }`}
            >
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#6F6F6F] dark:text-zinc-400">
                    {c.pricingSection.installmentPlan.eyebrow}
                  </span>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#0E0E0E] dark:bg-white text-white dark:text-[#0E0E0E] text-[11px] font-bold">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{c.pricingSection.installmentPlan.badge}</span>
                  </span>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#0E0E0E] dark:text-white">
                    {c.pricingSection.installmentPlan.title}
                  </h3>
                  <div className="mt-3 flex flex-wrap items-baseline gap-2" dir="ltr">
                    <span className="text-4xl sm:text-5xl font-black font-mono text-[#0E0E0E] dark:text-white">
                      {c.pricingSection.installmentPlan.perInstallment}
                    </span>
                    <span className="text-lg font-extrabold text-[#D9468F] dark:text-[#F3A8C6]">
                      {c.pricingSection.installmentPlan.currency}
                    </span>
                    <span className="text-sm font-bold text-[#6F6F6F] dark:text-zinc-300">
                      {c.pricingSection.installmentPlan.timesLabel}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-bold text-[#0E0E0E] dark:text-white">
                    {c.pricingSection.installmentPlan.totalLine}
                  </p>
                  <p className="text-xs text-[#6F6F6F] dark:text-zinc-400 mt-0.5">
                    {c.pricingSection.installmentPlan.subline}
                  </p>
                </div>

                {/* 3-Installment Schedule Table */}
                <div className="rounded-2xl bg-white dark:bg-[#100D12] border border-[#EAE7E4] dark:border-white/10 divide-y divide-[#F0EDE9] dark:divide-white/10 overflow-hidden">
                  {c.pricingSection.installmentPlan.steps.map((st) => (
                    <div
                      key={st.step}
                      className="p-3.5 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-extrabold text-[#D9468F] dark:text-[#F3A8C6]">
                            {st.step}
                          </span>
                          <span className="text-[11px] text-[#6F6F6F] dark:text-zinc-400">
                            · {st.timing}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#4D4A48] dark:text-zinc-300 mt-0.5">
                          {st.note}
                        </p>
                      </div>
                      <span
                        dir="ltr"
                        className="font-mono font-extrabold text-sm text-[#0E0E0E] dark:text-white shrink-0"
                      >
                        {st.amount}
                      </span>
                    </div>
                  ))}
                </div>

                <ul className="space-y-2.5 pt-2">
                  {c.pricingSection.installmentPlan.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#2D2B2A] dark:text-zinc-200 leading-relaxed"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#D9468F] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 mt-6 border-t border-[#EAE7E4] dark:border-white/10">
                <a
                  href="#nails-terms"
                  onClick={() => setSelectedPlan("installment")}
                  className={`w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-2xl font-bold text-sm transition-colors cursor-pointer ${
                    selectedPlan === "installment"
                      ? "bg-[#D9468F] hover:bg-[#BE2E76] text-white shadow-md shadow-[#D9468F]/25"
                      : "bg-white dark:bg-[#1E1822] border border-[#0E0E0E]/20 dark:border-white/20 text-[#0E0E0E] dark:text-white hover:border-[#D9468F]"
                  }`}
                >
                  {selectedPlan === "installment" && <Check className="h-4 w-4 shrink-0" />}
                  <span>
                    {selectedPlan === "installment"
                      ? c.pricingSection.installmentPlan.selectedLabel
                      : c.pricingSection.installmentPlan.selectLabel}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* STRICT NO-REFUND & ZERO-LIABILITY TERMS + MANDATORY AGREEMENT */}
      {/* ===================================================================== */}
      <section
        id="nails-terms"
        className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-20 scroll-mt-20"
      >
        <div className="mx-auto max-w-3xl text-center space-y-3 mb-8">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900/60 text-red-700 dark:text-red-300 text-xs font-bold uppercase tracking-wider">
            <ShieldAlert className="h-3.5 w-3.5" />
            <span>{c.termsSection.eyebrow}</span>
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0E0E0E] dark:text-white">
            {c.termsSection.title}
          </h2>
          <p className="text-sm sm:text-base text-[#555250] dark:text-zinc-400 leading-relaxed">
            {c.termsSection.subtitle}
          </p>
        </div>

        {/* High-Contrast Warning Callout */}
        <div className="mb-8 rounded-2xl bg-red-50 dark:bg-red-950/35 border-2 border-red-300 dark:border-red-800/70 p-4 sm:p-5 flex items-start gap-3.5">
          <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm font-extrabold text-red-900 dark:text-red-200 leading-relaxed">
            {c.termsSection.warningBanner}
          </p>
        </div>

        {/* 6 Strict Legal Clauses */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 mb-10">
          {c.termsSection.clauses.map((clause) => (
            <div
              key={clause.code}
              className="rounded-2xl bg-white dark:bg-[#141017] border border-[#EAE7E4] dark:border-white/10 p-5 space-y-2 shadow-2xs"
            >
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-300 text-[11px] font-extrabold border border-red-200 dark:border-red-900/50">
                  {clause.code}
                </span>
                <h3 className="text-sm sm:text-base font-extrabold text-[#0E0E0E] dark:text-white">
                  {clause.title}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#4D4A48] dark:text-zinc-300 leading-relaxed">
                {clause.body}
              </p>
            </div>
          ))}
        </div>

        {/* Mandatory Agreement & Order Box */}
        <div className="rounded-3xl bg-white dark:bg-[#141017] border-2 border-[#D9468F]/40 p-6 sm:p-8 shadow-lg space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#EAE7E4] dark:border-white/10">
            <h3 className="text-lg sm:text-xl font-extrabold text-[#0E0E0E] dark:text-white flex items-center gap-2">
              <Lock className="h-5 w-5 text-[#D9468F] shrink-0" />
              <span>{c.termsSection.confirmationTitle}</span>
            </h3>

            {/* Plan Switch Pills */}
            <div className="inline-flex p-1 rounded-full bg-[#FAF9F8] dark:bg-white/5 border border-[#EAE7E4] dark:border-white/10">
              <button
                type="button"
                onClick={() => setSelectedPlan("cash")}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  selectedPlan === "cash"
                    ? "bg-[#D9468F] text-white"
                    : "text-[#555250] dark:text-zinc-300"
                }`}
              >
                {c.pricingSection.cashPlan.price} {c.pricingSection.cashPlan.currency}
              </button>
              <button
                type="button"
                onClick={() => setSelectedPlan("installment")}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  selectedPlan === "installment"
                    ? "bg-[#D9468F] text-white"
                    : "text-[#555250] dark:text-zinc-300"
                }`}
              >
                {c.pricingSection.installmentPlan.perInstallment} × 3
              </button>
            </div>
          </div>

          <div className="text-xs sm:text-sm font-semibold text-[#555250] dark:text-zinc-300">
            <span>{c.termsSection.selectedPlanLabel} </span>
            <strong className="text-[#D9468F] dark:text-[#F3A8C6]">
              {activePlanSummary}
            </strong>
          </div>

          {/* Mandatory Checkbox */}
          <label className="flex items-start gap-3 p-4 rounded-2xl bg-[#FDF2F7] dark:bg-[#1E1219] border border-[#F3A8C6]/70 dark:border-[#D9468F]/40 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={agreedToTerms}
              onChange={(e) => {
                setAgreedToTerms(e.target.checked);
                if (e.target.checked) setShowAgreementWarning(false);
              }}
              className="mt-1 h-5 w-5 accent-[#D9468F] shrink-0 cursor-pointer"
            />
            <span className="text-xs sm:text-sm font-bold text-[#0E0E0E] dark:text-white leading-relaxed">
              {c.termsSection.checkboxLabel}
            </span>
          </label>

          {showAgreementWarning && !agreedToTerms && (
            <div
              role="alert"
              className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-xs font-bold flex items-center gap-2"
            >
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <span>{c.termsSection.uncheckedAlert}</span>
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleOrderClick}
              className={`inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 py-3.5 rounded-2xl font-extrabold text-sm transition-all cursor-pointer ${
                agreedToTerms
                  ? "bg-[#D9468F] hover:bg-[#BE2E76] text-white shadow-lg shadow-[#D9468F]/25"
                  : "bg-[#EAE7E4] dark:bg-white/10 text-[#6F6F6F] dark:text-zinc-400"
              }`}
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span>{c.termsSection.orderWhatsappCta}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            </button>

            <a
              href={NAILS_DOWNLOAD_URL}
              download="nailsdztech-setup.exe"
              className="inline-flex items-center justify-center gap-2 min-h-[50px] px-6 py-3.5 rounded-2xl bg-white dark:bg-[#1E1822] border border-[#EAE7E4] dark:border-white/15 hover:border-[#D9468F] text-[#0E0E0E] dark:text-white font-bold text-sm transition-colors cursor-pointer"
            >
              <Download className="h-4 w-4 shrink-0 text-[#D9468F]" />
              <span>{c.termsSection.downloadFirstCta}</span>
            </a>
          </div>

          <p className="text-xs text-[#6F6F6F] dark:text-zinc-400">
            {c.termsSection.whatsappNotice}
          </p>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* INSTALL STEPS + TECHNICAL SPECS + USER GUIDE CTA */}
      {/* ===================================================================== */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-4 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* 4-Step Install */}
          <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#141017] border border-[#EAE7E4] dark:border-white/10 p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0E0E0E] dark:text-white">
                {c.installSection.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#555250] dark:text-zinc-400 mt-1">
                {c.installSection.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {c.installSection.steps.map((st) => (
                <div
                  key={st.num}
                  className="rounded-2xl bg-[#FAF9F8] dark:bg-white/5 border border-[#EAE7E4] dark:border-white/10 p-4 space-y-1.5"
                >
                  <span className="font-mono text-xs font-extrabold text-[#D9468F] dark:text-[#F3A8C6]">
                    {st.num}
                  </span>
                  <h3 className="text-sm font-extrabold text-[#0E0E0E] dark:text-white">
                    {st.title}
                  </h3>
                  <p className="text-xs text-[#555250] dark:text-zinc-400 leading-relaxed">
                    {st.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Specs + Guide Link */}
          <div className="lg:col-span-5 rounded-3xl bg-white dark:bg-[#141017] border border-[#EAE7E4] dark:border-white/10 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <h3 className="text-base sm:text-lg font-extrabold text-[#0E0E0E] dark:text-white flex items-center gap-2">
                <Cpu className="h-5 w-5 text-[#D9468F]" />
                <span>{c.installSection.specsTitle}</span>
              </h3>

              <div className="divide-y divide-[#F0EDE9] dark:divide-white/10 text-xs">
                {c.installSection.specs.map((sp) => (
                  <div
                    key={sp.label}
                    className="py-2.5 flex items-center justify-between gap-3"
                  >
                    <span className="font-bold text-[#3D3B3A] dark:text-zinc-300">
                      {sp.label}
                    </span>
                    <span className="text-[#6F6F6F] dark:text-zinc-400 text-end">
                      {sp.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <Link
              href="/nails/guide"
              className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-2xl bg-[#FDF2F7] dark:bg-[#24141E] border border-[#E589AE]/70 dark:border-[#D9468F]/40 text-[#BE2E76] dark:text-[#F3A8C6] hover:bg-[#D9468F] hover:text-white font-extrabold text-sm transition-colors"
            >
              <BookOpen className="h-4 w-4 shrink-0" />
              <span>{c.hero.guideCta}</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
