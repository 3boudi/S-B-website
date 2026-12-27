"use client";

import Script from "next/script";
import { useRef, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import {
  Mail,
  Send,
  CheckCircle2,
  AlertCircle,
  BookOpen,
  LifeBuoy,
  ExternalLink,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { Link } from "@/i18n/routing";

const SUPPORT_EMAIL = "salonalgerian@gmail.com";
const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

type TurnstileWidgetId = string;
type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      action: string;
      callback: (token: string) => void;
      "expired-callback"?: () => void;
      "error-callback"?: () => void;
    }
  ) => TurnstileWidgetId;
  reset: (widgetId: TurnstileWidgetId) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

export default function SupportContent() {
  const t = useTranslations("supportPage");
  const locale = useLocale();
  const subjectOptions = t.raw("subjectOptions") as string[];

  const turnstileContainer = useRef<HTMLDivElement>(null);
  const supportWidgetId = useRef<TurnstileWidgetId | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState(subjectOptions[0] || "Support");
  const [message, setMessage] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "fallback" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const renderTurnstile = () => {
    if (
      !TURNSTILE_SITE_KEY ||
      !turnstileContainer.current ||
      supportWidgetId.current !== null ||
      !window.turnstile
    ) {
      return;
    }
    supportWidgetId.current = window.turnstile.render(
      turnstileContainer.current,
      {
        sitekey: TURNSTILE_SITE_KEY,
        action: "support",
        callback: (tok: string) => setTurnstileToken(tok),
        "expired-callback": () => setTurnstileToken(""),
        "error-callback": () => setTurnstileToken(""),
      }
    );
  };

  const buildMailtoHref = () => {
    const bodyLines = [
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone/WhatsApp: ${phone}` : null,
      `Language: ${locale}`,
      "",
      message,
    ]
      .filter((line) => line !== null)
      .join("\n");

    return `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
      `[salondztech Support] ${subject}`
    )}&body=${encodeURIComponent(bodyLines)}`;
  };

  const whatsappText =
    locale === "ar"
      ? "مرحباً فريق الدعم الفني لـ salondztech، أحتاج إلى مساعدة في:"
      : locale === "fr"
      ? "Bonjour l'équipe support salondztech, j'ai besoin d'aide concernant :"
      : "Hello salondztech Support Team, I need help with:";

  const whatsappUrl = `https://wa.me/213660996754?text=${encodeURIComponent(
    whatsappText
  )}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      setErrorMsg(t("errorRequired"));
      return;
    }

    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      setStatus("error");
      setErrorMsg(t("errorCaptcha"));
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          subject,
          message: message.trim(),
          locale,
          token: turnstileToken,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        unconfigured?: boolean;
        error?: string;
      };

      if (res.ok && data.ok) {
        setStatus("success");
        return;
      }

      if (res.status === 503 || data.unconfigured) {
        setStatus("fallback");
        return;
      }

      setStatus("error");
      setErrorMsg(data.error || t("errorGeneric"));
    } catch {
      setStatus("error");
      setErrorMsg(t("errorGeneric"));
    } finally {
      if (supportWidgetId.current !== null && window.turnstile) {
        window.turnstile.reset(supportWidgetId.current);
        setTurnstileToken("");
      }
    }
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setPhone("");
    setMessage("");
    setErrorMsg("");
    setTurnstileToken("");
    setStatus("idle");
    if (supportWidgetId.current !== null && window.turnstile) {
      window.turnstile.reset(supportWidgetId.current);
    }
  };

  return (
    <section className="mx-auto max-w-5xl px-4 md:px-6">
      {TURNSTILE_SITE_KEY && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          onReady={renderTurnstile}
        />
      )}

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-12 mt-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full apple-glass border-black/[0.06] dark:border-white/[0.1] text-brand-green text-xs font-semibold tracking-wider uppercase mb-4 shadow-xs">
          <LifeBuoy className="h-3.5 w-3.5" />
          <span>{t("badge")}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-[var(--font-display)] text-[var(--text-primary)] tracking-tight mb-4">
          {t("title")}
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
          {t("subtitle")}
        </p>
      </div>

      {/* Main Layout: Support Email Form + Direct Channels */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
        {/* Support Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-3 rounded-3xl apple-card apple-specular-edge p-6 sm:p-8 shadow-xl border border-black/[0.08] dark:border-white/[0.1]"
        >
          <div className="mb-6">
            <h2 className="text-xl font-bold font-[var(--font-display)] text-[var(--text-primary)]">
              {t("formTitle")}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
              {t("formSubtitle")}
            </p>
          </div>

          {status === "success" ? (
            <div className="py-10 text-center space-y-4">
              <div className="mx-auto h-14 w-14 rounded-2xl bg-brand-green/15 text-brand-green flex items-center justify-center">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-[var(--text-primary)]">
                {t("successTitle")}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto">
                {t("successDesc")}
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="apple-btn-primary apple-press px-6 h-11 rounded-2xl text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                {t("sendAnother")}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5">
                    {t("nameLabel")} *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t("namePlaceholder")}
                    className="w-full h-11 px-4 rounded-xl apple-glass border border-black/[0.1] dark:border-white/[0.12] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-brand-green/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5">
                    {t("emailLabel")} *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t("emailPlaceholder")}
                    className="w-full h-11 px-4 rounded-xl apple-glass border border-black/[0.1] dark:border-white/[0.12] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-brand-green/50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5">
                    {t("phoneLabel")}
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t("phonePlaceholder")}
                    className="w-full h-11 px-4 rounded-xl apple-glass border border-black/[0.1] dark:border-white/[0.12] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-brand-green/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5">
                    {t("subjectLabel")}
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl apple-glass border border-black/[0.1] dark:border-white/[0.12] text-sm text-[var(--text-primary)] bg-background focus:outline-none focus:ring-2 focus:ring-brand-green/50"
                  >
                    {subjectOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5">
                  {t("messageLabel")} *
                </label>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t("messagePlaceholder")}
                  className="w-full p-4 rounded-xl apple-glass border border-black/[0.1] dark:border-white/[0.12] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-brand-green/50 resize-y"
                />
              </div>

              {TURNSTILE_SITE_KEY && (
                <div ref={turnstileContainer} className="pt-1" />
              )}

              {status === "error" && errorMsg && (
                <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/25 text-red-600 dark:text-red-400 text-xs sm:text-sm">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {status === "fallback" && (
                <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/25 space-y-3 text-xs sm:text-sm">
                  <p className="text-[var(--text-primary)] font-medium">
                    {t("fallbackNotice")}
                  </p>
                  <a
                    href={buildMailtoHref()}
                    className="apple-btn-primary apple-press px-5 h-10 rounded-xl text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Mail className="h-4 w-4" />
                    <span>{t("openMailApp")}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}

              <button
                type="submit"
                disabled={
                  status === "submitting" ||
                  (Boolean(TURNSTILE_SITE_KEY) && !turnstileToken)
                }
                className="w-full apple-btn-primary apple-press h-12 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg cursor-pointer disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                <span>
                  {status === "submitting" ? t("sendingBtn") : t("submitBtn")}
                </span>
              </button>
            </form>
          )}
        </motion.div>

        {/* Direct Support Channels */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[var(--text-muted)] px-1">
            {t("directTitle")}
          </h2>

          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="block rounded-2xl apple-card p-5 border border-black/[0.08] dark:border-white/[0.1] hover:border-brand-green/50 transition-all group"
          >
            <div className="flex items-center gap-3.5">
              <div className="h-11 w-11 rounded-xl bg-brand-green/12 text-brand-green flex items-center justify-center shrink-0">
                <Mail className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-[var(--text-primary)] group-hover:text-brand-green transition-colors">
                  {t("emailCardTitle")}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {t("emailCardDesc")}
                </p>
                <p className="text-xs font-semibold text-brand-green mt-1 truncate">
                  {SUPPORT_EMAIL}
                </p>
              </div>
            </div>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-2xl apple-card p-5 border border-black/[0.08] dark:border-white/[0.1] hover:border-[#25D366]/60 transition-all group"
          >
            <div className="flex items-center gap-3.5">
              <div className="h-11 w-11 rounded-xl bg-[#25D366]/15 text-[#25D366] flex items-center justify-center shrink-0">
                <FaWhatsapp className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-[var(--text-primary)] group-hover:text-[#25D366] transition-colors">
                  {t("whatsappCardTitle")}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {t("whatsappCardDesc")}
                </p>
                <p className="text-xs font-semibold text-[#25D366] mt-1" dir="ltr">
                  +213 660 99 67 54
                </p>
              </div>
            </div>
          </a>

          <Link
            href="/guide"
            className="block rounded-2xl apple-card p-5 border border-black/[0.08] dark:border-white/[0.1] hover:border-brand-green/50 transition-all group"
          >
            <div className="flex items-center gap-3.5">
              <div className="h-11 w-11 rounded-xl bg-brand-green/12 text-brand-green flex items-center justify-center shrink-0">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-[var(--text-primary)] group-hover:text-brand-green transition-colors">
                  {t("guideCardTitle")}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {t("guideCardDesc")}
                </p>
                <span className="inline-block text-xs font-semibold text-brand-green mt-1">
                  {t("viewGuide")} →
                </span>
              </div>
            </div>
          </Link>
        </div>
      </div>

      {/* Self-Service Technical Knowledge Base (AR / FR / EN — 550+ words, H2/H3 hierarchy) */}
      <div className="mt-14 apple-card rounded-3xl p-6 sm:p-8 border border-black/[0.08] dark:border-white/[0.1] text-start space-y-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-[var(--font-display)] text-[var(--text-primary)] mb-2">
            {locale === "ar"
              ? "دليل حل المشاكل السريع لنظام salondztech"
              : locale === "fr"
              ? "Dépannage rapide et support technique salondztech"
              : "Quick Troubleshooting & Technical Support Hub"}
          </h2>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {locale === "ar"
              ? "قبل إرسال تذكرة دعم فني، يمكنك مراجعة هذه الحلول الفورية لأكثر الاستفسارات شيوعاً حول نظام salondztech (Salon DZ Tech و Nails DZ Tech) على ويندوز 10 و11. وفريق الدعم الفني متاح يومياً عبر واتساب 0660 99 67 54 للمساعدة المباشرة عن بُعد."
              : locale === "fr"
              ? "Avant d'ouvrir un ticket de support technique, consultez ces solutions rapides pour le logiciel salondztech (Salon DZ Tech et Nails DZ Tech) sur Windows 10 et 11. Notre équipe technique répond également tous les jours sur WhatsApp au 0660 99 67 54."
              : "Before submitting a technical support ticket for salondztech (Salon DZ Tech & Nails DZ Tech), check these quick verified fixes for Windows 10/11. Our support engineers also assist remotely every day via WhatsApp at +213 660 99 67 54."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {(locale === "ar"
            ? [
                {
                  title: "تفعيل الرخصة وظهور رسالة Windows SmartScreen",
                  body: "عند فتح مثبّت salondztech لأول مرة على ويندوز، قد تظهر شاشة الحماية الزرقاء لأن التطبيق محلي جديد. اضغط «معلومات إضافية» ثم «تشغيل على أي حال»، وبعد التثبيت أدخل كود التفعيل مع توفر الإنترنت للحظة واحدة فقط.",
                },
                {
                  title: "ضبط طابعة الوصولات الحرارية (58mm و 80mm)",
                  body: "تأكّد من تثبيت تعريف الطابعة الحرارية في Windows ثم اختر اسم الطابعة وحجم الورق (58mm أو 80mm) من قسم الإعدادات داخل البرنامج. يدعم النظام الطباعة التلقائية الفورية فور تأكيد الدفع في الكاش POS.",
                },
                {
                  title: "ربط شاشة طابور الانتظار Smart TV عبر Wi-Fi أو HDMI",
                  body: "لبث شاشة الطابور لاسلكياً، تأكّد أن الحاسوب والتلفاز الذكي متصلان بنفس شبكة الواي فاي في الصالون ثم امسح رمز QR أو أدخل الكود المكوّن من 4 أرقام في salondz.tech/tv لتتحدث الأرقام لحظياً.",
                },
                {
                  title: "إعادة ربط شات بوت واتساب وتطبيق الزبائن (VIP)",
                  body: "إذا توقف بوت واتساب بسبب تسجيل الخروج من الهاتف، افتح إعدادات واتساب في البرنامج واضغط إعادة الربط لمسح رمز QR جديد. وتُحدَّث ساعات العمل والخدمات لحظياً في تطبيق الزبائن والمتابعة عن بُعد.",
                },
                {
                  title: "النسخ الاحتياطي ونقل قاعدة البيانات (.db) لحاسوب جديد",
                  body: "يعمل نظام salondztech محلياً 100% على جهازك؛ لحماية بيانات الزبائن والمواعيد والأرباح احفظ نسخة احتياطية أسبوعية لملف قاعدة البيانات من صفحة الإعدادات على مفتاح USB أو Google Drive.",
                },
                {
                  title: "التحديثات التلقائية والإشعارات في الخلفية",
                  body: "يفحص التطبيق التحديثات تلقائياً في الخلفية ويحمّلها دون مساس ببياناتك، وعند انتهاء التحميل اضغط زر «إعادة التشغيل للتحديث». ولضمان وصول إشعارات ويندوز الفورية، فعّل صلاحية الإشعارات في إعدادات النظام.",
                },
              ]
            : locale === "fr"
            ? [
                {
                  title: "Activation de licence et fenêtre Windows SmartScreen",
                  body: "Lors de la première installation de salondztech sur Windows, cliquez sur « Informations complémentaires » puis « Exécuter quand même » si SmartScreen apparaît. Saisissez ensuite votre code d'activation avec une connexion internet ponctuelle.",
                },
                {
                  title: "Configuration des imprimantes thermiques 58 mm / 80 mm",
                  body: "Installez le pilote de votre imprimante thermique sous Windows puis sélectionnez-la dans les Paramètres de salondztech avec la largeur de papier adaptée pour imprimer chaque ticket automatiquement après encaissement.",
                },
                {
                  title: "Connexion de l'écran TV file d'attente (Wi-Fi ou HDMI)",
                  body: "Connectez votre PC et votre Smart TV au même Wi-Fi local, puis scannez le QR code affiché dans l'onglet File d'attente ou saisissez le code à 4 chiffres sur salondz.tech/tv pour une synchronisation en direct.",
                },
                {
                  title: "Reconnexion du Chatbot WhatsApp et du Portail Client (VIP)",
                  body: "Si la session WhatsApp est déconnectée depuis votre téléphone, générez un nouveau QR code dans les paramètres WhatsApp. Vos horaires d'ouverture et services restent synchronisés en temps réel avec le portail clients.",
                },
                {
                  title: "Sauvegarde locale (.db) et migration vers un autre PC",
                  body: "Votre base SQLite salondztech reste 100% locale sur votre ordinateur. Exportez régulièrement une copie de sauvegarde depuis les Paramètres vers une clé USB afin de restaurer clients et finances en un clic si besoin.",
                },
                {
                  title: "Mises à jour automatiques et notifications Windows",
                  body: "Le logiciel télécharge silencieusement les nouvelles versions sans toucher à votre base de données : cliquez simplement sur « Redémarrer pour mettre à jour » et autorisez les notifications Windows pour recevoir chaque demande.",
                },
              ]
            : [
                {
                  title: "License Activation & Windows SmartScreen Prompt",
                  body: "On first launch of the salondztech Windows installer, click 'More info' and 'Run anyway' if Windows SmartScreen appears. Enter your activation code while briefly online to bind your license securely.",
                },
                {
                  title: "Thermal Receipt Printer Setup (58mm & 80mm)",
                  body: "Verify your thermal printer driver is installed in Windows, then pick the printer name and roll width (58mm or 80mm) inside salondztech Settings to enable instant automatic receipts after POS checkout.",
                },
                {
                  title: "Connecting the Lounge TV Queue Display (Wi-Fi or HDMI)",
                  body: "Make sure your salon PC and Smart TV share the same Wi-Fi router, then scan the QR code or enter the 4-digit pairing code at salondz.tech/tv so ticket calls update in real time.",
                },
                {
                  title: "Re-pairing WhatsApp AI Bot & VIP Client Portal",
                  body: "If WhatsApp disconnects after phone security changes, re-scan the fresh QR code inside Settings. Opening hours, services, and queue availability stay synced live with your VIP client portal and remote dashboard.",
                },
                {
                  title: "Offline Database Backups (.db) & Moving to a New PC",
                  body: "Because salondztech stores your salon data 100% locally in SQLite, export a weekly backup copy from Settings to a USB drive so you can restore all clients, bookings, and accounting records effortlessly.",
                },
                {
                  title: "Silent Auto-Updates & Background Windows Notifications",
                  body: "Updates download automatically in the background without altering local data—click 'Restart to update' whenever ready, and keep Windows Notifications enabled so booking and queue alerts appear immediately.",
                },
              ]
          ).map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-black/[0.06] dark:border-white/[0.08] bg-white/70 dark:bg-white/[0.02] p-5 space-y-2"
            >
              <h3 className="text-sm sm:text-base font-bold text-[var(--text-primary)] leading-snug">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {item.body}
              </p>
            </div>
          ))}
        </div>

        <p className="pt-4 border-t border-black/[0.06] dark:border-white/[0.08] text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
          {locale === "ar"
            ? "لأي عطل تقني إضافي أو استفسار حول تحديثات Salon DZ Tech أو Nails DZ Tech، تواصل مباشرة مع فريق الدعم الفني بالجزائر عبر واتساب 0660 99 67 54 أو أرفق لقطة شاشة في النموذج أعلاه وسنتدخل معك عن بُعد في أسرع وقت لضمان استمرار عمل صالونك دون توقف."
            : locale === "fr"
            ? "Pour toute question technique supplémentaire sur Salon DZ Tech ou Nails DZ Tech, contactez notre support technique en Algérie via WhatsApp au 0660 99 67 54 ou envoyez votre demande via le formulaire ci-dessus pour une prise en charge rapide à distance."
            : "Need hands-on technical support for Salon DZ Tech or Nails DZ Tech? Message our Algerian engineering team directly on WhatsApp (+213 660 99 67 54) or submit the support form above with your Windows version and error details for fast remote assistance across all 58 wilayas."}
        </p>
      </div>
    </section>
  );
}
