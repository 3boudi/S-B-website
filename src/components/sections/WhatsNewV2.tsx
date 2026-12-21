"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import {
  BellRing,
  RefreshCw,
  CheckCircle2,
  ArrowUpRight,
  BookOpen,
  Download,
  Smartphone,
  QrCode,
} from "lucide-react";

export default function WhatsNewV2() {
  const t = useTranslations("whatsNewV2");

  const portalBullets = t.raw("portal.bullets") as string[];
  const remoteBullets = t.raw("remote.bullets") as string[];

  return (
    <section
      id="whats-new"
      className="relative py-14 sm:py-20 md:py-24 overflow-hidden scroll-mt-20 border-y border-black/[0.06] dark:border-white/[0.08]"
    >
      {/* Subtle architectural background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 hairline-grid opacity-25 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-64 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(37,211,102,0.12) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center mb-10 sm:mb-14 space-y-3.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full apple-glass border-black/[0.06] dark:border-white/[0.1] text-brand-green text-xs font-bold tracking-wider uppercase shadow-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-green animate-pulse" />
            <span>{t("eyebrow")}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-[var(--font-display)] text-[var(--text-primary)]">
            {t("title")}
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl mx-auto">
            {t("subtitle")}
          </p>
        </div>

        {/* 2 Flagship Visual v2 Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-6 sm:mb-8">
          {/* Card 1: Digital Salon Customer Portal & 3D Loyalty Card */}
          <article className="apple-card apple-specular-edge rounded-3xl border border-black/[0.08] dark:border-white/[0.1] overflow-hidden shadow-lg flex flex-col justify-between bg-[var(--bg-card)]">
            <div className="relative w-full aspect-video bg-[#0B120E] overflow-hidden border-b border-black/[0.06] dark:border-white/[0.08]">
              <Image
                src="/images/v2/client-portal-showcase.webp"
                alt={t("portal.title")}
                width={1344}
                height={756}
                className="w-full h-full object-cover"
                priority
              />
              <span className="absolute top-3.5 start-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md text-white text-[11px] font-bold border border-white/15">
                <QrCode className="h-3.5 w-3.5 text-[#25d366]" />
                <span>{t("portal.badge")}</span>
              </span>
            </div>

            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
              <div className="space-y-2.5">
                <h3 className="text-xl sm:text-2xl font-extrabold font-[var(--font-display)] text-[var(--text-primary)] leading-snug">
                  {t("portal.title")}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {t("portal.desc")}
                </p>
              </div>

              <ul className="space-y-2 pt-4 border-t border-black/[0.06] dark:border-white/[0.08]">
                {portalBullets.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed"
                  >
                    <CheckCircle2 className="h-4 w-4 text-brand-green shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* Card 2: Remote Control From Anywhere */}
          <article className="apple-card apple-specular-edge rounded-3xl border border-black/[0.08] dark:border-white/[0.1] overflow-hidden shadow-lg flex flex-col justify-between bg-[var(--bg-card)]">
            <div className="relative w-full aspect-video bg-[#0B120E] overflow-hidden border-b border-black/[0.06] dark:border-white/[0.08]">
              <Image
                src="/images/v2/remote-control-showcase.webp"
                alt={t("remote.title")}
                width={1344}
                height={756}
                className="w-full h-full object-cover"
                priority
              />
              <span className="absolute top-3.5 start-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md text-white text-[11px] font-bold border border-white/15">
                <Smartphone className="h-3.5 w-3.5 text-[#25d366]" />
                <span>{t("remote.badge")}</span>
              </span>
            </div>

            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
              <div className="space-y-2.5">
                <h3 className="text-xl sm:text-2xl font-extrabold font-[var(--font-display)] text-[var(--text-primary)] leading-snug">
                  {t("remote.title")}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {t("remote.desc")}
                </p>
              </div>

              <ul className="space-y-2 pt-4 border-t border-black/[0.06] dark:border-white/[0.08]">
                {remoteBullets.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed"
                  >
                    <CheckCircle2 className="h-4 w-4 text-brand-green shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>

        {/* 2 Compact System-Wide v2 Upgrades (Background Notifications + Zero-Touch Auto-Update) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 mb-8 sm:mb-10">
          <div className="apple-card rounded-3xl border border-black/[0.08] dark:border-white/[0.1] p-5 sm:p-6 flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-green/12 border border-brand-green/25 text-brand-green flex items-center justify-center shrink-0">
              <BellRing className="h-5 w-5" />
            </div>
            <div className="space-y-1.5">
              <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-brand-green">
                {t("notifications.badge")}
              </span>
              <h3 className="text-base sm:text-lg font-extrabold text-[var(--text-primary)] leading-snug">
                {t("notifications.title")}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {t("notifications.desc")}
              </p>
            </div>
          </div>

          <div className="apple-card rounded-3xl border border-black/[0.08] dark:border-white/[0.1] p-5 sm:p-6 flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-green/12 border border-brand-green/25 text-brand-green flex items-center justify-center shrink-0">
              <RefreshCw className="h-5 w-5" />
            </div>
            <div className="space-y-1.5">
              <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-brand-green">
                {t("updater.badge")}
              </span>
              <h3 className="text-base sm:text-lg font-extrabold text-[var(--text-primary)] leading-snug">
                {t("updater.title")}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {t("updater.desc")}
              </p>
            </div>
          </div>
        </div>

        {/* Action Bar + Organized Nails DZ Tech Spotlight */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          <Link
            href="/download"
            className="apple-btn-primary apple-press inline-flex items-center justify-center gap-2 min-h-[46px] px-7 rounded-2xl text-sm font-bold shadow-md"
          >
            <Download className="h-4 w-4" />
            <span>{t("ctaDownload")}</span>
          </Link>
          <Link
            href="/guide"
            className="apple-card apple-press inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-2xl text-sm font-bold border border-black/[0.08] dark:border-white/[0.12] hover:border-brand-green/50 text-foreground"
          >
            <BookOpen className="h-4 w-4 text-brand-green" />
            <span>{t("ctaGuide")}</span>
          </Link>
        </div>

        {/* Clean Cross-Product Spotlight for Nails DZ Tech */}
        <div className="rounded-3xl bg-[#FDF2F7] dark:bg-[#1B1118] border border-[#F3A8C6]/75 dark:border-[#D9468F]/40 p-6 sm:p-7 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 shadow-xs">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white dark:bg-[#261621] border border-[#F3A8C6]/70 p-2 flex items-center justify-center shrink-0 shadow-2xs">
              <Image
                src="/images/nails/icon.png"
                alt="Nails DZ Tech"
                width={42}
                height={42}
                className="w-full h-full object-contain rounded-lg"
              />
            </div>
            <div className="space-y-1 text-start">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#D9468F] text-white text-[10px] font-extrabold uppercase tracking-wider">
                  {t("nailsSpotlight.badge")}
                </span>
                <span className="text-[11px] font-bold text-[#BE2E76] dark:text-[#F3A8C6]">
                  {t("nailsSpotlight.priceTag")}
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-[#0E0E0E] dark:text-white">
                {t("nailsSpotlight.title")}
              </h3>
              <p className="text-xs sm:text-sm text-[#4D4A48] dark:text-zinc-300 leading-relaxed max-w-2xl">
                {t("nailsSpotlight.desc")}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0 w-full lg:w-auto">
            <Link
              href="/nails"
              className="flex-1 lg:flex-initial inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-2xl bg-[#D9468F] hover:bg-[#BE2E76] text-white font-bold text-xs sm:text-sm shadow-sm transition-colors"
            >
              <span>{t("nailsSpotlight.ctaPage")}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            </Link>
            <Link
              href="/nails/guide"
              className="flex-1 lg:flex-initial inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-2xl bg-white dark:bg-[#24141E] border border-[#E589AE]/70 dark:border-[#D9468F]/40 text-[#BE2E76] dark:text-[#F3A8C6] hover:bg-[#D9468F] hover:text-white font-bold text-xs sm:text-sm transition-colors"
            >
              <BookOpen className="h-4 w-4 shrink-0" />
              <span>{t("nailsSpotlight.ctaGuide")}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
