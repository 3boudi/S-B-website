"use client";

import { useState, useRef } from "react";
import { Link } from "@/i18n/routing";
import {
  BookOpen,
  Download,
  Printer,
  ExternalLink,
  Maximize2,
  Minimize2,
  ArrowLeft,
  Monitor,
  Globe,
  CheckCircle2,
  ArrowUpRight,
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
} from "lucide-react";
import {
  NAILS_CONTENT,
  NAILS_GUIDE_PDF_URL,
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

export default function NailsGuidePdfViewer({
  locale,
}: {
  locale: NailsLocale;
}) {
  const c = NAILS_CONTENT[locale];
  const g = c.guideSection;
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [viewerMode, setViewerMode] = useState<"native" | "google">("native");
  const [activePage, setActivePage] = useState<number>(1);
  const [fullDomainUrl, setFullDomainUrl] = useState<string>("");
  const containerRef = useRef<HTMLDivElement>(null);

  const switchToGoogle = () => {
    if (typeof window !== "undefined") {
      setFullDomainUrl(`${window.location.origin}${NAILS_GUIDE_PDF_URL}`);
    }
    setViewerMode("google");
  };

  const jumpToPage = (pageNum: number) => {
    setViewerMode("native");
    setActivePage(pageNum);
    containerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const toggleFullscreen = () => {
    if (!isFullscreen) {
      if (containerRef.current?.requestFullscreen) {
        containerRef.current
          .requestFullscreen()
          .catch(() => setIsFullscreen(true));
      } else {
        setIsFullscreen(true);
      }
    } else if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => setIsFullscreen(false));
    } else {
      setIsFullscreen(false);
    }
  };

  const googleDocsUrl = fullDomainUrl
    ? `https://docs.google.com/gview?url=${encodeURIComponent(fullDomainUrl)}&embedded=true`
    : "";

  return (
    <div
      dir={c.dir}
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6"
    >
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FDF2F7] dark:bg-[#24141E] border border-[#F3A8C6]/70 dark:border-[#D9468F]/40 text-[#BE2E76] dark:text-[#F3A8C6] text-xs font-bold mb-4">
          <BookOpen className="h-3.5 w-3.5" />
          <span>{g.badge}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0E0E0E] dark:text-white tracking-tight mb-3">
          {g.title}
        </h1>

        <p className="text-sm sm:text-base text-[#555250] dark:text-zinc-400 leading-relaxed max-w-2xl mx-auto">
          {g.desc}
        </p>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={NAILS_GUIDE_PDF_URL}
            download="nails-dz-tech-user-guide.pdf"
            rel="nofollow"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 rounded-2xl bg-[#D9468F] hover:bg-[#BE2E76] text-white text-xs sm:text-sm font-bold shadow-md shadow-[#D9468F]/25 transition-colors cursor-pointer"
          >
            <Download className="h-4 w-4" />
            <span>
              {locale === "ar"
                ? "تحميل دليل Nails DZ Tech (PDF)"
                : locale === "fr"
                ? "Télécharger le guide Nails DZ Tech (PDF)"
                : "Download Nails DZ Tech Guide (PDF)"}
            </span>
          </a>

          <a
            href={NAILS_GUIDE_PDF_URL}
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-2xl bg-white dark:bg-[#19141C] border border-[#EAE7E4] dark:border-white/15 hover:border-[#D9468F] text-[#0E0E0E] dark:text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
          >
            <ExternalLink className="h-4 w-4 text-[#D9468F]" />
            <span>
              {locale === "ar"
                ? "فتح دليل Nails DZ Tech في نافذة جديدة"
                : locale === "fr"
                ? "Ouvrir le guide Nails DZ Tech"
                : "Open Nails DZ Tech Guide"}
            </span>
          </a>

          <button
            type="button"
            onClick={() => window.open(NAILS_GUIDE_PDF_URL, "_blank")}
            className="hidden sm:inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-2xl bg-white dark:bg-[#19141C] border border-[#EAE7E4] dark:border-white/15 hover:border-[#D9468F] text-[#0E0E0E] dark:text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
          >
            <Printer className="h-4 w-4 text-[#D9468F]" />
            <span>{g.printPdf}</span>
          </button>
        </div>
      </div>

      {/* PDF Viewer Card */}
      <div
        ref={containerRef}
        className={`relative rounded-3xl bg-white dark:bg-[#141017] border border-[#F3A8C6]/60 dark:border-[#D9468F]/35 shadow-2xl overflow-hidden ${
          isFullscreen ? "fixed inset-0 z-50 rounded-none border-none" : "mb-14"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-[#FDF2F7] dark:bg-[#1E1219] border-b border-[#F3A8C6]/50 dark:border-white/10">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-xl bg-[#D9468F]/15 text-[#D9468F] flex items-center justify-center">
              <BookOpen className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E0E0E] dark:text-white leading-tight">
                nails-guide.pdf
              </h2>
              <span className="text-[10px] text-[#BE2E76] dark:text-[#F3A8C6] flex items-center gap-1 font-bold">
                <CheckCircle2 className="h-3 w-3 inline" /> Pink &amp; White Official Guide
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => jumpToPage(4)}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-[#24141E] border border-[#E589AE]/60 text-[#BE2E76] dark:text-[#F3A8C6] text-xs font-bold hover:bg-[#D9468F] hover:text-white transition-colors cursor-pointer"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>{g.tocQuickJump}</span>
            </button>

            <div className="inline-flex p-1 rounded-full bg-white dark:bg-[#141017] border border-[#EAE7E4] dark:border-white/10">
              <button
                type="button"
                onClick={() => setViewerMode("native")}
                className={`px-3 py-1 text-xs font-bold rounded-full flex items-center gap-1.5 transition-colors cursor-pointer ${
                  viewerMode === "native"
                    ? "bg-[#D9468F] text-white"
                    : "text-[#555250] dark:text-zinc-300"
                }`}
              >
                <Monitor className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Native</span>
              </button>
              <button
                type="button"
                onClick={switchToGoogle}
                className={`px-3 py-1 text-xs font-bold rounded-full flex items-center gap-1.5 transition-colors cursor-pointer ${
                  viewerMode === "google"
                    ? "bg-[#D9468F] text-white"
                    : "text-[#555250] dark:text-zinc-300"
                }`}
              >
                <Globe className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Google</span>
              </button>
            </div>

            <button
              type="button"
              onClick={toggleFullscreen}
              title={isFullscreen ? g.exitFullscreen : g.fullscreen}
              className="h-8 w-8 rounded-full bg-white dark:bg-[#141017] border border-[#EAE7E4] dark:border-white/10 flex items-center justify-center text-[#0E0E0E] dark:text-white hover:text-[#D9468F] transition-colors cursor-pointer"
            >
              {isFullscreen ? (
                <Minimize2 className="h-3.5 w-3.5" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>

        <div
          className={`w-full bg-[#1C141A] relative overflow-hidden ${
            isFullscreen ? "h-[calc(100vh-57px)]" : "h-[600px] sm:h-[780px] lg:h-[880px]"
          }`}
        >
          {viewerMode === "native" ? (
            <iframe
              key={`nails-pdf-page-${activePage}`}
              src={`${NAILS_GUIDE_PDF_URL}#page=${activePage}&toolbar=1&navpanes=1&view=FitH`}
              className="w-full h-full border-none"
              title="Nails DZ Tech User Guide PDF"
            />
          ) : (
            <iframe
              src={googleDocsUrl || `${NAILS_GUIDE_PDF_URL}#toolbar=1`}
              className="w-full h-full border-none"
              title="Nails DZ Tech User Guide PDF (Google Viewer)"
            />
          )}
        </div>

        <div className="px-5 py-3 bg-[#FDF2F7] dark:bg-[#1E1219] border-t border-[#F3A8C6]/40 dark:border-white/10 flex flex-wrap items-center justify-between text-xs text-[#555250] dark:text-zinc-300 gap-2">
          <p className="font-medium">{g.mobileNotice}</p>
          <a
            href={NAILS_GUIDE_PDF_URL}
            download="nails-dz-tech-user-guide.pdf"
            rel="nofollow"
            className="text-[#BE2E76] dark:text-[#F3A8C6] font-extrabold hover:underline flex items-center gap-1.5 ms-auto"
          >
            <Download className="h-3.5 w-3.5" />
            <span>
              {locale === "ar"
                ? "تحميل دليل Nails DZ Tech (PDF)"
                : locale === "fr"
                ? "Télécharger le guide Nails DZ Tech (PDF)"
                : "Download Nails DZ Tech Guide (PDF)"}
            </span>
          </a>
        </div>
      </div>

      {/* Clickable 10-Chapter TOC Grid */}
      <div className="mt-12 mb-12">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0E0E0E] dark:text-white mb-2">
            {g.chaptersTitle}
          </h2>
          <p className="text-xs sm:text-sm text-[#555250] dark:text-zinc-400">
            {g.chaptersSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {g.chapters.map((ch) => {
            const Icon = ICON_MAP[ch.icon];
            const isActive = activePage === ch.page;
            return (
              <button
                key={ch.title}
                type="button"
                onClick={() => jumpToPage(ch.page)}
                className={`text-start p-6 rounded-3xl bg-white dark:bg-[#141017] border transition-all cursor-pointer flex flex-col justify-between ${
                  isActive
                    ? "border-[#D9468F] ring-2 ring-[#D9468F]/20 shadow-md"
                    : "border-[#EAE7E4] dark:border-white/10 hover:border-[#D9468F]/60 shadow-2xs"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="inline-flex p-3 rounded-2xl bg-[#FDF2F7] dark:bg-[#24141E] text-[#D9468F] border border-[#F3A8C6]/60">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-[#FDF2F7] dark:bg-[#24141E] text-[#BE2E76] dark:text-[#F3A8C6] border border-[#F3A8C6]/60">
                      <span>
                        {g.pageLabel} {ch.pageRange}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <h3 className="text-base font-extrabold text-[#0E0E0E] dark:text-white mb-2">
                    {ch.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#555250] dark:text-zinc-400 leading-relaxed">
                    {ch.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Written Operations Reference for Nails DZ Tech (lifts page past 650+ words with full H1/Title keywords) */}
      <section className="mt-12 rounded-3xl bg-white dark:bg-[#141017] border border-[#F3A8C6]/55 dark:border-[#D9468F]/30 p-6 sm:p-8 text-start space-y-5 shadow-2xs">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0E0E0E] dark:text-white">
          {locale === "ar"
            ? "دليل التشغيل اليومي السريع لنظام Nails DZ Tech في الجزائر"
            : locale === "fr"
            ? "Manuel pratique quotidien du logiciel Nails DZ Tech en Algérie"
            : "Complete Daily Operations Reference for Nails DZ Tech"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-[#555250] dark:text-zinc-300 leading-relaxed">
          <p>
            {locale === "ar"
              ? "يشرح دليل مستخدم Nails DZ Tech خطوة بخطوة كيفية إدارة تجارة Press-on Nails ومستحضرات التجميل بالجملة والتجزئة على حاسوب ويندوز أوفلاين 100%. تبدأ بإدخال كتالوج المنتجات والأطوال والألوان، تتبّع مخزون الكبسولات وقارورات طلاء Vernis UV، وتفعيل تنبيهات انخفاض المخزون مع مسح الباركود."
              : locale === "fr"
              ? "Ce manuel complet Nails DZ Tech explique chaque étape pour gérer votre activité Press-on Nails et cosmétiques en gros ou détail 100% hors ligne sur Windows : catalogue produits, suivi des capsules et flacons Vernis UV, scan code-barres et alertes automatiques de stock bas."
              : "This complete Nails DZ Tech user guide walks nail studios and press-on nails wholesalers through 100% offline Windows management: product catalogs, capsule and UV gel polish tracking, barcode scanning, and automated low-stock threshold alerts."}
          </p>
          <p>
            {locale === "ar"
              ? "يتناول الدليل أيضاً دورة الطلبيات المكوّنة من 5 مراحل، طباعة ملصقات الشحن الاحترافية لكافة الـ 58 ولاية في الجزائر، المحاسبة الثنائية ومتابعة الأقساط والموردين، بالإضافة إلى النسخ الاحتياطي المحلي لملف قاعدة البيانات (.db) والتحديث التلقائي الصامت. تتوفر تجربة مجانية 7 أيام قبل الرخصة الدائمة (28,000 دج كاش أو 3 دفعات × 11,000 دج)."
              : locale === "fr"
              ? "Le manuel couvre également le workflow commandes en 5 étapes, l'impression d'étiquettes d'expédition pour les 58 wilayas d'Algérie, la comptabilité double et les échéances fournisseurs, ainsi que la sauvegarde locale (.db). Essai gratuit 7 jours avant la licence à vie (28 000 DA ou 3 × 11 000 DA)."
              : "The guide also details the 5-stage order lifecycle, thermal shipping labels for all 58 Algerian wilayas, dual accounting with installment tracking, and one-click local SQLite (.db) backups—backed by a 7-day free trial and one-time lifetime license (28,000 DZD or 3 × 11,000 DZD)."}
          </p>
        </div>
        <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-bold text-[#BE2E76] dark:text-[#F3A8C6]">
          <Link href="/nails#nails-pricing" className="hover:underline">
            {locale === "ar"
              ? "عرض أسعار Nails DZ Tech وشروط الدفع ←"
              : locale === "fr"
              ? "Voir les tarifs Nails DZ Tech →"
              : "View Nails DZ Tech Lifetime Pricing →"}
          </Link>
          <Link href="/download" className="hover:underline">
            {locale === "ar"
              ? "صفحة تحميل جميع برامج Salon DZ Tech ←"
              : locale === "fr"
              ? "Page de téléchargement Salon DZ Tech →"
              : "All Salon DZ Tech Downloads →"}
          </Link>
        </div>
      </section>

      {/* Bottom Navigation */}
      <div className="flex flex-wrap items-center justify-center gap-3 mt-10">
        <Link
          href="/nails"
          className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-2xl bg-[#D9468F] hover:bg-[#BE2E76] text-white font-bold text-sm transition-colors"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
          <span>{g.backToNails}</span>
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-2xl bg-white dark:bg-[#19141C] border border-[#EAE7E4] dark:border-white/15 hover:border-[#D9468F] text-[#0E0E0E] dark:text-white font-bold text-sm transition-colors"
        >
          <span>{g.backHome}</span>
        </Link>
      </div>
    </div>
  );
}
