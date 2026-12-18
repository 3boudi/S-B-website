"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Eye, EyeOff, ArrowRight, ShieldCheck } from "lucide-react";
import { Link } from "@/i18n/routing";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { AYLORA_UI_COPY, type AyloraLocale } from "@/data/ayloraContract";

const LOCALE_LABELS: { code: AyloraLocale; label: string; short: string }[] = [
  { code: "ar", label: "العربية", short: "AR" },
  { code: "fr", label: "Français", short: "FR" },
  { code: "en", label: "English", short: "EN" },
];

interface AyloraAccessGateProps {
  locale: AyloraLocale;
}

export default function AyloraAccessGate({ locale }: AyloraAccessGateProps) {
  const router = useRouter();
  const isRtl = locale === "ar";
  const copy = AYLORA_UI_COPY.gate;

  const [code, setCode] = useState("");
  const [showCode, setShowCode] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [shakeKey, setShakeKey] = useState(0);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!code.trim() || submitting) return;

    setSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/aylora-contract/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: code.trim() }),
      });

      if (!res.ok) {
        setErrorMsg(
          res.status === 401
            ? copy.errorInvalid[locale]
            : copy.errorGeneric[locale]
        );
        setShakeKey((k) => k + 1);
        setSubmitting(false);
        return;
      }

      router.refresh();
    } catch {
      setErrorMsg(copy.errorGeneric[locale]);
      setShakeKey((k) => k + 1);
      setSubmitting(false);
    }
  }

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className="min-h-[100dvh] w-full bg-background hairline-grid flex flex-col items-center justify-center px-3.5 sm:px-4 py-5 sm:py-10 safe-bottom"
    >
      <div className="w-full max-w-[440px] flex flex-col gap-3">
        {/* Normal-flow top controls bar (never overlaps on short landscape screens) */}
        <div className="flex items-center justify-between gap-2 px-1">
          <div
            role="tablist"
            aria-label="Language"
            className="inline-flex items-center gap-0.5 rounded-xl border border-border bg-card/90 p-0.5 shadow-xs"
          >
            {LOCALE_LABELS.map((item) => {
              const active = item.code === locale;
              return (
                <Link
                  key={item.code}
                  href="/aylora-contract"
                  locale={item.code}
                  className={`min-h-[36px] inline-flex items-center justify-center px-2.5 sm:px-3.5 rounded-[10px] text-xs font-medium transition-colors whitespace-nowrap ${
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
        </div>

        {/* Main Access Card */}
        <div
          key={shakeKey}
          className={`w-full aylora-surface rounded-[26px] sm:rounded-[28px] p-6 sm:p-9 relative overflow-hidden ${
            errorMsg ? "animate-[ayloraShake_0.35s_ease-in-out]" : ""
          }`}
        >
          {/* Top subtle emerald edge line */}
          <div
            aria-hidden="true"
            className="absolute inset-x-10 top-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#25d366]/60 to-transparent"
          />

          {/* Dual Brand Lockup */}
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-6 sm:mb-7 pt-1">
            <img
              src="/logo.png"
              alt="Salon DZ Tech"
              className="h-10 w-10 shrink-0 rounded-[10px] shadow-xs object-cover"
            />
            <span className="text-muted-foreground/60 text-sm font-light select-none">
              ×
            </span>
            <img
              src="/images/aylora-logo.png"
              alt="AYLORA"
              className="h-8 sm:h-10 w-auto max-w-[140px] sm:max-w-[165px] object-contain mix-blend-multiply dark:invert dark:mix-blend-screen"
            />
          </div>

          {/* Lock Icon */}
          <div className="flex justify-center mb-4 sm:mb-5">
            <div className="h-13 w-13 sm:h-14 sm:w-14 rounded-2xl bg-[#25d366]/10 border border-[#25d366]/20 flex items-center justify-center">
              <Lock
                className="h-6 w-6 text-[#128c7e] dark:text-[#25d366]"
                strokeWidth={1.75}
              />
            </div>
          </div>

          {/* Heading */}
          <div className="text-center mb-6 sm:mb-7">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-[#128c7e] dark:text-[#25d366] mb-2">
              <ShieldCheck className="h-3.5 w-3.5" />
              {copy.badge[locale]}
            </span>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground mb-2">
              {copy.title[locale]}
            </h1>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {copy.subtitle[locale]}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">
            <div dir="ltr" className="relative">
              <input
                type={showCode ? "text" : "password"}
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder={copy.placeholder[locale]}
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                className={`w-full h-12 rounded-xl border bg-background px-4 pr-12 text-base sm:text-sm font-mono tracking-wide text-foreground placeholder:font-sans placeholder:tracking-normal placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 transition-all ${
                  errorMsg
                    ? "border-destructive focus:ring-destructive/30"
                    : "border-border focus:border-[#25d366] focus:ring-[#25d366]/25"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowCode((v) => !v)}
                aria-label={showCode ? "Hide code" : "Show code"}
                className="absolute top-1/2 -translate-y-1/2 right-1 h-10 w-10 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              >
                {showCode ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>

            {errorMsg && (
              <p
                role="alert"
                className="text-xs font-medium text-destructive text-center bg-destructive/8 border border-destructive/20 rounded-xl py-2.5 px-3"
              >
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting || !code.trim()}
              className="w-full h-12 rounded-xl apple-btn-primary font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-55 disabled:cursor-not-allowed cursor-pointer"
            >
              <span>
                {submitting ? copy.submitting[locale] : copy.submit[locale]}
              </span>
              {!submitting && (
                <ArrowRight
                  className={`h-4 w-4 ${isRtl ? "rotate-180" : ""}`}
                />
              )}
            </button>
          </form>

          {/* Footer note */}
          <p className="mt-6 sm:mt-7 pt-4 sm:pt-5 border-t border-border/70 text-center text-[11px] text-muted-foreground">
            {copy.footerNote[locale]}
          </p>
        </div>
      </div>
    </div>
  );
}
