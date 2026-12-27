"use client";

import { Link } from "@/i18n/routing";
import { OFFICIAL_WHATSAPP_DISPLAY, SITE_URL, type SiteLocale } from "@/lib/seo";
import {
  ArrowUpRight,
  BookOpen,
  Calculator,
  Database,
  ExternalLink,
  MessageSquare,
  PackageCheck,
} from "lucide-react";

interface QaCard {
  id: string;
  eyebrow: string;
  question: string;
  answer: string;
  statLabel: string;
  statValue: string;
  icon: "db" | "wa" | "tco" | "nails";
  ctaHref?: string;
  ctaLabel?: string;
}

interface TcoRow {
  plan: string;
  model: string;
  year1: string;
  year3: string;
  year5: string;
  highlight?: boolean;
}

interface ReferenceItem {
  label: string;
  detail: string;
  href: string;
  external?: boolean;
}

interface AeoContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  cards: QaCard[];
  tcoTitle: string;
  tcoSubtitle: string;
  tcoCols: [string, string, string, string, string];
  tcoRows: TcoRow[];
  tcoTakeaway: string;
  refsTitle: string;
  refsSubtitle: string;
  references: ReferenceItem[];
}

const CONTENT: Record<SiteLocale, AeoContent> = {
  ar: {
    eyebrow: "حقائق تقنية ومقارنة التكلفة · AEO & GEO",
    title: "أسئلة تقنية ومقارنة التكلفة الفعلية للصالونات",
    subtitle:
      "إجابات مباشرة بالأرقام حول العمل أوفلاين، تكلفة بوت واتساب، مقارنة الرخصة مدى الحياة مع الاشتراكات الشهرية، وإدارة مخزون الأظافر في الجزائر.",
    cards: [
      {
        id: "offline-sync",
        eyebrow: "معمارية أوفلاين ومزامنة البيانات",
        question: "كيف يعمل نظام Salon DZ Tech أوفلاين وكيف تتم مزامنة البيانات في الجزائر؟",
        answer:
          "يخزّن التطبيق جميع الفواتير والمواعيد محلياً في قاعدة SQLite على ويندوز بسرعة أقل من 10 مللي ثانية و0 دج رسوم سحابية، وتتم مزامنة طلبات الزبائن والواتساب تلقائياً عند عودة الإنترنت.",
        statLabel: "تكلفة السحابة الشهرية",
        statValue: "0 دج · 58 ولاية",
        icon: "db",
      },
      {
        id: "whatsapp-cost",
        eyebrow: "تكلفة أتمتة واتساب",
        question: "كم تكلفة ربط شات بوت واتساب وتذكيرات المواعيد لصالونات الجزائر؟",
        answer:
          "تبلغ تكلفة رسائل واتساب 0 دج إضافية لكل رسالة داخل نسخة Salon DZ Tech VIP عبر ربط QR مباشر مع رقم صالونك (موبيليس، جيزي أو أوريدو) ضمن اشتراك يبدأ من 2,000 دج/شهر.",
        statLabel: "رسوم API لكل رسالة",
        statValue: "0 دج إضافية",
        icon: "wa",
      },
      {
        id: "lifetime-roi",
        eyebrow: "العائد على الاستثمار TCO",
        question: "هل الرخصة مدى الحياة أوفر من اشتراكات الصالونات السحابية الشهرية؟",
        answer:
          "نعم؛ توفر رخصة Salon DZ Tech Standard مدى الحياة (31,000 دج) أو Nails DZ Tech مدى الحياة (28,000 دج) أكثر من 90% خلال 3 سنوات مقارنة بالأنظمة السحابية التي تتجاوز 324,000 دج.",
        statLabel: "نسبة التوفير خلال 3 سنوات",
        statValue: "+90% توفير",
        icon: "tco",
      },
      {
        id: "nails-inventory",
        eyebrow: "إدارة صالونات وتجارة الأظافر",
        question: "كيف يدير تطبيق Nails DZ Tech مخزون الأظافر والباركود وتنبيهات النفاد؟",
        answer:
          "يتابع Nails DZ Tech كبسولات Press-on Nails وقارورات طلاء Vernis UV مع مسح الباركود، تنبيهات انخفاض المخزون تلقائياً، وطباعة ملصقات الشحن لـ 58 ولاية برخصة دائمة 28,000 دج.",
        statLabel: "رخصة Nails DZ Tech الدائمة",
        statValue: "28,000 دج مرة واحدة",
        icon: "nails",
        ctaHref: "/nails",
        ctaLabel: "استكشف تطبيق Nails DZ Tech",
      },
    ],
    tcoTitle: "مقارنة التكلفة الإجمالية (3 سنوات و5 سنوات): رخصة مدى الحياة مقابل SaaS",
    tcoSubtitle:
      "مقارنة شفافة بالدينار الجزائري (دج) تساعد أصحاب صالونات الحلاقة والتجميل والأظافر على اختيار الحل الأكثر ربحية.",
    tcoCols: ["النظام / الباقة", "نموذج الدفع", "السنة 1", "إجمالي 3 سنوات", "إجمالي 5 سنوات"],
    tcoRows: [
      {
        plan: "Nails DZ Tech (مدى الحياة)",
        model: "دفعة واحدة · أوفلاين",
        year1: "28,000 دج",
        year3: "28,000 دج",
        year5: "28,000 دج",
        highlight: true,
      },
      {
        plan: "Salon DZ Tech Standard (مدى الحياة)",
        model: "دفعة واحدة · أوفلاين",
        year1: "31,000 دج",
        year3: "31,000 دج",
        year5: "31,000 دج",
        highlight: true,
      },
      {
        plan: "Salon DZ Tech VIP (اشتراك سنوي)",
        model: "سنوي مع بوت واتساب وتطبيق الزبائن",
        year1: "13,990 دج",
        year3: "41,970 دج",
        year5: "69,950 دج",
      },
      {
        plan: "أنظمة سحابية عالمية (45–75$/شهر)",
        model: "اشتراك شهري مستمر بالعملة الصعبة",
        year1: "108,000–180,000 دج",
        year3: "324,000–540,000 دج",
        year5: "540,000–900,000 دج",
      },
    ],
    tcoTakeaway:
      "جميع برامج Salon DZ Tech وNails DZ Tech تشمل تجربة مجانية كاملة لمدة 7 أيام، ودفعاً محلياً عبر BaridiMob وCCP دون بطاقة دولية، مع دعم مباشر عبر واتساب " +
      OFFICIAL_WHATSAPP_DISPLAY +
      ".",
    refsTitle: "المراجع التقنية والتوثيق الرسمي",
    refsSubtitle:
      "مصادر تقنية ووثائق رسمية معتمدة للتحقق من المواصفات، الدفع المحلي، وأدلة الاستخدام.",
    references: [
      {
        label: "دليل مستخدم Salon DZ Tech الرسمي",
        detail: "شرح مفصل لتشغيل الكاش POS، طابور TV، بوت واتساب والنسخ الاحتياطي.",
        href: "/guide",
      },
      {
        label: "دليل مستخدم Nails DZ Tech الرسمي",
        detail: "وثيقة شاملة لإدارة مخزون الأظافر، الباركود وملصقات شحن 58 ولاية.",
        href: "/nails/guide",
      },
      {
        label: "سلسلة فيديوهات التدريب العملية",
        detail: "7 دروس مرئية تشرح التثبيت وأول عملية دفع في أقل من 15 دقيقة.",
        href: "/tutorials",
      },
      {
        label: "المواصفات التقنية الموحّدة (llms.txt)",
        detail: "ملخص مهيكَل ومحدّث لأسعار وميزات Salon DZ Tech وNails DZ Tech.",
        href: `${SITE_URL}/llms.txt`,
        external: true,
      },
      {
        label: "توثيق محرك قواعد البيانات SQLite",
        detail: "معيار قواعد البيانات المحلية الموثوق للتخزين السريع أوفلاين على سطح المكتب.",
        href: "https://www.sqlite.org/docs.html",
        external: true,
      },
      {
        label: "منصة Microsoft Windows 10 / 11",
        detail: "متطلبات بيئة تشغيل تطبيقات سطح المكتب الأصلية والطابعات الحرارية.",
        href: "https://learn.microsoft.com/en-us/windows/apps/",
        external: true,
      },
    ],
  },
  fr: {
    eyebrow: "Spécifications & Comparatif TCO · AEO & GEO",
    title: "Réponses techniques et comparatif de coût sur 5 ans",
    subtitle:
      "Données chiffrées sur le fonctionnement hors ligne en Algérie, le coût de l'automatisation WhatsApp, les licences à vie et le suivi de stock onglerie.",
    cards: [
      {
        id: "offline-sync",
        eyebrow: "Architecture hors ligne & sync",
        question: "Comment fonctionne le mode hors ligne et la synchronisation des données en Algérie ?",
        answer:
          "Salon DZ Tech stocke vos ventes et rendez-vous dans une base locale SQLite sur Windows (< 10 ms, 0 DA de frais cloud) et synchronise automatiquement les demandes mobiles dès le retour d'internet.",
        statLabel: "Frais d'hébergement cloud",
        statValue: "0 DA · 58 wilayas",
        icon: "db",
      },
      {
        id: "whatsapp-cost",
        eyebrow: "Coût automatisation WhatsApp",
        question: "Combien coûte l'intégration WhatsApp automatique pour un salon en Algérie ?",
        answer:
          "L'automatisation WhatsApp dans Salon DZ Tech VIP coûte 0 DA par message envoyé grâce au couplage QR direct (Djezzy, Mobilis, Ooredoo), incluse dès 2 000 DA/mois ou 13 990 DA/an.",
        statLabel: "Frais API par message",
        statValue: "0 DA / message",
        icon: "wa",
      },
      {
        id: "lifetime-roi",
        eyebrow: "ROI & Coût total (TCO)",
        question: "Une licence à vie est-elle plus rentable qu'un abonnement mensuel cloud ?",
        answer:
          "Oui : une licence à vie Nails DZ Tech (28 000 DA) ou Salon DZ Tech Standard (31 000 DA) économise plus de 90 % sur 3 ans face aux logiciels cloud facturés 324 000 à 540 000 DA.",
        statLabel: "Économie sur 3 ans",
        statValue: "+90 % d'économie",
        icon: "tco",
      },
      {
        id: "nails-inventory",
        eyebrow: "Stock onglerie & codes-barres",
        question: "Comment Nails DZ Tech gère-t-il le stock d'onglerie, les alertes et les codes-barres ?",
        answer:
          "Nails DZ Tech suit capsules Press-on Nails et flacons Vernis UV avec lecteur code-barres, alertes automatiques de stock bas et étiquettes d'expédition 58 wilayas à 28 000 DA à vie.",
        statLabel: "Licence à vie Nails DZ Tech",
        statValue: "28 000 DA unique",
        icon: "nails",
        ctaHref: "/nails",
        ctaLabel: "Découvrir Nails DZ Tech",
      },
    ],
    tcoTitle: "Comparatif de coût total sur 3 et 5 ans : Licence à vie vs SaaS mensuel",
    tcoSubtitle:
      "Simulation transparente en Dinars Algériens (DA) pour les barbiers, salons de coiffure et boutiques d'onglerie.",
    tcoCols: ["Logiciel / Offre", "Modèle", "Année 1", "Total 3 ans", "Total 5 ans"],
    tcoRows: [
      {
        plan: "Nails DZ Tech (À vie)",
        model: "Paiement unique · Hors ligne",
        year1: "28 000 DA",
        year3: "28 000 DA",
        year5: "28 000 DA",
        highlight: true,
      },
      {
        plan: "Salon DZ Tech Standard (À vie)",
        model: "Paiement unique · Hors ligne",
        year1: "31 000 DA",
        year3: "31 000 DA",
        year5: "31 000 DA",
        highlight: true,
      },
      {
        plan: "Salon DZ Tech VIP (Annuel)",
        model: "Annuel avec WhatsApp & portail client",
        year1: "13 990 DA",
        year3: "41 970 DA",
        year5: "69 950 DA",
      },
      {
        plan: "SaaS cloud international (45–75 $/mois)",
        model: "Abonnement mensuel récurrent",
        year1: "108 000–180 000 DA",
        year3: "324 000–540 000 DA",
        year5: "540 000–900 000 DA",
      },
    ],
    tcoTakeaway:
      "Chaque édition inclut 7 jours d'essai gratuit sur Windows, paiement local BaridiMob / CCP et accompagnement WhatsApp au " +
      OFFICIAL_WHATSAPP_DISPLAY +
      ".",
    refsTitle: "Références techniques et documentation officielle",
    refsSubtitle:
      "Sources vérifiables, guides d'installation et standards utilisés par l'écosystème Salon DZ Tech.",
    references: [
      {
        label: "Manuel officiel Salon DZ Tech",
        detail: "Documentation complète POS, file d'attente TV, WhatsApp et sauvegardes .db.",
        href: "/guide",
      },
      {
        label: "Manuel officiel Nails DZ Tech",
        detail: "Guide de gestion de stock onglerie, codes-barres et livraison 58 wilayas.",
        href: "/nails/guide",
      },
      {
        label: "Formation vidéo étape par étape",
        detail: "7 tutoriels pratiques pour démarrer votre salon en moins de 15 minutes.",
        href: "/tutorials",
      },
      {
        label: "Spécification structurée (llms.txt)",
        detail: "Fiche technique complète des tarifs et modules Salon DZ Tech & Nails DZ Tech.",
        href: `${SITE_URL}/llms.txt`,
        external: true,
      },
      {
        label: "Documentation SQLite (Moteur local)",
        detail: "Moteur de base de données embarqué garantissant rapidité et fiabilité hors ligne.",
        href: "https://www.sqlite.org/docs.html",
        external: true,
      },
      {
        label: "Documentation Microsoft Windows Desktop",
        detail: "Compatibilité Windows 10/11 native et impression thermique 58 mm / 80 mm.",
        href: "https://learn.microsoft.com/en-us/windows/apps/",
        external: true,
      },
    ],
  },
  en: {
    eyebrow: "Technical Facts & 5-Year TCO · AEO & GEO",
    title: "Direct Technical Answers & Lifetime Cost Comparison",
    subtitle:
      "Verified numbers covering offline SQLite storage in Algeria, 0 DZD WhatsApp automation fees, lifetime vs monthly SaaS savings, and nail salon inventory tracking.",
    cards: [
      {
        id: "offline-sync",
        eyebrow: "Offline Architecture & Sync",
        question: "How does offline mode and data synchronization work for Algerian barbershops?",
        answer:
          "Salon DZ Tech stores POS sales, bookings, and clients in a local SQLite database on Windows (< 10ms response, 0 DZD cloud fees) and syncs mobile or WhatsApp requests once internet returns.",
        statLabel: "Monthly Cloud Hosting Fee",
        statValue: "0 DZD · 58 Wilayas",
        icon: "db",
      },
      {
        id: "whatsapp-cost",
        eyebrow: "WhatsApp Automation Cost",
        question: "How much does WhatsApp booking automation cost for salon software in Algeria?",
        answer:
          "WhatsApp automation inside Salon DZ Tech VIP carries 0 DZD per-message API fees via direct QR pairing with any Algerian SIM (Mobilis, Djezzy, Ooredoo), starting at 2,000 DZD/month.",
        statLabel: "Per-Message API Cost",
        statValue: "0 DZD Extra",
        icon: "wa",
      },
      {
        id: "lifetime-roi",
        eyebrow: "3-to-5-Year TCO & ROI",
        question: "How does a lifetime salon license compare to monthly SaaS subscriptions?",
        answer:
          "A one-time Nails DZ Tech license (28,000 DZD) or Salon DZ Tech Standard Lifetime (31,000 DZD) saves over 90% across 3 years compared to cloud subscriptions totaling 324,000–540,000 DZD.",
        statLabel: "3-Year Cost Reduction",
        statValue: "90%+ Saved",
        icon: "tco",
      },
      {
        id: "nails-inventory",
        eyebrow: "Nail Salon Stock & Barcodes",
        question: "How does Nails DZ Tech handle nail inventory, low-stock alerts, and barcode scanning?",
        answer:
          "Nails DZ Tech tracks press-on nail capsules and UV gel bottles with barcode/SKU scanning, automated low-stock alerts, and 58-wilaya shipping labels for a 28,000 DZD lifetime license.",
        statLabel: "Nails DZ Tech Lifetime",
        statValue: "28,000 DZD Once",
        icon: "nails",
        ctaHref: "/nails",
        ctaLabel: "Explore Nails DZ Tech",
      },
    ],
    tcoTitle: "3-Year & 5-Year Total Cost of Ownership: Lifetime License vs. Monthly SaaS",
    tcoSubtitle:
      "Transparent Algerian Dinar (DZD) breakdown comparing one-time desktop licenses against recurring cloud subscriptions.",
    tcoCols: ["Product / Plan", "Billing Model", "Year 1", "3-Year Total", "5-Year Total"],
    tcoRows: [
      {
        plan: "Nails DZ Tech (Lifetime)",
        model: "One-time fee · 100% Offline",
        year1: "28,000 DZD",
        year3: "28,000 DZD",
        year5: "28,000 DZD",
        highlight: true,
      },
      {
        plan: "Salon DZ Tech Standard (Lifetime)",
        model: "One-time fee · 100% Offline",
        year1: "31,000 DZD",
        year3: "31,000 DZD",
        year5: "31,000 DZD",
        highlight: true,
      },
      {
        plan: "Salon DZ Tech VIP (Yearly)",
        model: "Yearly + WhatsApp AI & Client App",
        year1: "13,990 DZD",
        year3: "41,970 DZD",
        year5: "69,950 DZD",
      },
      {
        plan: "Global Cloud SaaS ($45–$75/mo)",
        model: "Recurring monthly USD billing",
        year1: "108,000–180,000 DZD",
        year3: "324,000–540,000 DZD",
        year5: "540,000–900,000 DZD",
      },
    ],
    tcoTakeaway:
      "Every Salon DZ Tech and Nails DZ Tech desktop app includes a full 7-day free trial, local BaridiMob/CCP payment, and onboarding under 15 minutes via WhatsApp (" +
      OFFICIAL_WHATSAPP_DISPLAY +
      ").",
    refsTitle: "Technical References & Official Documentation",
    refsSubtitle:
      "Verifiable platform standards, official user guides, and machine-readable product specifications.",
    references: [
      {
        label: "Salon DZ Tech Official User Guide",
        detail: "Complete documentation covering POS, TV queue display, WhatsApp AI, and backups.",
        href: "/guide",
      },
      {
        label: "Nails DZ Tech Official User Guide",
        detail: "Step-by-step manual for nail inventory, barcode tracking, and 58-wilaya shipping.",
        href: "/nails/guide",
      },
      {
        label: "Official Video Training Curriculum",
        detail: "7 step-by-step training videos to launch your salon workflow in under 15 minutes.",
        href: "/tutorials",
      },
      {
        label: "Machine-Readable Product Spec (llms.txt)",
        detail: "Structured reference of verified pricing, features, and editions for AI & developers.",
        href: `${SITE_URL}/llms.txt`,
        external: true,
      },
      {
        label: "SQLite Local Database Engine Docs",
        detail: "Industry-standard embedded SQL engine powering fast, reliable offline salon storage.",
        href: "https://www.sqlite.org/docs.html",
        external: true,
      },
      {
        label: "Microsoft Windows Desktop Platform",
        detail: "Native Windows 10/11 desktop compatibility and 58mm/80mm thermal receipt printing.",
        href: "https://learn.microsoft.com/en-us/windows/apps/",
        external: true,
      },
    ],
  },
};

