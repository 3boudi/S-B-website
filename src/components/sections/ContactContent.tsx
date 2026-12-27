"use client";
// Design intent: Direct official messaging cards + verified social media links
// + structured Buying, Payment & Activation Guide (H2/H3 hierarchy, 600+ words, full AR/FR/EN).

import { useTranslations, useLocale } from "next-intl";
import {
  FaWhatsapp,
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaTiktok,
} from "react-icons/fa";
import { motion } from "framer-motion";
import { Link } from "@/i18n/routing";
import {
  buildWhatsAppUrl,
  normalizeLocale,
  OFFICIAL_WHATSAPP_DISPLAY,
  SOCIAL_LINKS,
  type SiteLocale,
} from "@/lib/seo";

interface ContactGuideCopy {
  guideTitle: string;
  guideIntro: string;
  stepsTitle: string;
  steps: Array<{ heading: string; body: string }>;
  paymentTitle: string;
  paymentBody: string;
  paymentItems: string[];
  faqTitle: string;
  faqs: Array<{ q: string; a: string }>;
  linksHeading: string;
  linkDownload: string;
  linkNails: string;
  linkGuide: string;
  linkSupport: string;
}

const CONTACT_GUIDE: Record<SiteLocale, ContactGuideCopy> = {
  ar: {
    guideTitle: "دليل الطلب والتفعيل السريع لبرنامج Salon DZ Tech في الجزائر",
    guideIntro:
      "يمكنك التواصل معنا مباشرة لشراء وطلب رخصة برنامج Salon DZ Tech أو تطبيق Nails DZ Tech من أي ولاية من ولايات الجزائر الـ 58. نرافقك من التجربة المجانية 7 أيام وحتى استلام كود التفعيل وضبط طابعة الوصولات الحرارية 58mm و80mm وربط شاشة الطابور TV في أقل من 15 دقيقة دون أي تعقيد تقني.",
    stepsTitle: "كيف تطلب وتفعّل نسختك في 3 خطوات بسيطة؟",
    steps: [
      {
        heading: "1. اختر النسخة المناسبة لصالونك وجرّبها مجاناً",
        body: "ابدأ بتحميل نسخة التجربة المجانية الكاملة لمدة 7 أيام على حاسوبك (Salon DZ Tech Standard أو VIP أو Nails DZ Tech) لتتأكد من سلاسة الكاش POS، المواعيد وشاشة الطابور TV في عملك اليومي.",
      },
      {
        heading: "2. تواصل معنا عبر واتساب (0660 99 67 54) لتأكيد الباقة",
        body: "أرسل لنا اسم الصالون والباقة المطلوبة (شهري، سنوي أو مدى الحياة) عبر واتساب أو فيسبوك أو إنستغرام، وسنرسل لك فوراً معلومات الحساب البريدي CCP أو BaridiMob أو الدفع بالبطاقة.",
      },
      {
        heading: "3. استلام كود التفعيل والتشغيل الفوري",
        body: "فور تأكيد وصل الدفع، تصلك رسالة بكود التفعيل الرسمي لتُدخله داخل البرنامج وتستمر في العمل مباشرة دون فقدان أي بيانات مسجلة أثناء التجربة.",
      },
    ],
    paymentTitle: "طرق الدفع المحلية والدولية وأوقات الخدمة",
    paymentBody:
      "نوفر خيارات دفع مرنة وموثوقة لتسهيل شراء البرنامج لكل أصحاب صالونات الحلاقة والتجميل ومتاجر الأظافر داخل الجزائر وخارجها:",
    paymentItems: [
      "الدفع المحلي في الجزائر: التحويل الفوري عبر تطبيق BaridiMob أو الدفع عبر البريد CCP في كافة الـ 58 ولاية.",
      "الدفع الدولي: بطاقات Visa وMastercard لأصحاب الصالونات خارج الجزائر أو المشاريع المخصصة.",
      "أوقات الرد والدعم: فريق المبيعات والدعم الفني متاح يومياً من 09:00 صباحاً إلى 22:00 ليلاً بتوقيت الجزائر عبر واتساب 0660 99 67 54.",
    ],
    faqTitle: "أسئلة شائعة قبل التواصل وطلب الرخصة",
    faqs: [
      {
        q: "كم يستغرق استلام كود التفعيل بعد إرسال وصل الدفع؟",
        a: "يتم التحقق من وصل BaridiMob أو CCP وإرسال كود التفعيل الرسمي عبر واتساب خلال دقائق قليلة فقط (غالباً أقل من 10 دقائق خلال أوقات العمل).",
      },
      {
        q: "هل تساعدونني في تثبيت البرنامج وضبط طابعة الوصولات الحرارية؟",
        a: "نعم، نقدم مرافقة تقنية مجانية عن بُعد لتثبيت Salon DZ Tech وضبط طابعة 58mm أو 80mm وربط شاشة التلفاز TV وبوت واتساب.",
      },
      {
        q: "هل يمكن طلب موقع إلكتروني أو تطبيق مخصص باسم صالوني؟",
        a: "نعم، عبر خدمة المشاريع المخصصة (Custom) نناقش فكرتك ونجهّز عرض سعر شفاف بعقد رسمي وتسليم كامل بالملكية والتوثيق.",
      },
      {
        q: "هل يشمل سعر الرخصة التحديثات التلقائية والدعم الفني بعد الشراء؟",
        a: "نعم، تشمل رخصتك لشراء Salon DZ Tech أو Nails DZ Tech وصول التحديثات التلقائية الصامتة في الخلفية ودعماً فنياً مباشراً عبر واتساب 0660 99 67 54 للإجابة على استفسارات فريقك ومساعدتك في النسخ الاحتياطي ونقل البيانات متى احتجت لذلك.",
      },
    ],
    linksHeading: "تصفّح الصفحات المهمة قبل الطلب",
    linkDownload: "تحميل التجربة المجانية (7 أيام)",
    linkNails: "صفحة تطبيق Nails DZ Tech",
    linkGuide: "دليل مستخدم Salon DZ Tech",
    linkSupport: "صفحة الدعم الفني",
  },
  fr: {
    guideTitle: "Guide de commande et d'activation rapide Salon DZ Tech en Algérie",
    guideIntro:
      "Choisissez comment nous contacter pour commander et activer votre licence Salon DZ Tech ou Nails DZ Tech partout dans les 58 wilayas d'Algérie. Notre équipe vous accompagne de l'essai gratuit jusqu'à la mise en service en moins de 15 minutes.",
    stepsTitle: "Commander et activer votre logiciel en 3 étapes",
    steps: [
      {
        heading: "1. Testez gratuitement pendant 7 jours sur votre PC",
        body: "Téléchargez d'abord l'installateur officiel Windows (Salon DZ Tech Standard, VIP ou Nails DZ Tech) pour vérifier la caisse POS, les rendez-vous et l'écran TV avec vos vrais clients.",
      },
      {
        heading: "2. Écrivez-nous sur WhatsApp (0660 99 67 54) pour choisir votre offre",
        body: "Indiquez la formule souhaitée (mensuelle, annuelle ou à vie) via WhatsApp, Facebook ou Instagram. Nous vous transmettons immédiatement les coordonnées CCP, BaridiMob ou carte bancaire.",
      },
      {
        heading: "3. Recevez votre code d'activation sans perte de données",
        body: "Dès confirmation du règlement, votre code d'activation officiel est livré sur WhatsApp. Saisissez-le dans le logiciel et continuez à travailler en gardant toutes vos données d'essai.",
      },
    ],
    paymentTitle: "Modes de paiement acceptés et horaires d'assistance",
    paymentBody:
      "Nous facilitons l'acquisition de votre licence de gestion de salon en Algérie et à l'international grâce à des moyens de paiement simples et rapides :",
    paymentItems: [
      "Paiement local en Algérie : virement instantané BaridiMob ou versement CCP (Algérie Poste) dans les 58 wilayas.",
      "Paiement international : cartes Visa et Mastercard pour les salons à l'étranger ou les projets sur mesure.",
      "Horaires de réponse : équipe commerciale et support disponibles 7j/7 de 09h00 à 22h00 (heure d'Alger) sur WhatsApp au 0660 99 67 54.",
    ],
    faqTitle: "Questions fréquentes avant de commander",
    faqs: [
      {
        q: "Quel est le délai de réception du code d'activation après paiement ?",
        a: "Après vérification de votre reçu BaridiMob ou CCP, nous générons et envoyons votre code officiel sur WhatsApp en moins de 10 minutes durant nos horaires d'ouverture.",
      },
      {
        q: "L'aide à l'installation thermique est-elle incluse ?",
        a: "Oui, notre équipe vous assiste gratuitement à distance pour installer Salon DZ Tech, calibrer votre imprimante 58 mm / 80 mm et connecter l'écran TV ou WhatsApp.",
      },
      {
        q: "Développez-vous des projets sur mesure pour salons ?",
        a: "Oui, contactez-nous pour discuter de votre idée : nous établissons un devis détaillé avec contrat officiel et livraison complète clé en main.",
      },
    ],
    linksHeading: "Ressources utiles avant de nous contacter",
    linkDownload: "Télécharger l'essai 7 jours",
    linkNails: "Découvrir Nails DZ Tech",
    linkGuide: "Guide utilisateur Salon DZ Tech",
    linkSupport: "Centre de support technique",
  },
  en: {
    guideTitle: "Fast Ordering & License Activation Guide for Salon DZ Tech",
    guideIntro:
      "Choose how to contact us to purchase and activate your Salon DZ Tech or Nails DZ Tech license from any of Algeria's 58 wilayas or internationally. Our team guides you from free trial to full setup in under 15 minutes.",
    stepsTitle: "How to Order & Activate Your Software in 3 Steps",
    steps: [
      {
        heading: "1. Start with the Full 7-Day Free Trial on Windows",
        body: "Download the official installer (Salon DZ Tech Standard, VIP, or Nails DZ Tech) to test POS checkout, appointments, Lounge TV queue, and loyalty features on your real salon PC.",
      },
      {
        heading: "2. Message Us on WhatsApp (+213 660 99 67 54) to Pick a Plan",
        body: "Tell us which edition and billing cycle you want (Monthly, Yearly, or Lifetime) via WhatsApp, Facebook, or Instagram, and we will share our verified BaridiMob, CCP, or card details.",
      },
      {
        heading: "3. Receive Your Activation Code Instantly",
        body: "As soon as your payment receipt is confirmed, we send your official activation code directly on WhatsApp. Enter it once inside Settings and keep 100% of your trial data intact.",
      },
    ],
    paymentTitle: "Accepted Payment Methods & Support Hours",
    paymentBody:
      "We offer reliable local and international payment options tailored to barbershops, beauty salons, and nail businesses across Algeria and abroad:",
    paymentItems: [
      "Local Algeria Payments: Instant BaridiMob transfer or Algérie Poste CCP deposit from all 58 wilayas.",
      "International Payments: Visa and Mastercard supported for international salons and Custom projects.",
      "Availability: Sales and onboarding assistance daily from 09:00 to 22:00 (Algiers time, GMT+1) via WhatsApp at 0660 99 67 54.",
    ],
    faqTitle: "Common Questions Before Ordering",
    faqs: [
      {
        q: "How fast do I receive my activation code after paying?",
        a: "Once we confirm your BaridiMob, CCP, or card receipt, we issue and send your official activation key over WhatsApp within minutes (typically under 10 minutes).",
      },
      {
        q: "Is remote setup help for thermal printers and Lounge TV included?",
        a: "Yes. Free remote onboarding is included with your license to configure 58mm/80mm thermal receipt printers, Lounge TV Wi-Fi pairing, and WhatsApp QR automation.",
      },
      {
        q: "Can I request a custom website or multi-branch salon system?",
        a: "Absolutely. Message our team with your project goals to receive a transparent quote, signed work contract, and 100% full ownership handover.",
      },
    ],
    linksHeading: "Helpful Pages Before You Contact Us",
    linkDownload: "Download 7-Day Free Trial",
    linkNails: "Explore Nails DZ Tech",
    linkGuide: "Salon DZ Tech User Guide",
    linkSupport: "Technical Support Center",
  },
};

