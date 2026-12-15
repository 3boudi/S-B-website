"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface FeatureCarouselItem {
  key: string;
  title: string;
  description: string;
  badge?: string;
  salonTypeLabel: string;
  sceneImage: string;
  captureImage: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface FeatureCarouselProps {
  items: FeatureCarouselItem[];
  isRtl: boolean;
  offlineBadge: string;
  includedBadge: string;
  realAppCaptureLabel: string;
  zoomCaptureLabel: string;
  closeLightboxLabel: string;
  prevFeatureLabel: string;
  nextFeatureLabel: string;
}

const AUTO_PLAY_INTERVAL = 4200;
const ITEM_HEIGHT_DESKTOP = 62;
const ITEM_HEIGHT_MOBILE = 52;

const wrap = (min: number, max: number, v: number) => {
  const rangeSize = max - min;
  if (rangeSize === 0) return min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

export function FeatureCarousel({
  items,
  isRtl,
  offlineBadge,
  includedBadge,
  realAppCaptureLabel,
  zoomCaptureLabel,
  closeLightboxLabel,
  prevFeatureLabel,
  nextFeatureLabel,
}: FeatureCarouselProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const [step, setStep] = useState(0);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isManualPaused, setIsManualPaused] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<FeatureCarouselItem | null>(null);
  const [isCompactViewport, setIsCompactViewport] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const count = items.length;
  const currentIndex = count > 0 ? ((step % count) + count) % count : 0;
  const activeItem = items[currentIndex];

  // Reset carousel step cleanly whenever filtered list changes
  const itemsSignature = items.map((i) => i.key).join("|");
  useEffect(() => {
    setStep(0);
  }, [itemsSignature]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const sync = () => setIsCompactViewport(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const nextStep = useCallback(() => {
    if (count <= 1) return;
    setStep((prev) => prev + 1);
  }, [count]);

  const prevStep = useCallback(() => {
    if (count <= 1) return;
    setStep((prev) => prev - 1);
  }, [count]);

  const handleChipClick = useCallback(
    (index: number) => {
      if (count <= 1) return;
      const forward = (index - currentIndex + count) % count;
      const backward = forward - count;
      const shortest = Math.abs(forward) <= Math.abs(backward) ? forward : backward;
      if (shortest !== 0) {
        setStep((s) => s + shortest);
      }
    },
    [count, currentIndex]
  );

  const isPaused = reducedMotion || isHoverPaused || isManualPaused || Boolean(lightboxItem);

  useEffect(() => {
    if (isPaused || count <= 1) return;
    const interval = setInterval(nextStep, AUTO_PLAY_INTERVAL);
    return () => clearInterval(interval);
  }, [nextStep, isPaused, count]);

  // Close lightbox on Escape + lock body scroll while open
  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxItem(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxItem]);

  // Preload active, prev, and next real app captures so switching cards has 0ms flash
  useEffect(() => {
    if (count === 0) return;
    const indices = [
      currentIndex,
      (currentIndex + 1) % count,
      (currentIndex - 1 + count) % count,
    ];
    indices.forEach((idx) => {
      const item = items[idx];
      if (!item) return;
      const img = new Image();
      img.src = item.captureImage;
      const scene = new Image();
      scene.src = item.sceneImage;
    });
  }, [currentIndex, count, items]);

  const getCardStatus = (index: number) => {
    const diff = index - currentIndex;
    let normalizedDiff = diff;
    if (diff > count / 2) normalizedDiff -= count;
    if (diff < -count / 2) normalizedDiff += count;

    if (normalizedDiff === 0) return "active";
    if (normalizedDiff === -1) return "prev";
    if (normalizedDiff === 1) return "next";
    return "hidden";
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 42) return;
    // Respect natural swipe direction in LTR & RTL
    const swipedNext = isRtl ? delta > 0 : delta < 0;
    if (swipedNext) nextStep();
    else prevStep();
  };

  const handleKeyNav = (e: React.KeyboardEvent) => {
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

  const itemHeight = isCompactViewport ? ITEM_HEIGHT_MOBILE : ITEM_HEIGHT_DESKTOP;
  const sideOffset = isCompactViewport ? 72 : 108;

  if (!activeItem) return null;

  return (
    <>
      <div
        className="w-full max-w-6xl mx-auto"
        onKeyDown={handleKeyNav}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
      >
        <div className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.75rem] lg:rounded-[3.5rem] flex flex-col lg:flex-row min-h-[600px] lg:min-h-[620px] border border-black/[0.08] dark:border-white/[0.1] shadow-[0_24px_70px_-24px_rgba(16,42,30,0.28)] dark:shadow-[0_24px_70px_-20px_rgba(0,0,0,0.8)] bg-[var(--bg-card)]">
          {/* =================================================================
              PANEL 1: BRAND EMERALD ROLLING VERTICAL WHEEL
              ================================================================= */}
          <div
            onMouseEnter={() => setIsHoverPaused(true)}
            onMouseLeave={() => setIsHoverPaused(false)}
            className="w-full lg:w-[41%] h-[290px] sm:h-[340px] lg:h-auto lg:min-h-[620px] relative z-30 flex flex-col items-start justify-center overflow-hidden px-5 sm:px-10 lg:ps-11 lg:pe-6 bg-gradient-to-br from-[#0d583e] via-[#128c7e] to-[#0a4636] dark:from-[#061c13] dark:via-[#0b2e1f] dark:to-[#04140d]"
          >
            {/* Subtle brand texture */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-20 pointer-events-none"
              style={{
                backgroundImage:
                  "radial-gradient(circle, rgba(255,255,255,0.28) 1px, transparent 1px)",
                backgroundSize: "22px 22px",
              }}
            />

            {/* Top & Bottom smooth fade masks */}
            <div className="absolute inset-x-0 top-0 h-14 sm:h-20 bg-gradient-to-b from-[#0d583e] via-[#0d583e]/85 to-transparent dark:from-[#061c13] dark:via-[#061c13]/85 z-40 pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 h-16 sm:h-24 bg-gradient-to-t from-[#0a4636] via-[#0a4636]/90 to-transparent dark:from-[#04140d] dark:via-[#04140d]/90 z-40 pointer-events-none" />

            {/* Rolling Vertical Pills */}
            <div className="relative w-full h-full flex items-center justify-center lg:justify-start z-20">
              {items.map((feature, index) => {
                const isActive = index === currentIndex;
                const Icon = feature.icon;
                const distance = index - currentIndex;
                const wrappedDistance = wrap(-(count / 2), count / 2, distance);
                const opacity = Math.max(0, 1 - Math.abs(wrappedDistance) * 0.27);

                return (
                  <motion.div
                    key={feature.key}
                    initial={false}
                    style={{
                      height: itemHeight,
                      width: "fit-content",
                      maxWidth: "100%",
                    }}
                    animate={{
                      y: wrappedDistance * itemHeight,
                      opacity,
                      scale: isActive ? 1 : 0.94,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 110,
                      damping: 24,
                      mass: 0.9,
                    }}
                    className="absolute flex items-center justify-start max-w-full"
                  >
                    <button
                      type="button"
                      onClick={() => handleChipClick(index)}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "relative flex items-center gap-3 sm:gap-3.5 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full transition-all duration-500 text-start group border cursor-pointer max-w-full",
                        isActive
                          ? "bg-white text-[#0d583e] border-white shadow-[0_12px_28px_-8px_rgba(0,0,0,0.35)] dark:bg-[#25d366] dark:text-[#050505] dark:border-[#25d366] dark:shadow-[0_12px_30px_-8px_rgba(37,211,102,0.45)] z-10"
                          : "bg-white/[0.06] text-white/75 border-white/20 hover:border-white/50 hover:bg-white/[0.12] hover:text-white"
                      )}
                    >
                      <span
                        className={cn(
                          "flex items-center justify-center shrink-0 transition-colors duration-300",
                          isActive
                            ? "text-[#128c7e] dark:text-[#050505]"
                            : "text-white/60 group-hover:text-white"
                        )}
                      >
                        <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
                      </span>

                      <span className="font-bold text-xs sm:text-[13.5px] tracking-tight whitespace-nowrap truncate max-w-[260px] sm:max-w-[320px] lg:max-w-[310px]">
                        {feature.title}
                      </span>
                    </button>
                  </motion.div>
                );
              })}
            </div>

            {/* Bottom Controls Bar (Counter + Prev/Next + Pause) */}
            <div className="absolute bottom-3.5 sm:bottom-5 inset-x-5 sm:inset-x-8 z-50 flex items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/25 backdrop-blur-md border border-white/15 text-white/90 text-[11px] font-mono font-bold tabular-nums">
                <span className="w-1.5 h-1.5 rounded-full bg-[#25d366] animate-pulse" />
                <span>
                  {String(currentIndex + 1).padStart(2, "0")} /{" "}
                  {String(count).padStart(2, "0")}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setIsManualPaused((p) => !p)}
                  aria-label={isManualPaused ? "Play" : "Pause"}
                  className="h-8 w-8 rounded-full bg-black/25 hover:bg-black/40 backdrop-blur-md border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  {isManualPaused ? (
                    <Play className="h-3.5 w-3.5 fill-current" />
                  ) : (
                    <Pause className="h-3.5 w-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={prevStep}
                  aria-label={prevFeatureLabel}
                  className="h-8 w-8 rounded-full bg-black/25 hover:bg-black/40 backdrop-blur-md border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  {isRtl ? (
                    <ChevronRight className="h-4 w-4" />
                  ) : (
                    <ChevronLeft className="h-4 w-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={nextStep}
                  aria-label={nextFeatureLabel}
                  className="h-8 w-8 rounded-full bg-black/25 hover:bg-black/40 backdrop-blur-md border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  {isRtl ? (
                    <ChevronLeft className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* =================================================================
              PANEL 2: OVERLAPPING 3-CARD VISUAL STAGE (SALON PHOTO + REAL APP CAPTURE)
              ================================================================= */}
          <div
            onMouseEnter={() => setIsHoverPaused(true)}
            onMouseLeave={() => setIsHoverPaused(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="flex-1 min-h-[500px] sm:min-h-[560px] lg:min-h-[620px] relative bg-[#f5ede1]/85 dark:bg-[#070d0a] flex items-center justify-center py-10 sm:py-12 lg:py-12 px-4 sm:px-10 overflow-hidden border-t lg:border-t-0 lg:border-s border-black/[0.06] dark:border-white/[0.08]"
          >
            {/* Subtle Hairline Grid + Emerald Ambient Glow */}
            <div
              aria-hidden="true"
              className="absolute inset-0 hairline-grid opacity-35 pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute w-[340px] h-[340px] rounded-full bg-[#25d366]/15 dark:bg-[#25d366]/12 blur-3xl pointer-events-none"
            />

            <div className="relative w-full max-w-[390px] sm:max-w-[435px] lg:max-w-[460px] aspect-[4/5] flex items-center justify-center">
              {items.map((feature, index) => {
                const status = getCardStatus(index);
                const isActive = status === "active";
                const isPrev = status === "prev";
                const isNext = status === "next";
                const isNear = isActive || isPrev || isNext;

                const prevX = isRtl ? sideOffset : -sideOffset;
                const nextX = isRtl ? -sideOffset : sideOffset;
                const prevRot = isRtl ? 3 : -3;
                const nextRot = isRtl ? -3 : 3;

                return (
                  <motion.div
                    key={feature.key}
                    initial={false}
                    onClick={() => {
                      if (isPrev || isNext) handleChipClick(index);
                    }}
                    animate={{
                      x: isActive ? 0 : isPrev ? prevX : isNext ? nextX : 0,
                      scale: isActive ? 1 : isPrev || isNext ? 0.86 : 0.72,
                      opacity: isActive ? 1 : isPrev || isNext ? 0.42 : 0,
                      rotate: isPrev ? prevRot : isNext ? nextRot : 0,
                      zIndex: isActive ? 20 : isPrev || isNext ? 10 : 0,
                      pointerEvents: isNear ? "auto" : "none",
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 250,
                      damping: 26,
                      mass: 0.85,
                    }}
                    className={cn(
                      "absolute inset-0 rounded-[1.75rem] sm:rounded-[2.4rem] overflow-hidden border-[5px] sm:border-[7px] border-white dark:border-[#111b21] bg-[#0b130f] origin-center shadow-[0_24px_60px_-18px_rgba(0,0,0,0.45)]",
                      !isActive && isNear ? "cursor-pointer" : ""
                    )}
                  >
                    {/* Base Full-Bleed Realistic Salon Photograph */}
                    <img
                      src={feature.sceneImage}
                      alt={`${feature.title} — ${feature.salonTypeLabel}`}
                      loading={isNear ? "eager" : "lazy"}
                      decoding="async"
                      className={cn(
                        "w-full h-full object-cover transition-all duration-700",
                        isActive
                          ? "grayscale-0 blur-0 scale-100"
                          : "grayscale blur-[2px] brightness-75 scale-105"
                      )}
                    />

                    {/* Subtle Top Scrim for Status Badges Readability */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/60 via-black/25 to-transparent pointer-events-none"
                    />

                    {/* Top Row: Salon Category Live Badge */}
                    <div
                      className={cn(
                        "absolute top-4 sm:top-5 inset-x-4 sm:inset-x-5 z-20 flex items-center justify-between gap-2 transition-opacity duration-300",
                        isActive ? "opacity-100" : "opacity-0 pointer-events-none"
                      )}
                    >
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white text-[10px] sm:text-[11px] font-bold tracking-wide shadow-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#25d366] shadow-[0_0_8px_#25d366]" />
                        <span>{feature.salonTypeLabel}</span>
                      </div>

                      <div className="inline-flex items-center px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-white/90 text-[10px] font-mono font-bold">
                        {String(index + 1).padStart(2, "0")}/{String(count).padStart(2, "0")}
                      </div>
                    </div>

                    {/* Floating Real App Capture PiP Window — Compact Corner Frame (Preserves Salon Photo Subject!) */}
                    <AnimatePresence>
                      {isActive && (
                        <motion.button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setLightboxItem(feature);
                          }}
                          initial={{ opacity: 0, y: 12, scale: 0.94 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.96 }}
                          transition={{ duration: 0.28, ease: "easeOut" }}
                          aria-label={`${realAppCaptureLabel}: ${feature.title}`}
                          className="group/pip absolute bottom-[154px] sm:bottom-[170px] end-3.5 sm:end-4 w-[188px] sm:w-[224px] z-30 rounded-xl overflow-hidden border-[1.5px] border-white/45 bg-[#0b130f]/90 backdrop-blur-md shadow-[0_18px_40px_-8px_rgba(0,0,0,0.8)] hover:border-[#25d366] hover:scale-[1.03] transition-all duration-300 cursor-pointer text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25d366]"
                        >
                          {/* Slim macOS/Desktop Bezel Bar */}
                          <div className="flex items-center justify-between gap-1.5 px-2 py-1 bg-black/80 border-b border-white/10">
                            <div className="flex items-center gap-1 min-w-0">
                              <span className="flex items-center gap-0.5 shrink-0">
                                <span className="w-1.5 h-1.5 rounded-full bg-rose-400/90" />
                                <span className="w-1.5 h-1.5 rounded-full bg-amber-400/90" />
                                <span className="w-1.5 h-1.5 rounded-full bg-[#25d366]" />
                              </span>
                              <span className="text-[8.5px] sm:text-[9.5px] font-bold text-white/95 truncate">
                                {realAppCaptureLabel}
                              </span>
                            </div>
                            <span className="inline-flex items-center gap-0.5 text-[8.5px] sm:text-[9.5px] font-bold text-[#25d366] shrink-0">
                              <Maximize2 className="h-2.5 w-2.5" />
                              <span>{zoomCaptureLabel}</span>
                            </span>
                          </div>

                          {/* Crisp Real App Screenshot (16:10) */}
                          <div className="relative aspect-[16/10] w-full bg-[#f8faf8] overflow-hidden">
                            <img
                              src={feature.captureImage}
                              alt={`${realAppCaptureLabel} — ${feature.title}`}
                              loading="eager"
                              decoding="sync"
                              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/pip:scale-[1.04]"
                            />
                          </div>
                        </motion.button>
                      )}
                    </AnimatePresence>

                    {/* Bottom Dark Gradient Overlay + Feature Caption & Status */}
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, y: 18 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.3 }}
                          className="absolute inset-x-0 bottom-0 p-4 sm:p-6 pt-20 sm:pt-24 bg-gradient-to-t from-black/95 via-black/78 to-transparent flex flex-col justify-end pointer-events-none z-20 text-start"
                        >
                          <div className="inline-flex items-center gap-1.5 bg-white/95 dark:bg-[#0c1612]/95 text-[#111b21] dark:text-white px-3 py-1 rounded-full text-[10.5px] sm:text-[11px] font-extrabold tracking-tight w-fit shadow-md mb-2 border border-black/10 dark:border-white/15">
                            <span className="text-[#128c7e] dark:text-[#25d366] font-mono">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <span className="opacity-40">•</span>
                            <span>{feature.title}</span>
                          </div>

                          <p className="text-white/95 font-medium text-xs sm:text-[13.5px] leading-relaxed drop-shadow-sm line-clamp-3">
                            {feature.description}
                          </p>

                          <div className="mt-2.5 pt-2 border-t border-white/15 flex items-center justify-between text-[10.5px] sm:text-[11px] font-semibold">
                            <span className="inline-flex items-center gap-1.5 text-white/80">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#25d366]" />
                              <span>{feature.badge ?? offlineBadge}</span>
                            </span>
                            <span className="text-[#25d366] font-bold">
                              {includedBadge}
                            </span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* =================================================================
          FULL-RESOLUTION REAL APP CAPTURE LIGHTBOX (PORTAL TO BODY)
          ================================================================= */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {lightboxItem && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setLightboxItem(null)}
                className="fixed inset-0 z-[120] bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 md:p-10"
                role="dialog"
                aria-modal="true"
                aria-label={lightboxItem.title}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 8 }}
                  transition={{ duration: 0.22 }}
                  onClick={(e) => e.stopPropagation()}
                  dir={isRtl ? "rtl" : "ltr"}
                  className="w-full max-w-5xl rounded-2xl sm:rounded-3xl overflow-hidden border border-white/15 bg-[#0b130f] shadow-2xl"
                >
                  {/* Lightbox Top Bar */}
                  <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3 sm:py-4 border-b border-white/10 bg-[#0d1712]">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-[11px] font-bold text-[#25d366]">
                        <span className="w-2 h-2 rounded-full bg-[#25d366]" />
                        <span>{realAppCaptureLabel}</span>
                        <span className="opacity-40">•</span>
                        <span className="text-white/70">{lightboxItem.salonTypeLabel}</span>
                      </div>
                      <h4 className="text-sm sm:text-lg font-extrabold text-white truncate mt-0.5">
                        {lightboxItem.title}
                      </h4>
                    </div>

                    <button
                      type="button"
                      onClick={() => setLightboxItem(null)}
                      aria-label={closeLightboxLabel}
                      className="h-9 w-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Full Crisp App Screen Image */}
                  <div className="bg-white dark:bg-[#111b21] max-h-[72vh] overflow-auto">
                    <img
                      src={lightboxItem.captureImage}
                      alt={`${realAppCaptureLabel} — ${lightboxItem.title}`}
                      className="w-full h-auto block"
                    />
                  </div>

                  {/* Lightbox Footer Caption */}
                  <div className="px-4 sm:px-6 py-3 sm:py-3.5 bg-[#0d1712] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-white/80">
                    <p className="leading-relaxed">{lightboxItem.description}</p>
                    <span className="inline-flex items-center gap-1.5 text-[#25d366] font-bold shrink-0">
                      <span>{lightboxItem.badge ?? offlineBadge}</span>
                      <span>·</span>
                      <span>{includedBadge}</span>
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}

export default FeatureCarousel;
