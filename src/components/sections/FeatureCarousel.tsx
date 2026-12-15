"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { cn } from "@/lib/utils";

export interface FeatureCarouselItem {
  key: string;
  title: string;
  description: string;
  sceneImage: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface FeatureCarouselProps {
  items: FeatureCarouselItem[];
  isRtl: boolean;
}

const AUTO_PLAY_INTERVAL = 3000;
const ITEM_HEIGHT_DESKTOP = 62;
const ITEM_HEIGHT_MOBILE = 52;
const WHEEL_OFFSETS = [-3, -2, -1, 0, 1, 2, 3] as const;
const CARD_OFFSETS = [-2, -1, 0, 1, 2] as const;

const mod = (n: number, m: number) => ((n % m) + m) % m;

export function FeatureCarousel({ items, isRtl }: FeatureCarouselProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const [step, setStep] = useState(0);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isCompactViewport, setIsCompactViewport] = useState(false);

  const count = items.length;
  const itemsSignature = items.map((i) => i.key).join("|");

  // Reset cleanly whenever filter tab changes
  useEffect(() => {
    setStep(0);
  }, [itemsSignature]);

  // Media queries: reduced motion + compact viewport height
  useEffect(() => {
    const mqCompact = window.matchMedia("(max-width: 1023px)");
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncCompact = () => setIsCompactViewport(mqCompact.matches);
    const syncMotion = () => setPrefersReducedMotion(mqMotion.matches);

    syncCompact();
    syncMotion();

    mqCompact.addEventListener("change", syncCompact);
    mqMotion.addEventListener("change", syncMotion);
    return () => {
      mqCompact.removeEventListener("change", syncCompact);
      mqMotion.removeEventListener("change", syncMotion);
    };
  }, []);

  // Pause 3s timer whenever carousel is scrolled off-screen (0% idle CPU)
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const nextStep = useCallback(() => {
    if (count <= 1) return;
    setStep((prev) => prev + 1);
  }, [count]);

  const prevStep = useCallback(() => {
    if (count <= 1) return;
    setStep((prev) => prev - 1);
  }, [count]);

