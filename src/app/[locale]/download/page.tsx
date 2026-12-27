import type { Metadata } from "next";
import { NextIntlClientProvider, useTranslations } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ShymessDownloadSection from "@/components/sections/ShymessDownloadSection";
import { NAILS_DOWNLOAD_URL } from "@/data/nailsApp";
import { buildLocalizedMetadata, normalizeLocale, SITE_URL, type SiteLocale } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/structuredData";
import { LAYOUT_NAMESPACES, pickMessages } from "@/lib/i18nNamespaces";
import { Button } from "@/components/ui/button";
import {
  Download,
  Sparkles,
  ShieldCheck,
  AlertCircle,
  Laptop,
  BookOpen,
  Smartphone,
  Clock,
  ArrowUpRight,
  Package,
} from "lucide-react";
import Image from "next/image";
import { Link } from "@/i18n/routing";

const MICROSOFT_STORE_URL = "";

const DOWNLOAD_META = {
  ar: {
    title: "تحميل Salon DZ Tech و Nails DZ Tech (تجربة 7 أيام مجاناً)",
    description:
      "حمّل تطبيق صالون رقم 1 في الجزائر (Salon DZ Tech VIP و Standard) وتطبيق Nails DZ Tech لويندوز مع تجربة مجانية كاملة لمدة 7 أيام.",
    crumb: "تحميل التطبيق",
    homeCrumb: "الرئيسية",
  },
  fr: {
    title: "Télécharger Salon DZ Tech & Nails DZ Tech (Essai 7 jours)",
    description:
      "Téléchargez l'application salon N°1 en Algérie (Salon DZ Tech VIP et Standard) ainsi que Nails DZ Tech pour Windows avec essai gratuit 7 jours.",
    crumb: "Télécharger",
    homeCrumb: "Accueil",
  },
  en: {
    title: "Download Salon DZ Tech & Nails DZ Tech (7-Day Free Trial)",
    description:
      "Download Algeria's #1 salon management software (Salon DZ Tech VIP & Standard) and Nails DZ Tech for Windows 10/11 with a full 7-day free trial.",
    crumb: "Download",
    homeCrumb: "Home",
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const meta = DOWNLOAD_META[locale];
  return buildLocalizedMetadata({
    locale,
    pathname: "/download",
    title: meta.title,
    description: meta.description,
  });
}

export default async function DownloadPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  setRequestLocale(locale);
  const allMessages = await getMessages();
  const pageMessages = pickMessages(allMessages, [
    ...LAYOUT_NAMESPACES,
    "downloadPage",
  ]);
  const meta = DOWNLOAD_META[locale];
  const breadcrumb = buildBreadcrumbSchema([
    { name: meta.homeCrumb, url: `${SITE_URL}/${locale}` },
    { name: meta.crumb, url: `${SITE_URL}/${locale}/download` },
  ]);

  return (
    <NextIntlClientProvider locale={locale} messages={pageMessages}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <Navbar />
      <main className="relative min-h-screen pt-24 sm:pt-28 pb-16 z-10">
        <DownloadContent locale={locale} />
      </main>
      <Footer />
    </NextIntlClientProvider>
  );
}

const INSTALL_SPECS: Record<
  SiteLocale,
  {
    heading: string;
    intro: string;
    reqsTitle: string;
    reqs: string[];
    stepsTitle: string;
    steps: Array<{ title: string; detail: string }>;
    pricingHeading: string;
    pricingBody: string;
    fullPricingCta: string;
  }
