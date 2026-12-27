import type { Metadata } from "next";
import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Link } from "@/i18n/routing";
import {
  buildLocalizedMetadata,
  normalizeLocale,
  OFFICIAL_WHATSAPP_DISPLAY,
  SITE_URL,
  type SiteLocale,
} from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/structuredData";

interface PrivacySection {
  title: string;
  lead: string;
  bullets?: Array<{ label: string; text: string }>;
  closing?: string;
}

interface PrivacyCopy {
  metaTitle: string;
  metaDesc: string;
  homeCrumb: string;
  crumb: string;
  h1: string;
  subtitle: string;
  noticeTitle: string;
  noticeBody: string;
  sections: PrivacySection[];
  footerNote: string;
  linksTitle: string;
  ctaDownload: string;
  ctaSupport: string;
  ctaContact: string;
}

const PRIVACY_COPY: Record<SiteLocale, PrivacyCopy> = {
  ar: {
    metaTitle: "سياسة الخصوصية وشروط الاستخدام لبرنامج | Salon DZ Tech",
    metaDesc:
      "سياسة الخصوصية وشروط الاستخدام لبرامج Salon DZ Tech وNails DZ Tech: تخزين محلي 100% أوفلاين، قواعد أكواد التفعيل، والنسخ الاحتياطي.",
    homeCrumb: "الرئيسية",
    crumb: "سياسة الخصوصية",
    h1: "سياسة الخصوصية وشروط الاستخدام",
    subtitle:
      "اتفاقية ترخيص برنامج Salon DZ Tech وNails DZ Tech، حماية الخصوصية المحلية وإخلاء المسؤولية في الجزائر.",
    noticeTitle: "إشعار الموافقة الإلزامية قبل الشراء والتفعيل",
    noticeBody:
      "بمجرد تحميلك أو تثبيتك أو شرائك لكود تفعيل أي تطبيق من تطبيقات Salon DZ Tech أو Nails DZ Tech، فإنك تقرّ صراحة بموافقتك الكاملة على جميع بنود سياسة الخصوصية وشروط الاستخدام الموضحة أدناه. وقد وفرنا فترة تجربة مجانية كاملة لمدة 7 أيام لتختبر البرنامج على حاسوبك قبل الدفع.",
    sections: [
      {
        title: "1. الخصوصية التامة وتخزين البيانات محلياً 100%",
        lead: "نحن لا نجمع أو نبيع أو نطّلع على أي بيانات تخص زبائن صالونك أو مداخيلك اليومية.",
        bullets: [
          {
            label: "التخزين المحلي (SQLite):",
            text: "تُحفظ جميع السجلات (ملفات الزبائن، المواعيد، الكاش، المداخيل، والرواتب) حصرياً على حاسوبك الشخصي بنظام Windows دون أي خادم خارجي يحتفظ ببيانات نشاطك.",
          },
          {
            label: "مسؤولية النسخ الاحتياطي:",
            text: "بما أننا لا نملك وصولاً إلى قاعدة بياناتك المحلية، تقع مسؤولية أخذ نسخة احتياطية دورية لملف (.db) من إعدادات التطبيق على عاتق المستخدم لحماية بياناته من أعطال القرص أو الفرمتة.",
          },
        ],
      },
      {
        title: "2. رخصة الاستخدام وأكواد التفعيل وشروط البيع",
        lead: "يعمل نظام التراخيص في Salon DZ Tech وNails DZ Tech عبر أكواد تفعيل رقمية آمنة لكل جهاز:",
        bullets: [
          {
            label: "عدم استرجاع المبالغ بعد التفعيل:",
            text: "نظراً لتوفير تجربة مجانية لمدة 7 أيام قبل الشراء، يصبح البيع نهائياً وغير قابل للاسترداد أو الإلغاء فور استلام كود التفعيل.",
          },
          {
            label: "رخصة لجهاز واحد:",
            text: "يرتبط كل كود تفعيل بحاسوب واحد مُصرّح به ولا يجوز نسخه أو مشاركته أو إعادة بيعه لأطراف ثالثة.",
          },
          {
            label: "حماية حقوق الملكية الفكرية:",
            text: "يُمنع فك التشفير أو محاولة تجاوز نظام التفعيل أو إعادة توزيع ملفات التطبيق، وأي مخالفة تؤدي لإلغاء الرخصة تلقائياً دون تعويض.",
          },
        ],
      },
      {
        title: "3. أمان التطبيق وبيئة تشغيل ويندوز",
        lead: "نطوّر برامجنا وفق معايير أمان حديثة لحماية استقرار عملك اليومي داخل الصالون:",
        bullets: [
          {
            label: "حماية الجهاز المحلي:",
            text: "يلتزم المستخدم بحماية حاسوبه وتحديث نظام Windows 10/11 واستخدام برامج حماية مناسبة، ولا نتحمل مسؤولية الأعطال الناتجة عن الفيروسات أو الشبكات غير المؤمّنة.",
          },
        ],
      },
      {
        title: "4. شات بوت واتساب والوصول عن بُعد وإخلاء المسؤولية",
        lead: "بخصوص ميزات أتمتة واتساب وتطبيق الزبائن الاختيارية في نسخة VIP:",
        bullets: [
          {
            label: "استقلالية كاملة:",
            text: "Salon DZ Tech برنامج مستقل تماماً ولا يتبع رسمياً لشركة WhatsApp LLC أو Meta Platforms.",
          },
          {
            label: "الاستخدام المسؤول للرسائل:",
            text: "يتحمل صاحب الصالون كامل المسؤولية عن محتوى الرسائل المرسلة لزبائنه وتوافقها مع سياسات واتساب، ولا نتحمل مسؤولية أي تقييد أو حظر قد تفرضه منصة واتساب على الرقم.",
          },
        ],
      },
      {
        title: "5. حدود المسؤولية وتحديث الشروط",
        lead: "يُقدَّم البرنامج كما هو بعد معاينته طيلة فترة التجربة المجانية 7 أيام.",
        closing:
          "نحتفظ بحق تحديث بنود سياسة الخصوصية وشروط الاستخدام عند الحاجة مع نشر النسخة المحدثة في هذه الصفحة. لأي استفسار قانوني أو تقني، تواصل معنا عبر واتساب " +
          OFFICIAL_WHATSAPP_DISPLAY +
          ".",
      },
    ],
    footerNote:
      "باستمرارك في استخدام برامج Salon DZ Tech أو Nails DZ Tech فإنك تؤكد قراءتك وموافقتك على سياسة الخصوصية وشروط الاستخدام.",
    linksTitle: "روابط مفيدة",
    ctaDownload: "تحميل النسخة التجريبية (7 أيام)",
    ctaSupport: "الدعم الفني",
    ctaContact: "تواصل معنا",
  },
  fr: {
    metaTitle: "Politique de confidentialité et CGU | Salon DZ Tech",
    metaDesc:
      "Politique de confidentialité et conditions de licence Salon DZ Tech et Nails DZ Tech : stockage 100% local, codes d'activation et sauvegardes.",
    homeCrumb: "Accueil",
    crumb: "Confidentialité",
    h1: "Politique de confidentialité et conditions d'utilisation",
    subtitle:
      "Contrat de licence Salon DZ Tech et Nails DZ Tech, confidentialité des données locales et clause de responsabilité en Algérie.",
    noticeTitle: "Accord obligatoire avant achat et activation",
    noticeBody:
      "En téléchargeant, installant ou activant une licence Salon DZ Tech ou Nails DZ Tech, vous acceptez pleinement la présente politique de confidentialité et les conditions d'utilisation. Un essai gratuit complet de 7 jours est fourni afin de tester le logiciel sur votre PC avant tout paiement.",
    sections: [
      {
        title: "1. Confidentialité totale et stockage 100% local",
        lead: "Nous ne collectons, ne vendons et n'analysons aucune donnée client ou financière de votre salon.",
        bullets: [
          {
            label: "Base de données locale (SQLite) :",
            text: "Tous vos fichiers (clients, rendez-vous, encaissements, stocks et paie) restent exclusivement sur votre ordinateur Windows sans serveur cloud externe.",
          },
          {
            label: "Responsabilité des sauvegardes :",
            text: "N'ayant aucun accès à votre base locale, vous restez responsable d'exporter régulièrement votre sauvegarde (.db) depuis les paramètres pour prévenir toute panne matérielle.",
          },
        ],
      },
      {
        title: "2. Licence logicielle, codes d'activation et conditions de vente",
        lead: "Les licences Salon DZ Tech et Nails DZ Tech reposent sur des codes d'activation numériques sécurisés :",
        bullets: [
          {
            label: "Vente définitive après essai gratuit :",
            text: "Compte tenu de l'essai gratuit de 7 jours offert avant l'achat, tout code d'activation livré ou activé est définitif et non remboursable.",
          },
          {
            label: "Licence mono-poste :",
            text: "Chaque code d'activation est lié à un seul ordinateur autorisé et ne peut être partagé, cloné ou revendu à des tiers.",
          },
          {
            label: "Protection anti-piratage :",
            text: "Toute tentative de rétro-ingénierie ou contournement de licence entraîne la révocation immédiate du code sans compensation.",
          },
        ],
      },
      {
        title: "3. Sécurité applicative et environnement Windows",
        lead: "Nos logiciels bureau sont conçus selon les bonnes pratiques modernes pour Windows 10 et Windows 11 :",
        bullets: [
          {
            label: "Sécurité du poste local :",
            text: "L'utilisateur assure la sécurité physique et antivirus de son PC. Nous ne sommes pas responsables des pannes liées à des logiciels tiers ou réseaux locaux non protégés.",
          },
        ],
      },
      {
        title: "4. Chatbot WhatsApp, accès mobile et limitation de responsabilité",
        lead: "Concernant les modules optionnels WhatsApp et portail mobile de l'édition VIP :",
        bullets: [
          {
            label: "Logiciel indépendant :",
            text: "Salon DZ Tech est un éditeur indépendant sans affiliation officielle avec WhatsApp LLC ni Meta Platforms.",
          },
          {
            label: "Utilisation conforme :",
            text: "Le gérant est responsable des messages envoyés à ses clients ; nous ne pouvons être tenus responsables des restrictions ou suspensions décidées par WhatsApp/Meta.",
          },
        ],
      },
      {
        title: "5. Garantie et mise à jour des conditions",
        lead: "Les logiciels sont fournis en l'état après vérification durant la période d'essai gratuite de 7 jours.",
        closing:
          "Nous pouvons mettre à jour la présente politique de confidentialité et les conditions d'utilisation sur cette page. Pour toute question, contactez notre équipe sur WhatsApp au " +
          OFFICIAL_WHATSAPP_DISPLAY +
          ".",
      },
    ],
    footerNote:
      "En utilisant Salon DZ Tech ou Nails DZ Tech, vous confirmez avoir lu et accepté cette politique de confidentialité et ces conditions d'utilisation.",
    linksTitle: "Liens utiles",
    ctaDownload: "Télécharger l'essai (7 jours)",
    ctaSupport: "Support technique",
    ctaContact: "Nous contacter",
  },
  en: {
    metaTitle: "Privacy Policy & Software License Terms | Salon DZ Tech",
    metaDesc:
      "Salon DZ Tech & Nails DZ Tech privacy policy and terms of service: 100% local offline SQLite storage, activation license rules, and backups.",
    homeCrumb: "Home",
    crumb: "Privacy Policy",
    h1: "Privacy Policy & Terms of Service",
    subtitle:
      "Master license agreement, 100% offline local data privacy, and liability terms for Salon DZ Tech and Nails DZ Tech.",
    noticeTitle: "Mandatory User Agreement Before Activation",
    noticeBody:
      "By downloading, installing, or purchasing an activation license for Salon DZ Tech or Nails DZ Tech, you agree to this Privacy Policy and Terms of Service. We provide a complete 7-day free trial on Windows so you can verify every feature before paying.",
    sections: [
      {
        title: "1. Zero Data Collection & 100% Local Offline Storage",
        lead: "We do not collect, track, sell, or access your salon client records or financial revenue.",
        bullets: [
          {
            label: "Local SQLite Database:",
            text: "All business data (clients, bookings, POS checkouts, inventory, and payroll) is stored strictly locally on your Windows PC with no external cloud server.",
          },
          {
            label: "User Backup Responsibility:",
            text: "Because we have zero access to your local machine, you are responsible for creating periodic backups (.db) from Settings to protect against hardware or OS failure.",
          },
        ],
      },
      {
        title: "2. Software License, Activation Codes & Sales Rules",
        lead: "Salon DZ Tech and Nails DZ Tech licenses operate via verified digital activation codes:",
        bullets: [
          {
            label: "Final Sale After Free Trial:",
            text: "Because a full 7-day free trial is provided prior to purchase, all delivered or activated license codes are final and non-refundable.",
          },
          {
            label: "Single-Device License:",
            text: "Each desktop activation code authorizes one Windows installation and may not be resold, cloned, or shared with third parties.",
          },
          {
            label: "Anti-Tampering Protection:",
            text: "Any attempt to reverse-engineer, crack, or bypass licensing checks results in immediate license revocation without refund.",
          },
        ],
      },
      {
        title: "3. Application Security & Operating Environment",
        lead: "Our Windows 10/11 desktop apps follow modern local security practices:",
        bullets: [
          {
            label: "Local Machine Security:",
            text: "Users are responsible for maintaining Windows updates, antivirus software, and physical PC security. We are not liable for third-party malware or local network issues.",
          },
        ],
      },
      {
        title: "4. Optional WhatsApp Automation & Disclaimer",
        lead: "Regarding optional WhatsApp booking automation and remote portal access in VIP:",
        bullets: [
          {
            label: "Independent Software:",
            text: "Salon DZ Tech is an independent software developer and is not affiliated with or endorsed by WhatsApp LLC or Meta Platforms, Inc.",
          },
          {
            label: "Responsible Messaging:",
            text: "Salon owners assume full responsibility for messages sent through their WhatsApp account; we are not liable for WhatsApp account limits or policy changes.",
          },
        ],
      },
      {
        title: "5. Limitation of Liability & Policy Updates",
        lead: "Software is provided as-is following hands-on evaluation during the 7-day free trial.",
        closing:
          "We may update this Privacy Policy and Terms of Service on this page as products evolve. For support or legal questions, reach us on WhatsApp at " +
          OFFICIAL_WHATSAPP_DISPLAY +
          ".",
      },
    ],
    footerNote:
      "By continuing to use Salon DZ Tech or Nails DZ Tech, you confirm that you have read and agreed to this Privacy Policy and Terms of Service.",
    linksTitle: "Helpful Links",
    ctaDownload: "Download 7-Day Free Trial",
    ctaSupport: "Technical Support",
    ctaContact: "Contact Us",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const c = PRIVACY_COPY[locale];
  return buildLocalizedMetadata({
    locale,
    pathname: "/privacy",
    title: c.metaTitle,
    description: c.metaDesc,
  });
}

export default async function PrivacyPolicyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  setRequestLocale(locale);
  const c = PRIVACY_COPY[locale];
  const breadcrumb = buildBreadcrumbSchema([
    { name: c.homeCrumb, url: `${SITE_URL}/${locale}` },
    { name: c.crumb, url: `${SITE_URL}/${locale}/privacy` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <Navbar />
      <main className="min-h-screen pt-28 pb-20 px-4 sm:px-6">
        <article className="mx-auto max-w-4xl apple-card rounded-3xl p-6 sm:p-10 md:p-12 border border-black/[0.08] dark:border-white/[0.1] text-start">
          {/* Header with Official White Salon DZ Tech Logo */}
          <header className="text-center mb-10 pb-8 border-b border-black/[0.08] dark:border-white/[0.1]">
            <Image
              src="/logo2.png"
              alt="Salon DZ Tech Logo"
              width={110}
              height={112}
              className="mx-auto mb-5 rounded-2xl bg-white p-2 shadow-xs"
            />
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight font-[var(--font-display)] text-foreground mb-3">
              {c.h1}
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {c.subtitle}
            </p>
          </header>

          {/* Mandatory Agreement Box */}
          <section className="mb-10 rounded-2xl border border-brand-green/35 bg-brand-green/[0.06] p-5 sm:p-6">
            <h2 className="text-base sm:text-lg font-extrabold text-foreground mb-2">
              {c.noticeTitle}
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {c.noticeBody}
            </p>
          </section>

          {/* Legal Sections (uses semantic spans instead of excessive <strong> tags) */}
          <div className="space-y-8">
            {c.sections.map((sec) => (
              <section
                key={sec.title}
                className="pb-7 border-b border-black/[0.06] dark:border-white/[0.08] last:border-b-0 last:pb-0"
              >
                <h2 className="text-lg sm:text-xl font-extrabold font-[var(--font-display)] text-foreground mb-3">
                  {sec.title}
                </h2>
                <p className="text-sm sm:text-base text-foreground/90 font-medium leading-relaxed mb-3">
                  {sec.lead}
                </p>
                {sec.bullets && (
                  <ul className="space-y-2.5 ps-5 list-disc text-sm text-muted-foreground leading-relaxed">
                    {sec.bullets.map((b) => (
                      <li key={b.label}>
                        <span className="font-bold text-foreground">
                          {b.label}
                        </span>{" "}
                        {b.text}
                      </li>
                    ))}
                  </ul>
                )}
                {sec.closing && (
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    {sec.closing}
                  </p>
                )}
              </section>
            ))}
          </div>

          {/* Footer Confirmation & Internal Navigation Links */}
          <div className="mt-10 pt-8 border-t border-black/[0.08] dark:border-white/[0.1] space-y-5 text-center">
            <p className="text-xs sm:text-sm font-semibold text-foreground">
              <strong>Salon DZ Tech</strong> — {c.footerNote}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/download"
                className="apple-btn-primary apple-press px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold"
              >
                {c.ctaDownload}
              </Link>
              <Link
                href="/support"
                className="apple-card px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold border border-black/10 dark:border-white/15 hover:border-brand-green/50"
              >
                {c.ctaSupport}
              </Link>
              <Link
                href="/contact"
                className="apple-card px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold border border-black/10 dark:border-white/15 hover:border-brand-green/50"
              >
                {c.ctaContact}
              </Link>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