  // 3-second auto-advance (pauses on hover, off-screen, or reduced-motion)
  useEffect(() => {
    if (prefersReducedMotion || isHoverPaused || !isInView || count <= 1) {
      return;
    }
    const timer = window.setInterval(nextStep, AUTO_PLAY_INTERVAL);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isHoverPaused, isInView, count, nextStep]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    const swipedNext = isRtl ? delta > 0 : delta < 0;
    if (swipedNext) nextStep();
    else prevStep();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      nextStep();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      prevStep();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      if (isRtl) prevStep();
      else nextStep();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      if (isRtl) nextStep();
      else prevStep();
    }
  };

  if (count === 0) return null;

  const itemHeight = isCompactViewport ? ITEM_HEIGHT_MOBILE : ITEM_HEIGHT_DESKTOP;
  const sideOffset = isCompactViewport ? 68 : 104;

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      role="region"
      aria-roledescription="carousel"
      style={{ contain: "layout paint style" }}
      className="w-full max-w-6xl mx-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25d366] rounded-[2rem] lg:rounded-[3rem]"
    >
      <div className="relative overflow-hidden rounded-[2rem] lg:rounded-[3rem] flex flex-col lg:flex-row min-h-[560px] lg:min-h-[600px] border border-black/[0.08] dark:border-white/[0.12] bg-[var(--bg-card)] shadow-[0_20px_50px_-24px_rgba(0,0,0,0.16)] dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)]">
        {/* =================================================================
            PANEL 1: CLEAN SOLID BRAND EMERALD WHEEL (PURE GPU TRANSFORMS)
            ================================================================= */}
        <div
          onMouseEnter={() => setIsHoverPaused(true)}
          onMouseLeave={() => setIsHoverPaused(false)}
          className="w-full lg:w-[40%] h-[250px] sm:h-[290px] lg:h-auto lg:min-h-[600px] relative z-30 flex flex-col items-start justify-center overflow-hidden px-5 sm:px-10 lg:ps-11 lg:pe-6 bg-[#15803d] dark:bg-[#0a100c]"
        >
          {/* Smooth matching edge masks (zero backdrop-blur) */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-14 sm:h-20 bg-gradient-to-b from-[#15803d] via-[#15803d]/85 to-transparent dark:from-[#0a100c] dark:via-[#0a100c]/85 z-40 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-14 sm:h-20 bg-gradient-to-t from-[#15803d] via-[#15803d]/85 to-transparent dark:from-[#0a100c] dark:via-[#0a100c]/85 z-40 pointer-events-none"
          />

          {/* Virtualized 7-slot rolling pill wheel */}
          <div className="relative w-full h-full flex items-center justify-center lg:justify-start z-20">
            {WHEEL_OFFSETS.map((offset) => {
              const absoluteIdx = step + offset;
              const itemIndex = mod(absoluteIdx, count);
              const feature = items[itemIndex];
              const Icon = feature.icon;
              const isActive = offset === 0;
              const pillOpacity = Math.max(0.08, 1 - Math.abs(offset) * 0.28);

              return (
                <div
                  key={`${itemsSignature}-w-${absoluteIdx}`}
                  style={{
                    height: itemHeight,
                    transform: `translate3d(0, ${offset * itemHeight}px, 0) scale(${isActive ? 1 : 0.96})`,
                    opacity: pillOpacity,
                    transition: prefersReducedMotion
                      ? "none"
                      : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1), opacity 320ms ease",
                    willChange: "transform, opacity",
                  }}
                  className="absolute flex items-center justify-start max-w-full"
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (offset !== 0) setStep((s) => s + offset);
                    }}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "flex items-center gap-3 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full border text-start cursor-pointer transition-colors duration-300 max-w-full",
                      isActive
                        ? "bg-white text-[#15803d] border-white shadow-md dark:bg-[#25d366] dark:text-[#050505] dark:border-[#25d366] z-10"
                        : "bg-transparent text-white/75 border-white/20 hover:border-white/45 hover:text-white dark:text-white/65 dark:border-white/15 dark:hover:border-[#25d366]/50 dark:hover:text-white"
                    )}
                  >
                    <span
                      className={cn(
                        "flex items-center justify-center shrink-0",
                        isActive
                          ? "text-[#15803d] dark:text-[#050505]"
                          : "text-white/55 dark:text-white/45"
                      )}
                    >
                      <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
                    </span>

                    <span className="font-bold text-xs sm:text-[14px] tracking-tight whitespace-nowrap truncate max-w-[260px] sm:max-w-[320px] lg:max-w-[300px]">
                      {feature.title}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* =================================================================
            PANEL 2: CLEAN 3-CARD VISUAL STAGE (PURE GPU TRANSFORM & OPACITY)
            ================================================================= */}
        <div
          onMouseEnter={() => setIsHoverPaused(true)}
          onMouseLeave={() => setIsHoverPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="flex-1 min-h-[460px] sm:min-h-[540px] lg:min-h-[600px] relative bg-[#f7f1e6] dark:bg-[#050505] flex items-center justify-center py-8 sm:py-12 px-4 sm:px-10 overflow-hidden border-t lg:border-t-0 lg:border-s border-black/[0.06] dark:border-white/[0.08]"
        >
          <div className="relative w-full max-w-[370px] sm:max-w-[420px] lg:max-w-[440px] aspect-[4/5] flex items-center justify-center">
            {CARD_OFFSETS.map((offset) => {
              const absoluteIdx = step + offset;
              const itemIndex = mod(absoluteIdx, count);
              const feature = items[itemIndex];
              const isActive = offset === 0;
              const isPrev = offset === -1;
              const isNext = offset === 1;
              const isVisible = isActive || isPrev || isNext;

              const dir = isRtl ? -1 : 1;
              const x = isActive ? 0 : offset < 0 ? -sideOffset * dir : sideOffset * dir;
              const scale = isActive ? 1 : isVisible ? 0.86 : 0.76;
              const rot = isActive ? 0 : offset < 0 ? -3 * dir : 3 * dir;
              const cardOpacity = isActive ? 1 : isVisible ? 0.52 : 0;
              const zIndex = isActive ? 20 : isVisible ? 10 : 0;

              return (
                <div
                  key={`${itemsSignature}-c-${absoluteIdx}`}
                  onClick={() => {
                    if (isPrev) prevStep();
                    else if (isNext) nextStep();
                  }}
                  style={{
                    transform: `translate3d(${x}px, 0, 0) scale(${scale}) rotate(${rot}deg)`,
                    opacity: cardOpacity,
                    zIndex,
                    pointerEvents: isVisible ? "auto" : "none",
                    transition: prefersReducedMotion
                      ? "none"
                      : "transform 460ms cubic-bezier(0.22, 1, 0.36, 1), opacity 360ms ease",
                    willChange: "transform, opacity",
                  }}
                  className={cn(
                    "absolute inset-0 rounded-[1.75rem] sm:rounded-[2.25rem] overflow-hidden border-[5px] sm:border-[6px] border-white dark:border-[#161e1a] bg-[#0e1410] shadow-[0_20px_50px_-18px_rgba(0,0,0,0.35)]",
                    !isActive && isVisible ? "cursor-pointer" : ""
                  )}
                >
                  {/* Single Real-In-Use Salon Photograph (Real App Screen Inside!) */}
                  <img
                    src={feature.sceneImage}
                    alt={feature.title}
                    loading={isVisible ? "eager" : "lazy"}
                    decoding="async"
                    className="w-full h-full object-cover select-none"
                    draggable={false}
                  />

                  {/* Pure GPU opacity veil on inactive peeking cards (zero filter/blur cost!) */}
                  <div
                    aria-hidden="true"
                    style={{
                      opacity: isActive ? 0 : 0.45,
                      transition: prefersReducedMotion ? "none" : "opacity 360ms ease",
                    }}
                    className="absolute inset-0 bg-black pointer-events-none"
                  />

                  {/* Clean Editorial Bottom Caption Overlay (Active Card Only) */}
                  <div
                    style={{
                      opacity: isActive ? 1 : 0,
                      transform: isActive ? "translate3d(0, 0, 0)" : "translate3d(0, 12px, 0)",
                      transition: prefersReducedMotion
                        ? "none"
                        : "opacity 320ms ease, transform 360ms cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                    className="absolute inset-x-0 bottom-0 p-5 sm:p-7 pt-24 sm:pt-28 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex flex-col justify-end pointer-events-none text-start"
                  >
                    <div className="inline-flex items-center bg-white dark:bg-[#0d1410] text-[#111b21] dark:text-white px-3.5 py-1 rounded-full text-[11px] sm:text-xs font-bold tracking-tight w-fit shadow-md mb-2.5 border border-black/10 dark:border-white/15">
                      {feature.title}
                    </div>
                    <p className="text-white/95 font-medium text-sm sm:text-[15px] leading-snug drop-shadow-sm line-clamp-3">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default FeatureCarousel;