export default function ContactContent() {
  const t = useTranslations("buyModal");
  const locale = normalizeLocale(useLocale());
  const guide = CONTACT_GUIDE[locale];

  let message = "";
  if (locale === "ar") {
    message =
      "مرحباً! أنا مهتم بالاستفسار عن برنامج صالون الحلاقة (Salon DZ Tech)";
  } else if (locale === "fr") {
    message =
      "Bonjour ! Je souhaite obtenir des informations sur le logiciel Salon DZ Tech";
  } else {
    message = "Hello! I would like to inquire about Salon DZ Tech software";
  }

  const whatsappUrl = buildWhatsAppUrl(message);

  return (
    <section className="mx-auto max-w-5xl px-4 md:px-6 space-y-14">
      <div>
        <div className="text-center mb-10 mt-6">
          <h1 className="text-3xl sm:text-4xl font-extrabold font-[var(--font-display)] text-[var(--text-primary)] mb-4">
            {t("title")}
          </h1>
          <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed">
            {t("subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* WhatsApp Card */}
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-4 rounded-2xl bg-[#25D366] p-6 sm:p-8 text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#25D366]/20 cursor-pointer"
          >
            <div className="rounded-full bg-white/20 p-4 transition-transform duration-300 group-hover:scale-110">
              <FaWhatsapp className="h-12 w-12" />
            </div>
            <span className="text-xl font-bold">{t("whatsapp")}</span>
            <span className="text-sm font-semibold tracking-wide" dir="ltr">
              {OFFICIAL_WHATSAPP_DISPLAY}
            </span>
            <span className="text-sm text-white/90 text-center">
              {t("chatDescription")}
            </span>
          </motion.a>

          {/* Facebook Card */}
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            href={SOCIAL_LINKS.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-4 rounded-2xl bg-[#1877F2] p-6 sm:p-8 text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#1877F2]/20 cursor-pointer"
          >
            <div className="rounded-full bg-white/20 p-4 transition-transform duration-300 group-hover:scale-110">
              <FaFacebook className="h-12 w-12" />
            </div>
            <span className="text-xl font-bold">{t("facebook")}</span>
            <span className="text-sm text-white/90 text-center">
              {t("chatDescription")}
            </span>
          </motion.a>

          {/* Instagram Card */}
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            href={SOCIAL_LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-4 rounded-2xl bg-gradient-to-tr from-[#FFDC80] via-[#F56040] to-[#833AB4] p-6 sm:p-8 text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#F56040]/20 cursor-pointer"
          >
            <div className="rounded-full bg-white/20 p-4 transition-transform duration-300 group-hover:scale-110">
              <FaInstagram className="h-12 w-12" />
            </div>
            <span className="text-xl font-bold">{t("instagram")}</span>
            <span className="text-sm text-white/90 text-center">
              {t("chatDescription")}
            </span>
          </motion.a>
        </div>

        {/* Official Video & Community Channels */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <a
            href={SOCIAL_LINKS.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="apple-card flex items-center justify-center gap-3 rounded-2xl p-4 font-bold text-foreground hover:border-[#FF0000]/50 transition-colors"
          >
            <FaYoutube className="h-6 w-6 text-[#FF0000]" />
            <span>YouTube — @SalonDZtech</span>
          </a>
          <a
            href={SOCIAL_LINKS.tiktok}
            target="_blank"
            rel="noopener noreferrer"
            className="apple-card flex items-center justify-center gap-3 rounded-2xl p-4 font-bold text-foreground hover:border-brand-green/50 transition-colors"
          >
            <FaTiktok className="h-6 w-6 text-foreground" />
            <span>TikTok — @salondztech</span>
          </a>
        </div>
      </div>

      {/* Structured H2 Ordering, Payment & Activation Guide (fixes h1->h3 skip & thin page) */}
      <div className="space-y-8 text-start">
        <div className="apple-card rounded-3xl p-6 sm:p-8 border border-black/[0.08] dark:border-white/[0.1] space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-[var(--font-display)] text-foreground mb-2">
              {guide.guideTitle}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {guide.guideIntro}
            </p>
          </div>

          <div className="space-y-4 pt-2 border-t border-black/[0.06] dark:border-white/[0.08]">
            <h3 className="text-lg font-extrabold text-foreground">
              {guide.stepsTitle}
            </h3>
            <div className="grid gap-4 md:grid-cols-3">
              {guide.steps.map((st) => (
                <div
                  key={st.heading}
                  className="rounded-2xl border border-black/[0.06] dark:border-white/[0.08] bg-white/70 dark:bg-white/[0.02] p-4 space-y-2"
                >
                  <p className="text-sm font-bold text-foreground">
                    {st.heading}
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {st.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-black/[0.06] dark:border-white/[0.08]">
            <h3 className="text-lg font-extrabold text-foreground">
              {guide.paymentTitle}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {guide.paymentBody}
            </p>
            <ul className="space-y-2 ps-5 list-disc text-sm text-muted-foreground leading-relaxed">
              {guide.paymentItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sales FAQs */}
        <div className="apple-card rounded-3xl p-6 sm:p-8 border border-black/[0.08] dark:border-white/[0.1] space-y-5">
          <h2 className="text-xl sm:text-2xl font-extrabold font-[var(--font-display)] text-foreground">
            {guide.faqTitle}
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {guide.faqs.map((faq) => (
              <div
                key={faq.q}
                className="rounded-2xl border border-black/[0.06] dark:border-white/[0.08] p-4 space-y-2"
              >
                <h3 className="text-sm font-bold text-foreground leading-snug">
                  {faq.q}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Helpful Internal Links */}
        <div className="text-center space-y-3 pt-2">
          <h2 className="text-lg font-extrabold text-foreground">
            {guide.linksHeading}
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/download"
              className="apple-btn-primary apple-press px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold"
            >
              {guide.linkDownload}
            </Link>
            <Link
              href="/nails"
              className="apple-card px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold border border-pink-500/30 text-pink-600 dark:text-pink-400"
            >
              {guide.linkNails}
            </Link>
            <Link
              href="/guide"
              className="apple-card px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold border border-black/10 dark:border-white/15"
            >
              {guide.linkGuide}
            </Link>
            <Link
              href="/support"
              className="apple-card px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold border border-black/10 dark:border-white/15"
            >
              {guide.linkSupport}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