> = {
  ar: {
    heading: "متطلبات التشغيل وتثبيت برنامج Salon DZ Tech على ويندوز",
    intro:
      "تعمل نسخ برنامج salondztech (Salon DZ Tech Standard و VIP) وتطبيق Nails DZ Tech محلياً 100% على حواسيب ويندوز في الجزائر دون خادم خارجي، وتستغرق عملية التثبيت أقل من دقيقتين.",
    reqsTitle: "متطلبات الحاسوب المدعومة",
    reqs: [
      "نظام التشغيل: Windows 10 أو Windows 11 (نواة 64-bit) على أي حاسوب مكتبي أو محمول.",
      "الذاكرة والتخزين: 4 جيجابايت RAM و 250 ميجابايت مساحة حرة مع قاعدة SQLite مدمجة.",
      "الطابعات والشاشات: دعم طابعات الوصولات الحرارية 58mm و 80mm، طابعات A4، وشاشات Smart TV عبر Wi-Fi أو HDMI.",
      "الاتصال: يعمل الكاش والمواعيد والطابور أوفلاين، ويُستخدم الإنترنت فقط لتفعيل الكود وبوت واتساب والمتابعة عن بُعد.",
    ],
    stepsTitle: "خطوات بدء التجربة المجانية لمدة 7 أيام",
    steps: [
      {
        title: "1. اختر النسخة وحمّل المثبّت الرسمي (.exe)",
        detail:
          "حمّل Salon DZ Tech VIP للصالونات التي تريد بوت واتساب وتطبيق الزبائن، أو نسخة Standard للصالونات الخفيفة حتى 5 عمال، أو Nails DZ Tech لمتاجر الأظافر.",
      },
      {
        title: "2. التثبيت الآمن وتشغيل التجربة فوراً",
        detail:
          "افتح ملف التثبيت واتبع الخطوات السريعة؛ في حال ظهور نافذة Windows SmartScreen اضغط «معلومات إضافية» ثم «تشغيل على أي حال» لتبدأ تجربتك الكاملة لـ 7 أيام مجاناً.",
      },
      {
        title: "3. التفعيل الفوري بعد التجربة عبر واتساب",
        detail:
          "بعد التأكد من ملاءمة البرنامج لصالونك، اختر باقتك وسدّد عبر BaridiMob أو CCP أو Visa لاستلام كود التفعيل مباشرة عبر واتساب 0660 99 67 54 دون فقدان أي بيانات أدخلتها.",
      },
    ],
    pricingHeading: "نظرة سريعة على باقات التفعيل",
    pricingBody:
      "تبدأ نسخة Salon DZ Tech Standard من 1,500 دج/شهر (أو 10,990 دج/سنة أو 31,000 دج مدى الحياة)، ونسخة VIP من 2,000 دج/شهر (أو 13,990 دج/سنة)، بينما يتوفر Nails DZ Tech برخصة دائمة 28,000 دج أو 3 دفعات × 11,000 دج.",
    fullPricingCta: "مقارنة جميع الباقات والأسعار بالتفصيل",
  },
  fr: {
    heading: "Configuration requise et installation de Salon DZ Tech sur Windows",
    intro:
      "Les logiciels salondztech (Salon DZ Tech Standard et VIP) ainsi que Nails DZ Tech tournent 100% en local sur PC Windows en Algérie avec une installation guidée en moins de 2 minutes.",
    reqsTitle: "Configuration PC recommandée",
    reqs: [
      "Système : Windows 10 ou Windows 11 (64 bits) sur ordinateur portable ou fixe.",
      "Mémoire et disque : 4 Go de RAM et 250 Mo d'espace libre avec base SQLite locale intégrée.",
      "Périphériques : imprimantes thermiques 58 mm / 80 mm, imprimantes A4 et Smart TV (Wi-Fi ou HDMI).",
      "Connexion : caisse, rendez-vous et file TV 100% hors ligne ; internet requis uniquement pour l'activation, WhatsApp et l'accès mobile.",
    ],
    stepsTitle: "Démarrer votre essai gratuit de 7 jours en 3 étapes",
    steps: [
      {
        title: "1. Téléchargez l'installateur Windows officiel (.exe)",
        detail:
          "Choisissez Salon DZ Tech VIP pour le chatbot WhatsApp et l'application clients, Standard pour une gestion légère jusqu'à 5 employés, ou Nails DZ Tech pour les boutiques d'onglerie.",
      },
      {
        title: "2. Installez et testez avec vos vraies données",
        detail:
          "Lancez le fichier .exe sur votre PC. Si Windows SmartScreen s'affiche, cliquez sur « Informations complémentaires » puis « Exécuter quand même » pour ouvrir vos 7 jours gratuits.",
      },
      {
        title: "3. Activez votre licence en 2 minutes sans perte de données",
        detail:
          "Une fois convaincu, réglez par BaridiMob, CCP ou Visa et recevez votre code d'activation instantané sur WhatsApp (0660 99 67 54) tout en conservant 100% de vos données saisies.",
      },
    ],
    pricingHeading: "Aperçu rapide des formules d'activation",
    pricingBody:
      "Salon DZ Tech Standard démarre à 1 500 DA/mois (10 990 DA/an ou 31 000 DA à vie), Salon DZ Tech VIP à 2 000 DA/mois (13 990 DA/an), et Nails DZ Tech est proposé à 28 000 DA à vie ou en 3 tranches de 11 000 DA.",
    fullPricingCta: "Voir le comparatif complet des tarifs",
  },
  en: {
    heading: "Windows System Requirements & Installation Guide for Salon DZ Tech",
    intro:
      "All salondztech desktop apps (Salon DZ Tech Standard, VIP, and Nails DZ Tech) run 100% locally on Windows PCs across Algeria with a clean guided setup taking under 2 minutes.",
    reqsTitle: "Supported Hardware & System Specs",
    reqs: [
      "Operating System: Windows 10 or Windows 11 (64-bit) on any desktop or laptop computer.",
      "Memory & Storage: 4 GB RAM and 250 MB free disk space powered by an embedded local SQLite database.",
      "Hardware Support: 58mm & 80mm thermal receipt printers, A4 printers, barcode scanners, and Wi-Fi / HDMI Lounge TV displays.",
      "Connectivity: POS, appointments, and queue run offline; internet is only needed for code activation, WhatsApp AI, and mobile remote access.",
    ],
    stepsTitle: "Start Your Full 7-Day Free Trial in 3 Steps",
    steps: [
      {
        title: "1. Download the official Windows installer (.exe)",
        detail:
          "Pick Salon DZ Tech VIP for WhatsApp automation and the client booking portal, Standard for compact offline salons up to 5 workers, or Nails DZ Tech for nail studios.",
      },
      {
        title: "2. Install and test with live salon data",
        detail:
          "Run the setup file on your salon PC. If Windows SmartScreen appears, click 'More info' then 'Run anyway' to unlock all features free for 7 full days.",
      },
      {
        title: "3. Activate seamlessly via BaridiMob, CCP, or Visa",
        detail:
          "When ready, pay locally and receive your activation code immediately via WhatsApp (+213 660 99 67 54) while keeping 100% of the services and clients you already created.",
      },
    ],
    pricingHeading: "Quick Licensing Summary",
    pricingBody:
      "Salon DZ Tech Standard starts at 1,500 DZD/mo (10,990 DZD/yr or 31,000 DZD lifetime), VIP starts at 2,000 DZD/mo (13,990 DZD/yr), and Nails DZ Tech offers a 28,000 DZD lifetime license or 3 × 11,000 DZD installments.",
    fullPricingCta: "Compare Full Pricing & Features",
  },
};

