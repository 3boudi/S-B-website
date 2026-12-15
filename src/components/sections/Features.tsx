"use client";

import { useState, useMemo } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  LayoutDashboard,
  CreditCard,
  CalendarCheck,
  Users,
  Package,
  Star,
  BarChart3,
  Globe,
  MessageSquare,
  Bot,
  ListOrdered,
  Smartphone,
} from "lucide-react";
import FeatureCarousel, { type FeatureCarouselItem } from "./FeatureCarousel";

type FeatureGroup = "all" | "operations" | "growth";
type SalonTypeKey = "barber" | "women" | "nails" | "spa";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  dashboard: LayoutDashboard,
  pos: CreditCard,
  appointments: CalendarCheck,
  queue: ListOrdered,
  payroll: Users,
  inventory: Package,
  loyalty: Star,
  analytics: BarChart3,
  whatsapp: MessageSquare,
  chatbot: Bot,
  remoteAccess: Smartphone,
  multilang: Globe,
};

const SALON_TYPE_MAP: Record<string, SalonTypeKey> = {
  dashboard: "barber",
  pos: "women",
  appointments: "spa",
  queue: "barber",
  payroll: "women",
  inventory: "nails",
  loyalty: "nails",
  analytics: "spa",
  whatsapp: "barber",
  chatbot: "women",
  remoteAccess: "nails",
  multilang: "spa",
};

const OPERATIONS_KEYS = new Set([
  "dashboard",
  "pos",
  "appointments",
  "queue",
  "payroll",
  "inventory",
]);

const GROWTH_KEYS = new Set([
  "whatsapp",
  "chatbot",
  "remoteAccess",
  "loyalty",
  "analytics",
  "multilang",
]);

const FILTER_TABS: FeatureGroup[] = ["all", "operations", "growth"];

export default function Features() {
  const t = useTranslations("features");
  const locale = useLocale();
  const isRtl = locale === "ar";
  const [activeGroup, setActiveGroup] = useState<FeatureGroup>("all");

  const list = t.raw("list") as Array<{
    key: string;
    title: string;
    description: string;
    badge?: string;
  }>;

  const salonTypes = t.raw("salonTypes") as Record<SalonTypeKey, string>;

  const carouselItems = useMemo<FeatureCarouselItem[]>(() => {
    return list
      .filter((item) => {
        if (activeGroup === "all") return true;
        if (activeGroup === "operations") return OPERATIONS_KEYS.has(item.key);
        return GROWTH_KEYS.has(item.key);
      })
      .map((item) => {
        const salonTypeKey: SalonTypeKey = SALON_TYPE_MAP[item.key] ?? "barber";
        return {
          key: item.key,
          title: item.title,
          description: item.description,
          badge: item.badge,
          salonTypeLabel: salonTypes[salonTypeKey],
          sceneImage: `/images/features/scenes/${item.key}.webp`,
          captureImage: `/images/features/captures/${item.key}.webp`,
          icon: ICON_MAP[item.key] ?? LayoutDashboard,
        };
      });
  }, [list, activeGroup, salonTypes]);

  return (
    <section
      id="features"
      className="py-14 sm:py-20 md:py-28 relative overflow-hidden scroll-mt-20"
    >
      {/* Hairline subtle background grid */}
      <div className="absolute inset-0 hairline-grid opacity-30 pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 md:px-6 relative z-10">
        {/* Header with Localized Apple Status Capsule */}
        <div className="mx-auto max-w-2xl text-center mb-8 sm:mb-10 space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full apple-glass border-black/[0.06] dark:border-white/[0.1] text-brand-green text-xs font-semibold tracking-wider uppercase shadow-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
            <span>{t("eyebrow")}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-[var(--font-display)] text-[var(--text-primary)]">
            {t("title")}
          </h2>
          <p className="text-sm sm:text-lg text-[var(--text-secondary)] max-w-xl mx-auto leading-relaxed">
            {t("subtitle")}
          </p>
        </div>

        {/* Ergonomic Swipeable Filter Pills */}
        <div
          role="tablist"
          aria-label={t("eyebrow")}
          className="mb-6 sm:mb-9 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar pb-1"
        >
          {FILTER_TABS.map((tab) => {
            const active = activeGroup === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveGroup(tab)}
                className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? "bg-[#25d366] border-[#25d366] text-[#050505] shadow-sm shadow-[#25d366]/25"
                    : "apple-glass border-black/10 dark:border-white/15 text-foreground/75 hover:border-brand-green/45 hover:text-foreground"
                }`}
              >
                {t(`tabs.${tab}`)}
              </button>
            );
          })}
        </div>

        {/* Interactive Brand-Adapted Feature Carousel */}
        <FeatureCarousel
          items={carouselItems}
          isRtl={isRtl}
          offlineBadge={t("offlineBadge")}
          includedBadge={t("includedBadge")}
          realAppCaptureLabel={t("realAppCapture")}
          zoomCaptureLabel={t("zoomCapture")}
          closeLightboxLabel={t("closeLightbox")}
          prevFeatureLabel={t("prevFeature")}
          nextFeatureLabel={t("nextFeature")}
        />
      </div>
    </section>
  );
}
