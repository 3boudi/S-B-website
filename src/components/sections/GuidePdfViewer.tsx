"use client";

import { useState, useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  BookOpen,
  Download,
  Printer,
  ExternalLink,
  Maximize2,
  Minimize2,
  ArrowLeft,
  Sparkles,
  Laptop,
  CreditCard,
  MessageSquareCode,
  Users,
  Package,
  BarChart3,
  CheckCircle2,
  Globe,
  Monitor,
  ShieldCheck,
  LayoutDashboard,
  Tv,
  CalendarCheck,
  Briefcase,
  ArrowUpRight,
  Settings,
  Smartphone,
  Wifi,
  BellRing,
} from "lucide-react";

export default function GuidePdfViewer() {
  const t = useTranslations("guidePage");
  const locale = useLocale();
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [viewerMode, setViewerMode] = useState<"native" | "google">("native");
  const [activePage, setActivePage] = useState<number>(1);
  const containerRef = useRef<HTMLDivElement>(null);

  const pdfUrl = "/salon%20guide.pdf";
  const [fullDomainUrl, setFullDomainUrl] = useState<string>("");

  const jumpToPdfPage = (pageNum: number) => {
    setViewerMode("native");
    setActivePage(pageNum);
    containerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const switchToGoogleViewer = () => {
    if (typeof window !== "undefined") {
      setFullDomainUrl(`${window.location.origin}${pdfUrl}`);
    }
    setViewerMode("google");
  };

  const toggleFullscreen = () => {
    if (!isFullscreen) {
      if (containerRef.current?.requestFullscreen) {
        containerRef.current.requestFullscreen().catch(() => setIsFullscreen(true));
      } else {
        setIsFullscreen(true);
      }
    } else {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => setIsFullscreen(false));
      } else {
        setIsFullscreen(false);
      }
    }
  };

  const handlePrint = () => {
    window.open(pdfUrl, "_blank");
  };

  const googleDocsViewerUrl = fullDomainUrl
    ? `https://docs.google.com/gview?url=${encodeURIComponent(fullDomainUrl)}&embedded=true`
    : "";

  const chapters = [
    {
      icon: Laptop,
      title: t("chapter1Title"),
      desc: t("chapter1Desc"),
      page: 5,
      pageRange: "5–8",
    },
    {
      icon: ShieldCheck,
      title: t("chapter2Title"),
      desc: t("chapter2Desc"),
      page: 9,
      pageRange: "9–10",
    },
    {
      icon: LayoutDashboard,
      title: t("chapter3Title"),
      desc: t("chapter3Desc"),
      page: 11,
      pageRange: "11–12",
    },
    {
      icon: Settings,
      title: t("chapter4Title"),
      desc: t("chapter4Desc"),
      page: 13,
      pageRange: "13–15",
    },
    {
      icon: Briefcase,
      title: t("chapter5Title"),
      desc: t("chapter5Desc"),
      page: 16,
      pageRange: "16–17",
    },
    {
      icon: Users,
      title: t("chapter6Title"),
      desc: t("chapter6Desc"),
      page: 18,
      pageRange: "18",
    },
    {
      icon: CalendarCheck,
      title: t("chapter7Title"),
      desc: t("chapter7Desc"),
      page: 19,
      pageRange: "19–20",
    },
    {
      icon: Tv,
      title: t("chapter8Title"),
      desc: t("chapter8Desc"),
      page: 21,
      pageRange: "21–22",
    },
    {
      icon: Package,
      title: t("chapter9Title"),
      desc: t("chapter9Desc"),
      page: 23,
      pageRange: "23–24",
    },
    {
      icon: CreditCard,
      title: t("chapter10Title"),
      desc: t("chapter10Desc"),
      page: 25,
      pageRange: "25–27",
    },
    {
      icon: BarChart3,
      title: t("chapter11Title"),
      desc: t("chapter11Desc"),
      page: 28,
      pageRange: "28",
    },
    {
      icon: MessageSquareCode,
      title: t("chapter12Title"),
      desc: t("chapter12Desc"),
      page: 29,
      pageRange: "29–30",
    },
    {
      icon: Smartphone,
      title: t("chapter13Title"),
      desc: t("chapter13Desc"),
      page: 31,
      pageRange: "31–33",
    },
    {
      icon: Wifi,
      title: t("chapter14Title"),
      desc: t("chapter14Desc"),
      page: 34,
      pageRange: "34",
    },
    {
      icon: BellRing,
      title: t("chapter15Title"),
      desc: t("chapter15Desc"),
      page: 35,
      pageRange: "35–37",
    },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Header Section */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full apple-glass border-black/[0.06] dark:border-white/[0.1] text-brand-green text-xs font-semibold tracking-tight shadow-xs mb-4">
          <Sparkles className="h-3.5 w-3.5" />
          <span>{t("badge")}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[var(--text-primary)] font-[var(--font-display)] tracking-tight mb-3">
          {t("title")}
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl mx-auto">
          {t("desc")}
        </p>

        {/* Quick Action Apple Buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={pdfUrl}
            download="salondztech_user_guide.pdf"
            rel="nofollow"
            className="apple-btn-primary apple-press rounded-2xl h-11 px-6 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-lg cursor-pointer"
          >
            <Download className="h-4 w-4" />
            <span>
              {locale === "ar"
                ? "تحميل دليل Salon DZ Tech (PDF)"
                : locale === "fr"
                ? "Télécharger le guide Salon DZ Tech (PDF)"
                : "Download Salon DZ Tech Guide (PDF)"}
            </span>
          </a>

          <a
            href={pdfUrl}
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="apple-card apple-press rounded-2xl h-11 px-5 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 text-foreground cursor-pointer shadow-xs hover:border-brand-green/50"
          >
            <ExternalLink className="h-4 w-4 text-brand-green" />
            <span>
              {locale === "ar"
                ? "فتح دليل Salon DZ Tech في نافذة جديدة"
                : locale === "fr"
                ? "Ouvrir le guide Salon DZ Tech"
                : "Open Salon DZ Tech Guide"}
            </span>
          </a>

          <button
            onClick={handlePrint}
            className="apple-card apple-press rounded-2xl h-11 px-5 text-xs sm:text-sm font-semibold hidden sm:inline-flex items-center justify-center gap-2 text-foreground cursor-pointer shadow-xs hover:border-brand-green/50"
          >
            <Printer className="h-4 w-4 text-brand-green" />
            <span>{t("printPdf")}</span>
          </button>
        </div>
      </div>

      {/* Main Interactive PDF Viewer Card with macOS styling */}
      <div
        ref={containerRef}
        className={`relative transition-all duration-300 rounded-3xl apple-card apple-specular-edge shadow-2xl border border-black/[0.08] dark:border-white/[0.12] overflow-hidden ${
          isFullscreen ? "fixed inset-0 z-50 rounded-none border-none" : "mb-14"
        }`}
      >
        {/* macOS Style Titlebar Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 apple-glass border-b border-black/[0.06] dark:border-white/[0.08]">
          {/* Left: Window Controls + Document Title */}
          <div className="flex items-center gap-3">
            {/* macOS Window Controls */}
            <div className="hidden sm:flex items-center gap-1.5 me-1">
              <span className="w-3 h-3 rounded-full bg-[#FF5F56] border border-[#E0443E]/40" />
              <span className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123]/40" />
              <span className="w-3 h-3 rounded-full bg-[#27C93F] border border-[#1AAB29]/40" />
            </div>

            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-xl bg-brand-green/15 text-brand-green flex items-center justify-center font-bold shadow-xs">
                <BookOpen className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-xs sm:text-sm font-bold text-foreground leading-tight truncate max-w-[150px] sm:max-w-none">
                  salondztech Guide.pdf
                </h2>
                <span className="text-[10px] text-brand-green flex items-center gap-1 font-semibold">
                  <CheckCircle2 className="h-3 w-3 inline" /> HD Verified PDF Document
                </span>
              </div>
            </div>
          </div>

          {/* Right: Controls & Engine Selector */}
          <div className="flex items-center gap-2">
            {/* Quick Jump to PDF Table of Contents (Page 4) */}
            <button
              type="button"
              onClick={() => jumpToPdfPage(4)}
              className="px-3 py-1.5 rounded-full apple-glass apple-press border border-brand-green/30 text-brand-green text-xs font-bold hover:bg-brand-green/10 transition-colors cursor-pointer hidden md:inline-flex items-center gap-1.5"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>{t("tocQuickJump")}</span>
            </button>
            {/* Apple Segmented Control for Engine */}
            <div className="relative inline-flex p-1 rounded-full apple-glass border border-black/[0.08] dark:border-white/[0.1] shadow-xs">
              <button
                type="button"
                onClick={() => setViewerMode("native")}
                className={`relative px-3 py-1 text-xs font-bold rounded-full transition-colors cursor-pointer flex items-center gap-1.5 ${
                  viewerMode === "native"
                    ? "text-white"
                    : "text-slate-700 dark:text-slate-300 hover:text-foreground"
                }`}
                title="Native Engine"
              >
                {viewerMode === "native" && (
                  <motion.div
                    layoutId="guide-engine-pill"
                    className="absolute inset-0 apple-btn-primary rounded-full shadow-xs"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <Monitor className="h-3.5 w-3.5 relative z-10" />
                <span className="relative z-10 hidden sm:inline">Native</span>
              </button>
              <button
                type="button"
                onClick={switchToGoogleViewer}
                className={`relative px-3 py-1 text-xs font-bold rounded-full transition-colors cursor-pointer flex items-center gap-1.5 ${
                  viewerMode === "google"
                    ? "text-white"
                    : "text-slate-700 dark:text-slate-300 hover:text-foreground"
                }`}
                title="Google Docs Engine"
              >
                {viewerMode === "google" && (
                  <motion.div
                    layoutId="guide-engine-pill"
                    className="absolute inset-0 apple-btn-primary rounded-full shadow-xs"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <Globe className="h-3.5 w-3.5 relative z-10" />
                <span className="relative z-10 hidden sm:inline">Google</span>
              </button>
            </div>

            {/* Print & External Link in Apple Glass */}
            <a
              href={pdfUrl}
              target="_blank"
              rel="nofollow noopener noreferrer"
              title={t("openNewTab")}
              className="h-8 w-8 rounded-full apple-glass apple-press border border-black/[0.08] dark:border-white/[0.1] flex items-center justify-center text-foreground hover:text-brand-green transition-colors cursor-pointer"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            {/* Fullscreen Button */}
            <button
              onClick={toggleFullscreen}
              title={isFullscreen ? t("exitFullscreen") : t("fullscreen")}
              className="h-8 w-8 rounded-full apple-glass apple-press border border-black/[0.08] dark:border-white/[0.1] flex items-center justify-center text-foreground hover:text-brand-green transition-colors cursor-pointer"
            >
              {isFullscreen ? (
                <Minimize2 className="h-3.5 w-3.5" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* PDF Embedded Viewport */}
        <div
          className={`w-full bg-[#111B21] relative overflow-hidden transition-all duration-300 ${
            isFullscreen ? "h-[calc(100vh-57px)]" : "h-[600px] sm:h-[780px] lg:h-[880px]"
          }`}
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          {viewerMode === "native" ? (
            <iframe
              key={`pdf-page-${activePage}`}
              src={`${pdfUrl}#page=${activePage}&toolbar=1&navpanes=1&view=FitH`}
              className="w-full h-full border-none"
              title="salondztech PDF User Guide - Native Engine"
            />
          ) : (
            <iframe
              src={googleDocsViewerUrl || `${pdfUrl}#toolbar=1&navpanes=1`}
              className="w-full h-full border-none"
              title="salondztech PDF User Guide - Google Engine"
            />
          )}
        </div>

        {/* Bottom Bar Info with Liquid Glass */}
        <div className="px-5 py-3 apple-glass border-t border-black/[0.06] dark:border-white/[0.08] flex flex-wrap items-center justify-between text-xs text-[var(--text-secondary)] gap-2">
          <p className="text-xs font-medium">{t("mobileNotice")}</p>
          <a
            href={pdfUrl}
            download="salondztech_user_guide.pdf"
            rel="nofollow"
            className="text-brand-green font-bold hover:underline flex items-center gap-1.5 ms-auto cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            <span>
              {locale === "ar"
                ? "تحميل دليل Salon DZ Tech (PDF)"
                : locale === "fr"
                ? "Télécharger le guide Salon DZ Tech (PDF)"
                : "Download Salon DZ Tech Guide (PDF)"}
            </span>
          </a>
        </div>
      </div>

      {/* Interactive 12-Chapter Clickable TOC Grid Section */}
      <div className="mt-14 mb-14">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mb-2 font-[var(--font-display)] tracking-tight">
            {t("chaptersTitle")}
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            {t("chaptersSubtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {chapters.map((ch, idx) => {
            const Icon = ch.icon;
            const isActive = activePage === ch.page;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => jumpToPdfPage(ch.page)}
                className={`text-start apple-card apple-press apple-specular-edge group p-6 rounded-3xl border transition-all duration-300 shadow-sm hover:shadow-xl relative overflow-hidden cursor-pointer flex flex-col justify-between ${
                  isActive
                    ? "border-brand-green ring-2 ring-brand-green/25"
                    : "border-black/[0.08] dark:border-white/[0.1] hover:border-brand-green/50"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="inline-flex p-3 rounded-2xl apple-glass text-brand-green border border-brand-green/30 shadow-xs">
                      <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                    </div>
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-brand-green/10 text-brand-green border border-brand-green/25">
                      <span>{t("pageLabel")} {ch.pageRange}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)] mb-2 group-hover:text-brand-green transition-colors font-[var(--font-display)]">
                    {ch.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {ch.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Textual Quick-Start & Operations Reference (ensures 650+ crawlable words & H1/Title keyword depth) */}
      <section className="mt-14 apple-card rounded-3xl p-6 sm:p-8 border border-black/[0.08] dark:border-white/[0.1] text-start space-y-5">
        <h2 className="text-2xl sm:text-3xl font-extrabold font-[var(--font-display)] text-[var(--text-primary)]">
          {locale === "ar"
            ? "المرجع السريع لتشغيل دليل المستخدم الشامل والمصوّر لبرنامج Salon DZ Tech"
            : locale === "fr"
            ? "Référence rapide du guide utilisateur complet Salon DZ Tech"
            : "Quick Reference for the Comprehensive Salon DZ Tech User Guide"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
          <p>
            {locale === "ar"
              ? "يوفّر هذا الدليل المصوّر للمستخدم كل ما تحتاجه لتثبيت وتشغيل تطبيق صالون رقم 1 في الجزائر (Salon DZ Tech) على حاسوب ويندوز خلال أقل من 15 دقيقة. تبدأ الرحلة بإعداد اسم الصالون، ساعات العمل، الخدمات والأسعار، ثم ربط طابعة الوصولات الحرارية 58mm أو 80mm."
              : locale === "fr"
              ? "Ce guide utilisateur illustré détaille pas à pas la prise en main de Salon DZ Tech sur PC Windows en moins de 15 minutes : configuration du nom du salon, horaires, prestations, tarifs et calibrage de votre imprimante thermique 58 mm ou 80 mm."
              : "This comprehensive user guide walks barbershop and beauty salon owners through setting up Salon DZ Tech on Windows 10/11 in under 15 minutes—covering salon branding, working hours, service menus, staff commissions, and 58mm/80mm thermal receipt printers."}
          </p>
          <p>
            {locale === "ar"
              ? "يعمل البرنامج أوفلاين 100% لإدارة الكاش POS، جدول المواعيد، شاشة طابور الانتظار على التلفاز Smart TV، نقاط الولاء، حسابات ورواتب العمّال والمخزون. وفي نسخة VIP، يشرح الدليل ربط شات بوت واتساب بالباركود QR وتفعيل تطبيق الزبائن والمتابعة عن بُعد من الهاتف."
              : locale === "fr"
              ? "Le logiciel fonctionne 100% hors ligne au quotidien pour la caisse POS, l'agenda, l'écran TV de file d'attente, la fidélité, les salaires et le stock. Pour l'édition VIP, le manuel explique aussi le couplage QR WhatsApp 24h/24, le portail clients et le contrôle à distance."
              : "Daily operations run 100% offline in a local SQLite database for POS checkouts, appointments, Smart TV waiting queues, loyalty cards, payroll, and inventory. For VIP salons, the manual details WhatsApp QR pairing, the client booking portal, and real-time mobile remote access."}
          </p>
        </div>
        <div className="pt-2 flex flex-wrap items-center gap-3 text-xs font-bold">
          <Link href="/download" className="text-brand-green hover:underline">
            {locale === "ar"
              ? "تحميل النسخة التجريبية (7 أيام مجاناً) ←"
              : locale === "fr"
              ? "Télécharger l'essai gratuit 7 jours →"
              : "Download 7-Day Free Trial →"}
          </Link>
          <Link href="/tutorials" className="text-brand-green hover:underline">
            {locale === "ar"
              ? "مشاهدة سلسلة دروس الفيديو ←"
              : locale === "fr"
              ? "Voir les tutoriels vidéo →"
              : "Watch Video Tutorials →"}
          </Link>
          <Link href="/support" className="text-brand-green hover:underline">
            {locale === "ar"
              ? "الدعم الفني المباشر ←"
              : locale === "fr"
              ? "Support technique →"
              : "Technical Support →"}
          </Link>
        </div>
      </section>

      {/* Back to Home CTA */}
      <div className="text-center mt-10">
        <Button
          variant="outline"
          className="apple-card apple-press font-bold px-8 h-12 rounded-2xl text-sm border-black/[0.08] dark:border-white/[0.1] hover:border-brand-green/50 text-foreground cursor-pointer inline-flex items-center gap-2"
          asChild
        >
          <Link href="/">
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
            <span>{t("backHome")}</span>
          </Link>
        </Button>
      </div>
    </div>
  );
}