function DownloadContent({ locale }: { locale: SiteLocale }) {
  const t = useTranslations("downloadPage");
  const specs = INSTALL_SPECS[locale];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-6">
      {/* Radial emerald atmospheric glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-96 pointer-events-none -z-10"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(37,211,102,0.16) 0%, transparent 70%)",
        }}
      />

      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full apple-glass border-black/[0.06] dark:border-white/[0.1] text-brand-green text-xs font-semibold tracking-tight shadow-xs mb-4">
          <Download className="h-3.5 w-3.5" />
          <span>DZ Tech Software Hub</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-[var(--font-display)] text-[var(--text-primary)] mb-3">
          {t("title")}
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl mx-auto">
          {t("subtitle")}
        </p>
      </div>

      {/* Recommendation Notice */}
      <div className="max-w-3xl mx-auto mb-14 p-4 rounded-2xl apple-card border border-amber-500/30 text-amber-700 dark:text-amber-300 text-xs sm:text-sm font-semibold flex items-center justify-center gap-3 text-center shadow-xs">
        <AlertCircle className="h-5 w-5 text-amber-500 shrink-0" />
        <p>{t("androidNote")}</p>
      </div>

      {/* ===================================================================== */}
      {/* 1. SALON DZ TECH (WINDOWS DESKTOP: VIP PRO + CORE STANDARD)           */}
      {/* ===================================================================== */}
      <section id="salon-dz-tech" className="mb-16">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 sm:mb-8">
          <div className="flex items-center gap-3 p-3 rounded-2xl apple-glass border border-black/[0.06] dark:border-white/[0.08] shadow-xs px-4 sm:px-5">
            <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl apple-card p-1.5 flex items-center justify-center shadow-xs shrink-0">
              <Image
                src="/icons8-windows-11-480.png"
                alt="Windows 11"
                width={40}
                height={40}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-brand-green">
                {t("salonSectionBadge")}
              </span>
              <h2 className="text-base sm:text-xl font-extrabold font-[var(--font-display)] text-foreground leading-snug">
                {t("salonSectionTitle")} — {t("windowsSectionTitle")}
              </h2>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-md">
            {t("salonSectionSubtitle")}
          </p>
        </div>

        <div className="grid gap-5 sm:gap-8 md:grid-cols-2 max-w-5xl mx-auto items-stretch">
          {/* VIP Card */}
          <div className="apple-card apple-specular-edge p-6 sm:p-8 rounded-3xl relative overflow-hidden group shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-brand-green/60 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full apple-glass text-[10px] text-brand-green font-bold tracking-wider uppercase border border-brand-green/20">
                  <Laptop className="h-3 w-3" />
                  <span>VIP PRO EDITION</span>
                </span>
                <div className="bg-gradient-to-r from-emerald-600 via-[#25d366] to-emerald-600 text-white text-[10px] font-extrabold uppercase px-3 py-1 rounded-full tracking-wider flex items-center gap-1 shadow-md shadow-brand-green/25">
                  <Sparkles className="h-3 w-3 fill-current" />
                  <span>Recommended</span>
                </div>
              </div>

              <div className="flex items-center gap-3.5 mb-3">
                <div className="w-12 h-12 rounded-2xl overflow-hidden shrink-0 border border-brand-green/30 shadow-sm bg-white">
                  <Image
                    src="/logo.png"
                    alt="Salon DZ Tech VIP"
                    width={48}
                    height={48}
                    className="w-full h-full object-contain"
                  />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold font-[var(--font-display)] text-foreground leading-tight">
                  {t("vipTitle")}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mb-8">
                {t("vipDesc")}
              </p>
            </div>

            <WindowsDownloadSection
              exeUrl={t("downloadLinkVip")}
              ctaText={t("vipCta")}
              variant="default"
            />
          </div>

          {/* Standard Card */}
          <div className="apple-card apple-specular-edge p-6 sm:p-8 rounded-3xl relative overflow-hidden group shadow-md hover:shadow-xl transition-all duration-300 border border-black/[0.08] dark:border-white/[0.1] hover:border-brand-green/40 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full apple-glass text-[10px] text-[var(--text-muted)] font-bold tracking-wider uppercase border border-black/[0.06] dark:border-white/[0.08]">
                  <ShieldCheck className="h-3 w-3" />
                  <span>CORE STANDARD</span>
                </span>
              </div>

              <div className="flex items-center gap-3.5 mb-3">
                <div className="w-12 h-12 rounded-2xl overflow-hidden shrink-0 border border-black/[0.08] dark:border-white/[0.15] shadow-sm bg-white">
                  <Image
                    src="/logo-standard.png"
                    alt="Salon DZ Tech Standard"
                    width={48}
                    height={48}
                    className="w-full h-full object-contain"
                  />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold font-[var(--font-display)] text-foreground leading-tight">
                  {t("standardTitle")}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mb-8">
                {t("standardDesc")}
              </p>
            </div>

            <WindowsDownloadSection
              exeUrl={t("downloadLinkStandard")}
              ctaText={t("standardCta")}
              variant="outline"
            />
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 2. NAILS DZ TECH (PRIMARY FLAGSHIP COMPANION BESIDE SALON DZ TECH)    */}
      {/* ===================================================================== */}
      <section id="nails-dz-tech" className="mb-16">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full apple-glass border border-pink-500/25 text-pink-600 dark:text-pink-400 text-[11px] font-bold uppercase tracking-wider">
              <Laptop className="w-3.5 h-3.5" />
              <span>{t("nailsSectionBadge")}</span>
            </span>
          </div>

          <div className="apple-card apple-specular-edge overflow-hidden rounded-3xl p-6 sm:p-9 shadow-xl relative border-2 border-pink-500/35 hover:border-pink-500/55 transition-all duration-300">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-7">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border border-pink-500/30 p-2 flex items-center justify-center shrink-0 shadow-sm bg-white">
                  <Image
                    src="/images/nails/icon.png"
                    alt="Nails DZ Tech"
                    width={64}
                    height={64}
                    className="w-full h-full object-contain rounded-xl"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center px-3 py-0.5 rounded-full bg-pink-500/15 text-pink-600 dark:text-pink-400 text-[10px] font-extrabold uppercase tracking-wider">
                      {t("nailsBadge")}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-pink-600 text-white text-[10px] font-black tracking-wider shadow-xs">
                      {t("nailsVersionBadge")}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold font-[var(--font-display)] text-foreground leading-tight">
                    {t("nailsTitle")}{" "}
                    <span className="text-sm sm:text-base font-semibold text-pink-600 dark:text-pink-400">
                      — {t("nailsSubtitle")}
                    </span>
                  </h2>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-2xl leading-relaxed">
                    {t("nailsDesc")}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 shrink-0 lg:min-w-[260px]">
                <Button
                  asChild
                  className="bg-pink-600 hover:bg-pink-500 text-white apple-press font-bold px-5 h-12 rounded-2xl shadow-lg shadow-pink-500/25"
                >
                  <a
                    href={NAILS_DOWNLOAD_URL}
                    download="nailsdztech-setup.exe"
                    rel="nofollow noopener noreferrer"
                    className="flex items-center justify-center gap-2"
                  >
                    <Download className="w-4 h-4 shrink-0" />
                    <span>{t("nailsDirectDownloadCta")}</span>
                  </a>
                </Button>

                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant="outline"
                    asChild
                    className="border-pink-500/30 text-pink-600 dark:text-pink-400 hover:bg-pink-500/10 font-bold h-10 rounded-2xl text-xs"
                  >
                    <Link href="/nails" className="flex items-center justify-center gap-1">
                      <span>{t("nailsCta")}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    asChild
                    className="border-black/[0.08] dark:border-white/[0.12] hover:border-pink-500/30 text-foreground font-bold h-10 rounded-2xl text-xs"
                  >
                    <Link href="/nails/guide" className="flex items-center justify-center gap-1">
                      <BookOpen className="w-3.5 h-3.5 shrink-0 text-pink-600 dark:text-pink-400" />
                      <span>{t("nailsGuideCta")}</span>
                    </Link>
                  </Button>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-black/[0.06] dark:border-white/[0.08] text-[11px] font-mono text-[var(--text-muted)]">
              {t("nailsMetaNote")}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 3. COSMETIC DZ TECH (SOON) & 4. SALON DZ MOB (SOON - MOBILE APP)      */}
      {/* ===================================================================== */}
      <section id="upcoming-apps" className="mb-20">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                <Clock className="w-3.5 h-3.5 text-brand-green" />
                <span>{t("upcomingSectionBadge")}</span>
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold font-[var(--font-display)] text-foreground">
                {t("upcomingSectionTitle")}
              </h2>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 items-stretch">
            {/* 3. Cosmetic DZ Tech (Soon) */}
            <article
              id="cosmetic-dz-tech"
              className="apple-card apple-specular-edge rounded-3xl border border-amber-500/25 p-6 sm:p-8 shadow-md flex flex-col justify-between relative overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                    {t("cosmeticSectionBadge")}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/25 text-[11px] font-extrabold uppercase tracking-wider">
                    <Clock className="w-3 h-3" />
                    <span>{t("cosmeticBadge")}</span>
                  </span>
                </div>

                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-center shrink-0 text-amber-600 dark:text-amber-400">
                    <Package className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-extrabold font-[var(--font-display)] text-foreground">
                      {t("cosmeticTitle")}
                    </h3>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mb-6">
                  {t("cosmeticDesc")}
                </p>
              </div>

              <div className="text-[11px] text-[var(--text-muted)] font-semibold apple-glass px-4 py-2.5 rounded-xl border border-black/[0.06] dark:border-white/[0.08]">
                {t("cosmeticNote")}
              </div>
            </article>

            {/* 4. Salon DZ Mob (Soon — Mobile App) */}
            <article
              id="salon-dz-mob"
              className="apple-card apple-specular-edge rounded-3xl border border-emerald-500/25 p-6 sm:p-8 shadow-md flex flex-col justify-between relative overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-brand-green">
                    {t("salonMobSectionBadge")}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 text-[11px] font-extrabold uppercase tracking-wider">
                    <Clock className="w-3 h-3" />
                    <span>{t("salonMobBadge")}</span>
                  </span>
                </div>

                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center shrink-0 text-brand-green">
                    <Smartphone className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-extrabold font-[var(--font-display)] text-foreground leading-tight">
                      {t("salonMobTitle")}
                    </h3>
                    <span className="text-xs font-semibold text-brand-green">
                      {t("salonMobSubtitle")}
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mb-6">
                  {t("salonMobDesc")}
                </p>
              </div>

              <div className="text-[11px] text-[var(--text-muted)] font-semibold apple-glass px-4 py-2.5 rounded-xl border border-black/[0.06] dark:border-white/[0.08]">
                {t("salonMobNote")}
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 5. SYSTEM REQUIREMENTS, INSTALLATION GUIDE & LICENSING SUMMARY        */}
      {/* ===================================================================== */}
      <section id="download-specs" className="max-w-5xl mx-auto my-16 space-y-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold font-[var(--font-display)] text-foreground">
            {specs.heading}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {specs.intro}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="apple-card rounded-3xl p-6 sm:p-7 border border-black/[0.08] dark:border-white/[0.1] text-start space-y-4">
            <h3 className="text-lg font-extrabold font-[var(--font-display)] text-foreground">
              {specs.reqsTitle}
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              {specs.reqs.map((req) => (
                <li key={req} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-green shrink-0"
                  />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="apple-card rounded-3xl p-6 sm:p-7 border border-black/[0.08] dark:border-white/[0.1] text-start space-y-4">
            <h3 className="text-lg font-extrabold font-[var(--font-display)] text-foreground">
              {specs.stepsTitle}
            </h3>
            <div className="space-y-3.5">
              {specs.steps.map((step) => (
                <div key={step.title}>
                  <p className="text-xs sm:text-sm font-bold text-foreground">
                    {step.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--text-secondary)] leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="apple-card rounded-3xl p-6 sm:p-8 border border-brand-green/30 text-center space-y-4">
          <h3 className="text-xl font-extrabold font-[var(--font-display)] text-foreground">
            {specs.pricingHeading}
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-3xl mx-auto leading-relaxed">
            {specs.pricingBody}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Link
              href="/#pricing"
              className="apple-btn-primary apple-press inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold"
            >
              <span>{specs.fullPricingCta}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </Link>
            <Link
              href="/nails#nails-pricing"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full apple-glass border border-pink-500/30 text-pink-600 dark:text-pink-400 hover:bg-pink-500/10 text-xs sm:text-sm font-bold transition-colors"
            >
              <span>{t("nailsPricingLink")}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 6. SHEYMSS PRIVATE CLIENT COMPONENT (VERY BOTTOM OF PAGE, NO TRIAL)   */}
      {/* ===================================================================== */}
      <ShymessDownloadSection />
    </div>
  );
}

function WindowsDownloadSection({
  exeUrl,
  ctaText,
  variant = "default",
}: {
  exeUrl: string;
  ctaText: string;
  variant?: "default" | "outline";
}) {
  if (!MICROSOFT_STORE_URL) {
    return (
      <Button
        size="lg"
        className={
          variant === "default"
            ? "w-full apple-btn-primary apple-press font-bold h-12 rounded-2xl flex items-center justify-center gap-2 cursor-pointer shadow-lg text-sm"
            : "w-full apple-card apple-press font-bold h-12 rounded-2xl border-black/[0.08] dark:border-white/[0.1] hover:border-brand-green/50 text-foreground flex items-center justify-center gap-2 cursor-pointer text-sm"
        }
        variant={variant === "outline" ? "outline" : "default"}
        asChild
      >
        <a href={exeUrl} rel="nofollow">
          <Download className="h-4 w-4 shrink-0" />
          <span>{ctaText}</span>
        </a>
      </Button>
    );
  }

  return (
    <div className="flex flex-col gap-4 mt-6">
      <div className="flex flex-col gap-2">
        <Button
          size="lg"
          className={
            variant === "default"
              ? "w-full apple-btn-primary apple-press font-bold h-12 rounded-2xl flex items-center justify-center gap-2 cursor-pointer shadow-lg text-sm"
              : "w-full apple-card apple-press font-bold h-12 rounded-2xl border-black/[0.08] dark:border-white/[0.1] hover:border-brand-green/50 text-foreground flex items-center justify-center gap-2 cursor-pointer text-sm"
          }
          variant={variant === "outline" ? "outline" : "default"}
          asChild
        >
          <a href={exeUrl}>
            <Download className="h-4 w-4 shrink-0" />
            <span>Download Installer (.exe)</span>
          </a>
        </Button>
      </div>
    </div>
  );
}
