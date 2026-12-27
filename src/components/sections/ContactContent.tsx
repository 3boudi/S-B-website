"use client";
// Design intent: Direct official messaging cards + verified social media links on /contact.
// Accessibility: proper labeling, targets open in new tabs with rel="noopener noreferrer".

import { useTranslations, useLocale } from "next-intl";
import {
  FaWhatsapp,
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaTiktok,
} from "react-icons/fa";
import { motion } from "framer-motion";
import {
  buildWhatsAppUrl,
  OFFICIAL_WHATSAPP_DISPLAY,
  SOCIAL_LINKS,
} from "@/lib/seo";

export default function ContactContent() {
  const t = useTranslations("buyModal");
  const locale = useLocale();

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
    <section className="mx-auto max-w-4xl px-4 md:px-6">
      <div className="text-center mb-12 mt-10">
        <h1 className="text-3xl sm:text-4xl font-bold font-[var(--font-display)] text-[var(--text-primary)] mb-4">
          {t("title")}
        </h1>
        <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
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
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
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
    </section>
  );
}
