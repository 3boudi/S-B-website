"use client";

import { useTranslations } from "next-intl";
import { Download, Lock, Laptop, ShieldCheck, ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/routing";

const SHYMESS_INSTALLER_URL = "/downloads/sheymss-vip-setup.exe";

export default function ShymessDownloadSection() {
  const t = useTranslations("downloadPage.shymessPrivate");

  return (
    <section
      id="shymess-download"
      aria-labelledby="shymess-private-heading"
      className="mt-20 pt-12 border-t border-black/[0.08] dark:border-white/[0.08]"
    >
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-center gap-2 mb-5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full apple-glass border border-black/[0.08] dark:border-white/[0.1] text-[11px] font-semibold text-[var(--text-muted)] tracking-wide">
            <Lock className="w-3 h-3 text-rose-500/80" />
            <span>{t("sectionTag")}</span>
          </span>
        </div>

        <div className="apple-card rounded-3xl border border-black/[0.08] dark:border-white/[0.1] p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 text-[10px] font-bold uppercase tracking-wider">
                  <Lock className="w-3 h-3" />
                  <span>{t("badge")}</span>
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-black/[0.04] dark:bg-white/[0.06] text-[var(--text-muted)] text-[10px] font-mono font-semibold">
                  v2.2.2
                </span>
              </div>

              <h3
                id="shymess-private-heading"
                className="text-lg sm:text-xl font-bold font-[var(--font-display)] text-foreground"
              >
                {t("title")}
              </h3>

              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {t("subtitle")}
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-[11px] text-[var(--text-muted)] font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <Laptop className="w-3.5 h-3.5 text-rose-500/80" />
                  <span>{t("metaWindows")}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500/80" />
                  <span>{t("metaOffline")}</span>
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col items-stretch gap-2.5 shrink-0 md:min-w-[230px]">
              <a
                href={SHYMESS_INSTALLER_URL}
                download="sheymss-vip-setup.exe"
                rel="nofollow"
                className="apple-press inline-flex items-center justify-center gap-2 h-11 px-5 rounded-2xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-bold text-xs sm:text-sm shadow-sm transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>{t("cta")}</span>
              </a>

              <Link
                href="/sheymss_app"
                rel="nofollow"
                className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-2xl apple-glass border border-black/[0.08] dark:border-white/[0.1] hover:border-rose-500/30 text-[var(--text-secondary)] hover:text-foreground text-xs font-semibold transition-colors"
              >
                <span>{t("detailsLink")}</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </Link>
            </div>
          </div>

          <p className="mt-4 pt-3.5 border-t border-black/[0.06] dark:border-white/[0.06] text-[11px] text-[var(--text-muted)] font-mono">
            {t("versionNote")}
          </p>
        </div>
      </div>
    </section>
  );
}