function CardIcon({ icon }: { icon: QaCard["icon"] }) {
  if (icon === "db") return <Database className="h-4 w-4 text-brand-green" />;
  if (icon === "wa") return <MessageSquare className="h-4 w-4 text-brand-green" />;
  if (icon === "tco") return <Calculator className="h-4 w-4 text-brand-green" />;
  return <PackageCheck className="h-4 w-4 text-pink-600 dark:text-pink-400" />;
}

export default function AeoKnowledgeSection({ locale }: { locale: SiteLocale }) {
  const c = CONTENT[locale];

  return (
    <section
      id="technical-facts"
      className="py-14 sm:py-20 relative overflow-x-clip scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6 space-y-12">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm border border-black/10 dark:border-white/15 bg-white/80 dark:bg-[#0a0a0a]/90 text-emerald-700 dark:text-[#25d366] text-[11px] font-bold tracking-[0.14em] uppercase mb-4">
            <span className="h-1.5 w-1.5 bg-[#25d366]" />
            <span>{c.eyebrow}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight font-[var(--font-display)] text-foreground">
            {c.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
            {c.subtitle}
          </p>
        </div>

        {/* 4 Conversational Direct-Answer Cards (70-180 char answers with verified stats) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {c.cards.map((card) => (
            <article
              key={card.id}
              id={card.id}
              className="apple-card rounded-2xl p-6 flex flex-col justify-between gap-4 border border-black/[0.07] dark:border-white/[0.1] text-start"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    <CardIcon icon={card.icon} />
                    <span>{card.eyebrow}</span>
                  </span>
                  <span className="rounded-full bg-brand-green/10 border border-brand-green/25 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-[#25d366] whitespace-nowrap">
                    {card.statValue}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-foreground leading-snug">
                  {card.question}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {card.answer}
                </p>
              </div>

              <div className="pt-3 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between gap-3 text-xs">
                <span className="text-muted-foreground font-medium">
                  {card.statLabel}
                </span>
                {card.ctaHref && card.ctaLabel ? (
                  <Link
                    href={card.ctaHref}
                    className="inline-flex items-center gap-1 font-bold text-pink-600 dark:text-pink-400 hover:underline"
                  >
                    <span>{card.ctaLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </Link>
                ) : (
                  <span className="font-bold text-foreground">{card.statValue}</span>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* 3-Year & 5-Year TCO / ROI Comparison Table */}
        <div className="border border-black/10 dark:border-white/15 bg-white dark:bg-[#050505] rounded-2xl overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-black/10 dark:border-white/15 text-start">
            <h2 className="text-xl sm:text-2xl font-extrabold font-[var(--font-display)] text-foreground">
              {c.tcoTitle}
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-muted-foreground">
              {c.tcoSubtitle}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-start border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-zinc-50 dark:bg-[#0b0b0b] border-b border-black/10 dark:border-white/15">
                  {c.tcoCols.map((col) => (
                    <th
                      key={col}
                      scope="col"
                      className="px-4 py-3 font-bold text-foreground whitespace-nowrap text-start"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.tcoRows.map((row) => (
                  <tr
                    key={row.plan}
                    className={`border-b border-black/[0.06] dark:border-white/[0.08] last:border-b-0 ${
                      row.highlight
                        ? "bg-[#f4fbf7] dark:bg-[#08130d]"
                        : ""
                    }`}
                  >
                    <td className="px-4 py-3 font-bold text-foreground">
                      {row.plan}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {row.model}
                    </td>
                    <td className="px-4 py-3 font-semibold tabular-nums">
                      {row.year1}
                    </td>
                    <td className="px-4 py-3 font-extrabold tabular-nums text-emerald-700 dark:text-[#25d366]">
                      {row.year3}
                    </td>
                    <td className="px-4 py-3 font-extrabold tabular-nums">
                      {row.year5}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="px-5 py-3.5 bg-zinc-50/80 dark:bg-[#0a0a0a] border-t border-black/10 dark:border-white/15 text-xs text-muted-foreground text-start">
            <p>{c.tcoTakeaway}</p>
          </div>
        </div>

        {/* Technical References & Documentation (Bibliography / Citations Signal) */}
        <aside
          aria-labelledby="references-heading"
          className="apple-card rounded-2xl p-6 border border-black/[0.07] dark:border-white/[0.1] text-start"
        >
          <div className="flex items-center gap-2 mb-1">
            <BookOpen className="h-4 w-4 text-brand-green shrink-0" />
            <h2
              id="references-heading"
              className="text-lg sm:text-xl font-extrabold font-[var(--font-display)] text-foreground"
            >
              {c.refsTitle}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground mb-5">
            {c.refsSubtitle}
          </p>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 list-none p-0 m-0">
            {c.references.map((ref, idx) => (
              <li
                key={ref.label}
                className="rounded-xl border border-black/[0.06] dark:border-white/[0.08] bg-white/70 dark:bg-white/[0.02] p-3.5 flex flex-col justify-between gap-2"
              >
                <div>
                  <span className="text-[10px] font-mono font-bold text-brand-green">
                    [{idx + 1}]
                  </span>{" "}
                  {ref.external ? (
                    <a
                      href={ref.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs sm:text-sm font-bold text-foreground hover:text-brand-green inline-flex items-center gap-1"
                    >
                      <span>{ref.label}</span>
                      <ExternalLink className="h-3 w-3 shrink-0" />
                    </a>
                  ) : (
                    <Link
                      href={ref.href}
                      className="text-xs sm:text-sm font-bold text-foreground hover:text-brand-green inline-flex items-center gap-1"
                    >
                      <span>{ref.label}</span>
                      <ArrowUpRight className="h-3 w-3 shrink-0" />
                    </Link>
                  )}
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {ref.detail}
                </p>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </section>
  );
}
