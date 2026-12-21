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
  QrCode,
  BellRing,
} from "lucide-react";
import FeatureCarousel, { type FeatureCarouselItem } from "./FeatureCarousel";

type FeatureGroup = "all" | "operations" | "growth";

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
  clientPortal: QrCode,
  smartUpdates: BellRing,
  multilang: Globe,
};

const OPERATIONS_KEYS = new Set([
  "dashboard",
  "pos",
  "appointments",
  "queue",
  "payroll",
  "inventory",
  "smartUpdates",
]);

const GROWTH_KEYS = new Set([
  "clientPortal",
  "remoteAccess",
  "whatsapp",
  "chatbot",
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
  }>;

  const carouselItems = useMemo<FeatureCarouselItem[]>(() => {
    return list
      .filter((item) => {
        if (activeGroup === "all") return true;
        if (activeGroup === "operations") return OPERATIONS_KEYS.has(item.key);
        return GROWTH_KEYS.has(item.key);
      })
      .map((item) => ({
        key: item.key,
        title: item.title,
        description: item.description,
        sceneImage: `/images/features/scenes/${item.key}.webp`,
        icon: ICON_MAP[item.key] ?? LayoutDashboard,
      }));
  }, [list, activeGroup]);

  return (
    <section
      id="features"
      className="py-14 sm:py-20 md:py-28 relative overflow-hidden scroll-mt-20"
    >
      {/* Hairline subtle background grid */}
      <div className="absolute inset-0 hairline-grid opacity-30 pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 md:px-6 relative z-10">
        {/* Header with Localized Status Capsule */}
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
                className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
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

        {/* Clean 60fps Interactive Feature Carousel */}
        <FeatureCarousel items={carouselItems} isRtl={isRtl} />
      </div>
    </section>
  );
}
