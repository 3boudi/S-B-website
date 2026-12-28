"use client";
// Design intent: Featherlight sticky navigation bar with zero framer-motion bundle overhead.
// Pure CSS GPU transitions + passive scroll listener keep Home and subpages ultra-fast.

import { useState, useEffect } from "react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { Menu, X, ShoppingCart, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ui/ThemeToggle";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import { Link, usePathname } from "@/i18n/routing";
import { useBuyModal } from "@/components/ui/BuyModal";

const NAV_ITEMS = [
  { key: "features", href: "features" },
  { key: "pricing", href: "pricing" },
  { key: "faq", href: "faq" },
  { key: "nailsApp", href: "nails" },
  { key: "guide", href: "guide" },
  { key: "tutorials", href: "tutorials" },
] as const;

export default function Navbar() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const isRtl = locale === "ar";
  const pathname = usePathname();
  const activeNav = pathname.startsWith("/features")
    ? "features"
    : pathname.startsWith("/pricing")
    ? "pricing"
    : pathname.startsWith("/faq")
    ? "faq"
    : pathname.includes("/nails")
    ? "nailsApp"
    : pathname.includes("guide")
    ? "guide"
    : pathname.includes("tutorials")
    ? "tutorials"
    : null;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openModal } = useBuyModal();

  // Lightweight passive scroll listener (zero framer-motion runtime cost)
  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 20;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open + Escape close
  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-white/92 dark:bg-[#050c08]/92 backdrop-blur-xl border-b border-black/[0.08] dark:border-white/[0.1] shadow-[0_4px_24px_-4px_rgba(0,0,0,0.08)]"
            : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
          {/* Logo */}
          <Link
            href="/"
            prefetch={true}
            className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl apple-press"
          >
            <Image
              src="/logo.png"
              alt="salondztech logo"
              width={38}
              height={38}
              className="rounded-xl shadow-xs"
            />
            <span className="text-lg font-bold tracking-tight font-[var(--font-display)] text-foreground">
              Salon DZ tech
            </span>
          </Link>

          {/* Desktop Nav: Centered Apple Pill Group */}
          <div className="relative hidden md:flex items-center gap-1 p-1 rounded-full bg-black/[0.03] dark:bg-white/[0.04] border border-black/[0.06] dark:border-white/[0.08] backdrop-blur-md">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.key;
              return (
                <Link
                  key={item.key}
                  href={`/${item.href}`}
                  prefetch={true}
                  onClick={handleNavClick}
                  className={`relative rounded-full px-3 py-1.5 text-xs whitespace-nowrap transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green ${
                    isActive
                      ? "apple-btn-primary text-white font-bold shadow-xs"
                      : "text-slate-700 dark:text-slate-300 font-semibold hover:bg-brand-green/10 hover:text-brand-green"
                  }`}
                >
                  {t(item.key)}
                </Link>
              );
            })}
          </div>

          {/* Desktop Right: Apple Functional Layer */}
          <div className="hidden md:flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />

            <Button
              variant="outline"
              size="sm"
              className="rounded-full h-9 px-4 text-xs font-semibold border-black/[0.08] dark:border-white/[0.1] bg-black/[0.02] dark:bg-white/[0.04] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-all cursor-pointer apple-press"
              asChild
            >
              <Link href="/download" prefetch={true}>
                <Download className="h-3.5 w-3.5" />
                {t("download")}
              </Link>
            </Button>

            <button
              onClick={() => openModal()}
              className="apple-btn-primary apple-press rounded-full h-9 px-4 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <ShoppingCart className="h-3.5 w-3.5" />
              <span>{t("buy")}</span>
            </button>
          </div>

          {/* Mobile Quick Controls: Theme Toggle + 44pt Accessible Hamburger */}
          <div className="flex md:hidden items-center gap-1.5">
            <ThemeToggle />
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-black/[0.05] dark:hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Sheet (Pure CSS GPU Drawer — Zero framer-motion Overhead) */}
      <div
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-50 md:hidden transition-opacity duration-250 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-black/45 backdrop-blur-md"
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={`absolute end-0 top-0 h-full w-[84%] max-w-sm apple-glass-prominent border-s border-black/[0.08] dark:border-white/[0.1] p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl flex flex-col justify-between overflow-y-auto transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            mobileOpen
              ? "translate-x-0"
              : isRtl
                ? "-translate-x-full"
                : "translate-x-full"
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-black/[0.06] dark:border-white/[0.08]">
              <div className="flex items-center gap-2.5">
                <Image
                  src="/logo.png"
                  alt="salondztech logo"
                  width={34}
                  height={34}
                  className="rounded-lg"
                />
                <span className="text-base font-bold tracking-tight font-[var(--font-display)]">
                  Salon DZ tech
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-black/[0.05] dark:hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeNav === item.key;
                return (
                  <Link
                    key={item.key}
                    href={`/${item.href}`}
                    prefetch={true}
                    onClick={handleNavClick}
                    className={`min-h-[48px] rounded-xl px-4 py-3 text-sm font-semibold transition-all flex items-center justify-between ${
                      isActive
                        ? "bg-brand-green/15 text-brand-green font-bold border border-brand-green/30"
                        : "text-foreground hover:bg-brand-green/10 hover:text-brand-green"
                    }`}
                  >
                    <span>{t(item.key)}</span>
                    <span
                      className={
                        isActive
                          ? "text-brand-green font-bold text-sm"
                          : "text-muted-foreground text-sm"
                      }
                    >
                      {isRtl ? "‹" : "›"}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="pt-5 mt-6 border-t border-black/[0.06] dark:border-white/[0.08] flex flex-col gap-3">
            <div className="flex items-center justify-between px-1 mb-1">
              <span className="text-xs font-semibold text-muted-foreground">
                {t("settingsLabel")}
              </span>
              <div className="flex items-center gap-2">
                <LanguageSwitcher />
                <ThemeToggle />
              </div>
            </div>

            <Button
              variant="outline"
              className="w-full h-12 rounded-xl text-sm font-semibold border-black/[0.08] dark:border-white/[0.1]"
              asChild
            >
              <Link href="/download" prefetch={true} onClick={() => setMobileOpen(false)}>
                <Download className="h-4 w-4" />
                {t("download")}
              </Link>
            </Button>

            <button
              type="button"
              className="apple-btn-primary apple-press w-full h-12 rounded-xl text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
              onClick={() => {
                setMobileOpen(false);
                openModal();
              }}
            >
              <ShoppingCart className="h-4 w-4" />
              <span>{t("buy")}</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
