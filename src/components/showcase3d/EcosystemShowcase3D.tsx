"use client";

import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import {
  ArrowUpRight,
  CheckCircle2,
  Download,
  MapPin,
  ShoppingCart,
} from "lucide-react";
import { Link } from "@/i18n/routing";
import { useBuyModal } from "@/components/ui/BuyModal";
import DeviceFallback2D from "./DeviceFallback2D";
import { useDeviceCapability } from "./useDeviceCapability";

// Lazy-loaded 3D bundle (three + @react-three/fiber + @react-three/drei)
// Keeps initial JS payload lean and First Contentful Paint instant.
const DeviceStageCanvas = lazy(() => import("./DeviceStageCanvas"));

/**
 * Animated Salon DZ Tech signature scissors SVG accent displayed alongside the brand name.
 * Pure GPU CSS blade rotation (zero JS loop cost, reduced-motion safe).
 */
function AnimatedScissorsMark({ className = "h-7 w-7 sm:h-9 sm:w-9" }: { className?: string }) {
  const gradId = useId();
  return (
    <span
      aria-hidden="true"
      className="inline-flex items-center justify-center align-middle ms-1.5 -translate-y-0.5"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`${className} drop-shadow-[0_2px_10px_rgba(37,211,102,0.45)]`}
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#25d366" />
            <stop offset="55%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#14b8a6" />
          </linearGradient>
        </defs>
        {/* Top blade + handle ring */}
        <g className="salon-scissor-top">
          <circle
            cx="6"
            cy="6.5"
            r="2.7"
            stroke={`url(#${gradId})`}
            strokeWidth="2"
          />
          <path
            d="M8.3 8.4L20.5 18.8"
            stroke={`url(#${gradId})`}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </g>
        {/* Bottom blade + handle ring */}
        <g className="salon-scissor-bottom">
          <circle
            cx="6"
            cy="17.5"
            r="2.7"
            stroke={`url(#${gradId})`}
            strokeWidth="2"
          />
          <path
            d="M8.3 15.6L20.5 5.2"
            stroke={`url(#${gradId})`}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </g>
        {/* Precision central pivot pin */}
        <circle cx="12" cy="12" r="1.4" fill="#ffffff" stroke="#16a34a" strokeWidth="1.1" />
      </svg>
    </span>
  );
}

export default function EcosystemShowcase3D() {
  const t = useTranslations("showcase3d");
  const locale = useLocale();
  const isRtl = locale === "ar";
  const { openModal } = useBuyModal();
  const capability = useDeviceCapability();

  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const stepRefs = useRef<Array<HTMLDivElement | null>>([
    null,
    null,
    null,
    null,
    null,
  ]);
  const scrollProgressRef = useRef<number>(0);
  const invalidateRef = useRef<(() => void) | null>(null);
  const stepAnimRafRef = useRef<number>(0);
  const isSteppingRef = useRef<boolean>(false);
  const lockUntilRef = useRef<number>(0);
  const targetStageRef = useRef<number>(0);

  const [activeStage, setActiveStage] = useState<number>(0);
  const [revealedStages, setRevealedStages] = useState<Record<number, boolean>>({
    0: true,
  });
  const [isVisible, setIsVisible] = useState<boolean>(true);
  const [sceneReady, setSceneReady] = useState<boolean>(false);
  const [hidePoster, setHidePoster] = useState<boolean>(false);
  const [forceFallback, setForceFallback] = useState<boolean>(false);
  const [loadProgress, setLoadProgress] = useState<number>(12);
  const [splashDismissed, setSplashDismissed] = useState<boolean>(false);
  const [splashUnmounted, setSplashUnmounted] = useState<boolean>(false);

  const section2Bullets = t.raw("section2.bullets") as string[];
  const section3Bullets = t.raw("section3.bullets") as string[];
  const section4Bullets = t.raw("section4.bullets") as string[];

  // useDeviceCapability returns "fallback" on SSR and "high"|"mobile" immediately on client hydration
  const use3D = !forceFallback && capability.tier !== "fallback";

  // Dismiss loading screen immediately on client if device falls back to 2D (no WebGL / save-data)
  useEffect(() => {
    if (use3D) return;
    const rafId = window.requestAnimationFrame(() => {
      setLoadProgress(100);
      setSplashDismissed(true);
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [use3D]);

  // Safety failsafe ceiling (9s) so an ultra-slow connection never traps a visitor on the loading screen
  useEffect(() => {
    if (splashDismissed) return;
    const failsafe = window.setTimeout(() => {
      setLoadProgress(100);
      setSplashDismissed(true);
    }, 9000);
    return () => window.clearTimeout(failsafe);
  }, [splashDismissed]);

  // Unmount loading overlay cleanly after its 450ms fade-out animation finishes
  useEffect(() => {
    if (!splashDismissed) return;
    const tId = window.setTimeout(() => setSplashUnmounted(true), 480);
    return () => window.clearTimeout(tId);
  }, [splashDismissed]);

  // Lock page scroll only while loading curtain is actively covering the viewport
  useEffect(() => {
    if (splashDismissed) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [splashDismissed]);

  // Unmount the 2D poster cleanly after 3D fades in to free ~30MB of mobile decoded image VRAM
  useEffect(() => {
    if (!use3D || !sceneReady) return;
    const tId = window.setTimeout(() => setHidePoster(true), 550);
    return () => window.clearTimeout(tId);
  }, [use3D, sceneReady]);

  // Pause WebGL demand rendering completely when showcase scrolls out of viewport or tab hides
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true;
        setIsVisible(visible);
        if (visible) invalidateRef.current?.();
      },
      { rootMargin: "160px 0px" }
    );
    io.observe(el);

    const onVis = () => {
      const visible = !document.hidden;
      setIsVisible(visible);
      if (visible) invalidateRef.current?.();
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  // Compute exact document Y anchor for each of the 5 showcase stages (0..4)
  // At scrollY === anchors[i], scrollProgressRef === i EXACTLY (full 3D object + readable text!)
  const getStageAnchors = useCallback((): number[] => {
    const vh = window.innerHeight || 800;
    const isMob = window.innerWidth < 1024;
    const wrap = wrapperRef.current;
    if (!wrap) return [0, vh, vh * 2, vh * 3, vh * 4];

    if (isMob) {
      const rect = wrap.getBoundingClientRect();
      const wrapTop = Math.max(0, rect.top + window.scrollY);
      const travel = Math.max(1, rect.height - vh);
      return [0, 1, 2, 3, 4].map((i) => Math.round(wrapTop + (i / 4) * travel));
    }

    const focusRatio = 0.48;
    return [0, 1, 2, 3, 4].map((i) => {
      if (i === 0) return 0;
      const node = stepRefs.current[i];
      if (!node) return Math.round(i * vh);
      const rect = node.getBoundingClientRect();
      const docCenter = rect.top + window.scrollY + rect.height * focusRatio;
      return Math.max(0, Math.round(docCenter - vh * focusRatio));
    });
  }, []);

  // Weighted one-section-at-a-time glide that always stops cleanly on the target stage
  const animateToStage = useCallback(
    (nextIdx: number) => {
      const clamped = Math.max(0, Math.min(4, nextIdx));
      const anchors = getStageAnchors();
      const targetY = anchors[clamped];
      const startY = window.scrollY;
      const startProg = scrollProgressRef.current;

      window.cancelAnimationFrame(stepAnimRafRef.current);
      targetStageRef.current = clamped;

      const isMob = window.innerWidth < 1024;
      const duration = capability.prefersReducedMotion
        ? 0
        : isMob
          ? 820
          : 900;
      // Generous post-arrival dwell lock absorbs lingering wheel/trackpad/thumb inertia
      // so ONE scroll or swipe strictly advances ONE section and stops on the full view.
      const settleHold = capability.prefersReducedMotion ? 520 : 320;

      if (duration === 0 || Math.abs(targetY - startY) < 2) {
        isSteppingRef.current = false;
        lockUntilRef.current = performance.now() + settleHold;
        scrollProgressRef.current = clamped;
        invalidateRef.current?.();
        setActiveStage(clamped);
        setRevealedStages((prev) =>
          prev[clamped] ? prev : { ...prev, [clamped]: true }
        );
        window.scrollTo({ top: targetY, behavior: "instant" as ScrollBehavior });
        return;
      }

      isSteppingRef.current = true;
      lockUntilRef.current = performance.now() + duration + settleHold;
      const startTime = performance.now();

      // Weighted cubic ease-in-out: tactile departure, smooth 3D glide, gentle dead-stop on target
      const easeInOutCubic = (t: number) =>
        t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      const stepFrame = (now: number) => {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / duration);
        const eased = easeInOutCubic(t);
        const y = startY + (targetY - startY) * eased;
        const prog = startProg + (clamped - startProg) * eased;

        scrollProgressRef.current = prog;
        invalidateRef.current?.();
        window.scrollTo({ top: y, behavior: "instant" as ScrollBehavior });

        if (t >= 0.45) {
          setActiveStage((prev) => (prev === clamped ? prev : clamped));
          setRevealedStages((prev) =>
            prev[clamped] ? prev : { ...prev, [clamped]: true }
          );
        }

        if (t < 1) {
          stepAnimRafRef.current = window.requestAnimationFrame(stepFrame);
        } else {
          scrollProgressRef.current = clamped;
          invalidateRef.current?.();
          setActiveStage(clamped);
          setRevealedStages((prev) =>
            prev[clamped] ? prev : { ...prev, [clamped]: true }
          );
          isSteppingRef.current = false;
          lockUntilRef.current = performance.now() + settleHold;
        }
      };

      stepAnimRafRef.current = window.requestAnimationFrame(stepFrame);
    },
    [capability.prefersReducedMotion, getStageAnchors]
  );

  // Ultra-smooth scroll progress (0..4) written directly to ref (zero per-frame React re-renders!)
  // Plus gentle settle snap if user drags scrollbar halfway between two sections.
  useEffect(() => {
    let rafId = 0;
    let ticking = false;
    let lastDiscreteStage = 0;
    let settleTimer = 0;

    const computeScroll = () => {
      ticking = false;
      const vh = window.innerHeight || 800;
      const isMob = window.innerWidth < 1024;
      let progress = 0;

      if (isMob) {
        const wrap = wrapperRef.current;
        if (wrap) {
          const rect = wrap.getBoundingClientRect();
          const travel = Math.max(1, rect.height - vh);
          const raw = Math.max(0, Math.min(1, -rect.top / travel));
          progress = raw * 4;
        }
      } else {
        const nodes = stepRefs.current;
        const focusY = vh * 0.48;
        const centers: number[] = [];
        for (let i = 0; i < 5; i++) {
          const node = nodes[i];
          if (!node) {
            centers.push(i * vh);
          } else {
            const rect = node.getBoundingClientRect();
            centers.push(rect.top + rect.height * 0.48);
          }
        }
        if (focusY <= centers[0]) {
          progress = 0;
        } else if (focusY >= centers[4]) {
          progress = 4;
        } else {
          for (let i = 0; i < 4; i++) {
            const c0 = centers[i];
            const c1 = centers[i + 1];
            if (focusY >= c0 && focusY <= c1) {
              progress = i + (focusY - c0) / Math.max(1, c1 - c0);
              break;
            }
          }
        }
      }

      scrollProgressRef.current = progress;
      invalidateRef.current?.();

      const nearest = Math.max(0, Math.min(4, Math.round(progress)));
      if (nearest !== lastDiscreteStage) {
        lastDiscreteStage = nearest;
        if (!isSteppingRef.current) {
          targetStageRef.current = nearest;
        }
        setActiveStage(nearest);
        setRevealedStages((prev) =>
          prev[nearest] ? prev : { ...prev, [nearest]: true }
        );
      }

      // If user stops mid-transition via scrollbar drag inside showcase, settle cleanly onto nearest full section
      window.clearTimeout(settleTimer);
      if (!isSteppingRef.current) {
        settleTimer = window.setTimeout(() => {
          if (isSteppingRef.current || performance.now() < lockUntilRef.current) {
            return;
          }
          const anchors = getStageAnchors();
          const y = window.scrollY;
          if (y >= anchors[0] + 6 && y <= anchors[4] - 6) {
            const curProg = scrollProgressRef.current;
            const snapIdx = Math.max(0, Math.min(4, Math.round(curProg)));
            if (Math.abs(y - anchors[snapIdx]) > 14) {
              animateToStage(snapIdx);
            }
          }
        }, 200);
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        rafId = window.requestAnimationFrame(computeScroll);
      }
    };

    computeScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(settleTimer);
    };
  }, [animateToStage, getStageAnchors]);

  // Controlled 1-section-per-scroll/swipe controller while inside #showcase-3d
  // Prevents fast wheel flicks or mobile thumb swipes from skipping multiple 3D stages,
  // while letting users exit smoothly into Features below Section 5 and re-enter freely.
  useEffect(() => {
    let wheelAccum = 0;
    let wheelResetTimer = 0;

    let touchStartX = 0;
    let touchStartY = 0;
    let touchLastDy = 0;
    let touchAxis: "x" | "y" | null = null;
    let touchStepped = false;
    let touchTracking = false;

    const isModalOpen = () => {
      if (document.body.style.overflow === "hidden") return true;
      return Boolean(document.querySelector('[role="dialog"][aria-modal="true"]'));
    };

    const getCurrentStageIndex = (anchors: number[], y: number): number => {
      let bestIdx = 0;
      let bestDist = Infinity;
      for (let i = 0; i < anchors.length; i++) {
        const d = Math.abs(y - anchors[i]);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = i;
        }
      }
      return bestIdx;
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || isModalOpen()) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) * 1.1) return;
      if (Math.abs(e.deltaY) < 0.5) return;

      const anchors = getStageAnchors();
      const y = window.scrollY;
      const inShowcase = y <= anchors[4] + 32;
      if (!inShowcase) {
        wheelAccum = 0;
        return;
      }

      const now = performance.now();
      const dir = e.deltaY > 0 ? 1 : -1;
      const isLocked = isSteppingRef.current || now < lockUntilRef.current;

      // Absorb residual inertia during an active section transition so 1 flick = strictly 1 section
      if (isLocked) {
        if (e.cancelable) e.preventDefault();
        wheelAccum = 0;
        return;
      }

      // If scrolling UP just as we re-enter from Features below, land cleanly on Section 5 first
      if (y > anchors[4] + 10 && dir < 0) {
        if (e.cancelable) e.preventDefault();
        wheelAccum = 0;
        animateToStage(4);
        return;
      }

      const current = getCurrentStageIndex(anchors, y);

      // Exit smoothly below Section 5 or above Section 1 without trapping native scroll
      if ((current === 4 && dir > 0) || (current === 0 && dir < 0)) {
        wheelAccum = 0;
        return;
      }

      // Inside stages 0..4 moving toward another showcase stage: take weighted control
      if (e.cancelable) e.preventDefault();

      wheelAccum += e.deltaY;
      window.clearTimeout(wheelResetTimer);
      wheelResetTimer = window.setTimeout(() => {
        wheelAccum = 0;
      }, 150);

      if (Math.abs(wheelAccum) >= 22) {
        const stepDir = wheelAccum > 0 ? 1 : -1;
        wheelAccum = 0;
        animateToStage(current + stepDir);
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1 || isModalOpen()) {
        touchTracking = false;
        return;
      }
      const t = e.touches[0];
      touchStartX = t.clientX;
      touchStartY = t.clientY;
      touchLastDy = 0;
      touchAxis = null;
      touchStepped = false;
      touchTracking = true;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!touchTracking || e.touches.length !== 1 || isModalOpen()) return;
      const t = e.touches[0];
      const dx = t.clientX - touchStartX;
      const dy = t.clientY - touchStartY;
      touchLastDy = dy;

      if (!touchAxis) {
        if (Math.abs(dx) < 7 && Math.abs(dy) < 7) return;
        // Let horizontal gestures rotate the 3D devices smoothly without triggering section steps
        touchAxis = Math.abs(dx) > Math.abs(dy) * 1.1 ? "x" : "y";
      }

      if (touchAxis !== "y") return;

      const anchors = getStageAnchors();
      const y = window.scrollY;
      const inShowcase = y <= anchors[4] + 32;
      if (!inShowcase) return;

      const now = performance.now();
      const dir = dy < 0 ? 1 : -1; // Swipe finger UP -> advance DOWN to next section
      const isLocked = isSteppingRef.current || now < lockUntilRef.current;

      if (isLocked || touchStepped) {
        if (e.cancelable) e.preventDefault();
        return;
      }

      // If swiping DOWN just as we re-enter from Features below, land cleanly on Section 5 first
      if (y > anchors[4] + 10 && dir < 0) {
        if (e.cancelable) e.preventDefault();
        touchStepped = true;
        animateToStage(4);
        return;
      }

      const current = getCurrentStageIndex(anchors, y);

      // Exit cleanly below Section 5 (into Features/Pricing) or pull-to-refresh at top of Section 1
      if ((current === 4 && dir > 0) || (current === 0 && dir < 0)) {
        return;
      }

      // Stop ballistic multi-section mobile momentum & glide cleanly 1 section forward/back
      if (e.cancelable) e.preventDefault();

      if (Math.abs(dy) >= 28) {
        touchStepped = true;
        animateToStage(current + dir);
      }
    };

    const onTouchEnd = () => {
      if (
        touchTracking &&
        touchAxis === "y" &&
        !touchStepped &&
        Math.abs(touchLastDy) >= 20 &&
        !isSteppingRef.current &&
        performance.now() >= lockUntilRef.current
      ) {
        const anchors = getStageAnchors();
        const y = window.scrollY;
        if (y <= anchors[4] + 32) {
          const dir = touchLastDy < 0 ? 1 : -1;
          const current = getCurrentStageIndex(anchors, y);
          if (!((current === 4 && dir > 0) || (current === 0 && dir < 0))) {
            animateToStage(current + dir);
          }
        }
      }
      touchTracking = false;
      touchAxis = null;
      touchStepped = false;
      touchLastDy = 0;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (isModalOpen()) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      let dir = 0;
      if (e.key === "ArrowDown" || e.key === "PageDown" || (e.key === " " && !e.shiftKey)) {
        dir = 1;
      } else if (e.key === "ArrowUp" || e.key === "PageUp" || (e.key === " " && e.shiftKey)) {
        dir = -1;
      }
      if (!dir) return;

      const anchors = getStageAnchors();
      const y = window.scrollY;
      const inShowcase = y <= anchors[4] + 32;
      if (!inShowcase) return;

      const current = getCurrentStageIndex(anchors, y);
      if ((current === 4 && dir > 0) || (current === 0 && dir < 0)) return;

      e.preventDefault();
      if (!isSteppingRef.current && performance.now() >= lockUntilRef.current) {
        animateToStage(current + dir);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(wheelResetTimer);
      window.cancelAnimationFrame(stepAnimRafRef.current);
    };
  }, [animateToStage, getStageAnchors]);

  const handleLoadProgress = useCallback((pct: number) => {
    setLoadProgress((prev) => (pct > prev ? pct : prev));
  }, []);

  const handleSceneReady = useCallback(() => {
    setLoadProgress(100);
    setSceneReady(true);
    setSplashDismissed(true);
  }, []);

  const handleFallback = useCallback(() => {
    setForceFallback(true);
    setSceneReady(false);
    setHidePoster(false);
    setLoadProgress(100);
    setSplashDismissed(true);
  }, []);

  /**
   * Mobile: active stage glides cleanly into the 35% text slot while others crossfade smoothly.
   * Desktop: all 5 sections sit naturally in flow with zero boxes/cards and soft focus opacity.
   */
  const stagePanelClass = (idx: number) => {
    const isActive = activeStage === idx;
    return [
      "transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
      // Mobile: absolute stacked inside the 35% text viewport
      "absolute inset-0 flex flex-col justify-center px-2",
      isActive
        ? "opacity-100 translate-y-0 scale-100 pointer-events-auto z-20"
        : idx < activeStage
          ? "opacity-0 -translate-y-5 scale-[0.98] pointer-events-none z-0"
          : "opacity-0 translate-y-5 scale-[0.98] pointer-events-none z-0",
      // Desktop: pure static vertical flow directly over BarberBackground (zero card box!)
      // Full 100svh height per section ensures each section stops dead-center for clean reading.
      "lg:static lg:inset-auto lg:min-h-[100svh] lg:px-0 lg:py-16 lg:pointer-events-auto lg:translate-y-0 lg:scale-100",
      isActive ? "lg:opacity-100" : "lg:opacity-30 hover:lg:opacity-85",
    ].join(" ");
  };

  return (
    <section
      ref={wrapperRef}
      id="showcase-3d"
      aria-label={t("ariaLabel")}
      className="relative overflow-x-clip min-h-[560svh] lg:min-h-0 pt-16 lg:pt-20 lg:pb-12"
    >
      {/* Fullscreen Branded 3D Loading Curtain — stays up until ALL 3D models + 4 screen textures are 100% rendered */}
      {!splashUnmounted && (
        <div
          role="status"
          aria-live="polite"
          aria-busy={!splashDismissed}
          className={`fixed inset-0 h-[100dvh] w-screen z-[100] flex flex-col items-center justify-center px-6 bg-[#f5faf7] dark:bg-[#030d08] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            splashDismissed
              ? "opacity-0 scale-[1.02] pointer-events-none"
              : "opacity-100 scale-100"
          }`}
        >
          {/* Ambient radial emerald glow */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle at 50% 45%, rgba(37,211,102,0.16) 0%, transparent 62%)",
            }}
          />

          <div className="relative z-10 flex flex-col items-center text-center max-w-xs w-full">
            {/* Orbital emerald spinner ring + cached Salon DZ Tech logo */}
            <div className="relative flex h-24 w-24 items-center justify-center mb-6">
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full border-2 border-brand-green/20"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full border-2 border-transparent border-t-brand-green border-r-emerald-400 animate-spin"
                style={{ animationDuration: "1.15s" }}
              />
              <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-white dark:bg-[#091710] shadow-lg shadow-brand-green/15 border border-black/[0.06] dark:border-white/[0.1] p-2">
                <Image
                  src="/logo.png"
                  alt="Salon DZ Tech"
                  width={48}
                  height={48}
                  priority
                  className="rounded-xl object-contain"
                />
              </div>
            </div>

            {/* Brand Title + Signature Scissors */}
            <div className="inline-flex items-center justify-center gap-1 text-2xl font-extrabold font-[var(--font-display)] tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-brand-green via-emerald-500 to-teal-400">
              <span>Salon DZ Tech</span>
              <AnimatedScissorsMark className="h-6 w-6" />
            </div>

            <p className="mt-2 text-sm font-bold text-foreground">
              {t("loadingTitle")}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {t("loadingSubtitle")}
            </p>

            {/* Real Asset Progress Bar (0% -> 100%) */}
            <div className="mt-6 w-full max-w-[220px]">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-black/[0.08] dark:bg-white/[0.1]">
                <div
                  className="h-full w-full origin-left rtl:origin-right rounded-full bg-gradient-to-r from-brand-green via-emerald-400 to-teal-400 transition-transform duration-300 ease-out"
                  style={{
                    transform: `scaleX(${Math.max(0.08, Math.min(1, loadProgress / 100))})`,
                  }}
                />
              </div>
              <p className="mt-2 text-[11px] font-bold tabular-nums text-emerald-700 dark:text-brand-green">
                {loadProgress}%
              </p>
            </div>
          </div>
        </div>
      )}
      {/* Subtle architectural hairline grid preserving BarberBackground underneath */}
      <div
        aria-hidden="true"
        className="absolute inset-0 hairline-grid opacity-25 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-[420px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 10%, rgba(37,211,102,0.10) 0%, transparent 65%)",
        }}
      />

      {/* Mobile: Single Fullscreen Sticky Container (65% 3D Stage + 35% Pure Animated Text)
          Desktop: Clean 12-Column Editorial Grid (5 cols Boxless Copy + 7 cols Wide 3D Stage) */}
      <div className="sticky top-16 h-[calc(100svh-4rem)] flex flex-col mx-auto max-w-7xl px-4 sm:px-6 lg:static lg:h-auto lg:grid lg:grid-cols-12 lg:gap-8 lg:items-start lg:px-8">
        {/* =============================================================
            3D DEVICE STAGE
            Mobile: 65% of screen height — huge, sharp, zero overlap!
            Desktop: 7/12 wide sticky column — generous breathing margin!
            ============================================================= */}
        <div className="order-1 lg:order-2 w-full h-[65%] lg:h-[calc(100svh-4.5rem)] lg:max-h-[780px] lg:col-span-7 lg:sticky lg:top-16 relative flex flex-col items-center justify-center">
          {/* Instant 0ms Poster & Graceful 2D WebP Fallback (unmounted cleanly once 3D settles to free VRAM) */}
          {(!hidePoster || !use3D || !sceneReady) && (
            <div
              className={`absolute inset-0 transition-opacity duration-500 ${
                use3D && sceneReady
                  ? "opacity-0 pointer-events-none"
                  : "opacity-100"
              }`}
            >
              <DeviceFallback2D activeStage={activeStage} />
            </div>
          )}

          {/* Lazy-Loaded 2x Retina Anti-Aliased 3D WebGL Stage (100% Transparent over BarberBackground) */}
          {use3D && (
            <div
              className={`absolute inset-0 transition-opacity duration-500 ${
                sceneReady ? "opacity-100" : "opacity-0"
              }`}
            >
              <Suspense fallback={null}>
                <DeviceStageCanvas
                  scrollProgressRef={scrollProgressRef}
                  isMobile={capability.isMobile}
                  isRtl={isRtl}
                  maxDpr={capability.maxDpr}
                  prefersReducedMotion={capability.prefersReducedMotion}
                  isVisible={isVisible}
                  invalidateRef={invalidateRef}
                  onProgress={handleLoadProgress}
                  onReady={handleSceneReady}
                  onFallback={handleFallback}
                />
              </Suspense>
            </div>
          )}
        </div>

        {/* =============================================================
            PURE BOXLESS FLOATING ANIMATED TEXT COLUMN (ZERO CARD WRAPPERS!)
            Mobile: 35% bottom viewport — crisp crossfading text synced to scroll
            Desktop: 5/12 scrolling editorial typography directly over BarberBackground
            ============================================================= */}
        <div className="order-2 lg:order-1 w-full h-[35%] lg:h-auto lg:col-span-5 relative z-20">
          {/* SECTION 1: Ecosystem Opening */}
          <div
            id="hero"
            ref={(el) => {
              stepRefs.current[0] = el;
            }}
            className={`${stagePanelClass(0)} scroll-mt-24`}
          >
            <div
              className={`showcase-reveal space-y-2.5 sm:space-y-3.5 lg:space-y-5 text-center lg:text-start ${
                revealedStages[0] ? "is-visible" : ""
              }`}
            >
              <p className="showcase-stagger-1 hidden lg:inline-flex items-center gap-2 text-xs font-bold tracking-wide text-emerald-700 dark:text-brand-green">
                <span className="h-2 w-2 rounded-full bg-brand-green animate-pulse shrink-0" />
                <span>{t("section1.eyebrow")}</span>
              </p>

              <h1 className="showcase-stagger-2 text-[1.45rem] sm:text-3xl lg:text-[3.25rem] font-extrabold tracking-tight leading-[1.18] font-[var(--font-display)] text-[var(--text-primary)]">
                {t("section1.titlePrefix")}{" "}
                <span className="inline-flex items-center flex-wrap justify-center lg:justify-start gap-x-1">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green via-emerald-500 to-teal-400">
                    {t("section1.titleBrand")}
                  </span>
                  <AnimatedScissorsMark className="h-6 w-6 sm:h-8 sm:w-8 lg:h-11 lg:w-11" />
                </span>
              </h1>

              <p className="showcase-stagger-3 text-sm sm:text-lg lg:text-2xl font-bold text-emerald-700 dark:text-brand-green leading-snug">
                {t("section1.tagline")}
              </p>

              <p className="showcase-stagger-3 hidden lg:block text-base text-[var(--text-secondary)] leading-relaxed max-w-lg">
                {t("section1.seoSubtitle")}
              </p>

              <div className="showcase-stagger-4 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-1">
                <Link
                  href="/download"
                  className="apple-btn-primary apple-press min-h-[44px] lg:min-h-[48px] px-5 lg:px-7 rounded-2xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <Download className="h-4 w-4 shrink-0" />
                  <span>{t("section1.ctaDownload")}</span>
                </Link>

                <Link
                  href="/nails"
                  className="group inline-flex items-center gap-2 min-h-[44px] lg:min-h-[48px] px-4 rounded-2xl bg-[#FDF2F7]/90 dark:bg-[#23121c]/85 border border-[#F3A8C6]/85 dark:border-[#D9468F]/45 text-[#BE2E76] dark:text-[#F9A8D4] hover:bg-[#D9468F] hover:text-white transition-all apple-press whitespace-nowrap"
                >
                  <Image
                    src="/images/nails/icon.png"
                    alt="Nails DZ Tech"
                    width={20}
                    height={20}
                    className="rounded-md object-contain bg-white p-0.5 shrink-0"
                  />
                  <span className="text-xs sm:text-sm font-extrabold">
                    {t("section1.nailsPill")}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 shrink-0" />
                </Link>
              </div>
            </div>
          </div>

          {/* SECTION 2: Full Salon Management + Owner Remote Control */}
          <div
            id="salon-management"
            ref={(el) => {
              stepRefs.current[1] = el;
            }}
            className={`${stagePanelClass(1)} scroll-mt-24`}
          >
            <div
              className={`showcase-reveal space-y-2.5 sm:space-y-3.5 lg:space-y-5 text-center lg:text-start ${
                revealedStages[1] ? "is-visible" : ""
              }`}
            >
              <p className="showcase-stagger-1 text-[11px] sm:text-xs font-extrabold tracking-widest uppercase text-emerald-700 dark:text-brand-green">
                02 · {t("section2.badge")}
              </p>

              <h2 className="showcase-stagger-2 text-[1.4rem] sm:text-2xl lg:text-5xl font-extrabold tracking-tight font-[var(--font-display)] text-[var(--text-primary)] leading-tight">
                {t("section2.title")}
              </h2>

              <ul className="showcase-stagger-3 grid grid-cols-1 gap-1.5 sm:gap-2.5 lg:gap-3.5 max-w-md mx-auto lg:mx-0">
                {section2Bullets.map((item) => (
                  <li
                    key={item}
                    className="flex items-center justify-center lg:justify-start gap-2.5 text-xs sm:text-sm lg:text-lg font-bold text-[var(--text-primary)]"
                  >
                    <CheckCircle2 className="h-4 w-4 lg:h-5 lg:w-5 text-brand-green shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="showcase-stagger-4 inline-flex items-center justify-center lg:justify-start gap-2 text-xs sm:text-sm lg:text-base font-extrabold text-emerald-700 dark:text-brand-green pt-1">
                <MapPin className="h-4 w-4 shrink-0" />
                <span>{t("section2.remoteCallout")}</span>
              </p>
            </div>
          </div>

          {/* SECTION 3: Client Mobile App */}
          <div
            id="client-app"
            ref={(el) => {
              stepRefs.current[2] = el;
            }}
            className={`${stagePanelClass(2)} scroll-mt-24`}
          >
            <div
              className={`showcase-reveal space-y-2.5 sm:space-y-3.5 lg:space-y-5 text-center lg:text-start ${
                revealedStages[2] ? "is-visible" : ""
              }`}
            >
              <p className="showcase-stagger-1 text-[11px] sm:text-xs font-extrabold tracking-widest uppercase text-emerald-700 dark:text-brand-green">
                03 · {t("section3.badge")}
              </p>

              <h2 className="showcase-stagger-2 text-[1.35rem] sm:text-2xl lg:text-5xl font-extrabold tracking-tight font-[var(--font-display)] text-[var(--text-primary)] leading-tight">
                {t("section3.title")}
              </h2>

              <ul className="showcase-stagger-3 grid grid-cols-2 lg:grid-cols-1 gap-x-3 gap-y-2 lg:gap-y-3.5 max-w-md mx-auto lg:mx-0 text-start">
                {section3Bullets.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs sm:text-sm lg:text-lg font-bold text-[var(--text-primary)] leading-snug"
                  >
                    <CheckCircle2 className="h-4 w-4 lg:h-5 lg:w-5 text-brand-green shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* SECTION 4: Worker Mobile App */}
          <div
            id="worker-app"
            ref={(el) => {
              stepRefs.current[3] = el;
            }}
            className={`${stagePanelClass(3)} scroll-mt-24`}
          >
            <div
              className={`showcase-reveal space-y-2.5 sm:space-y-3.5 lg:space-y-5 text-center lg:text-start ${
                revealedStages[3] ? "is-visible" : ""
              }`}
            >
              <p className="showcase-stagger-1 text-[11px] sm:text-xs font-extrabold tracking-widest uppercase text-emerald-700 dark:text-brand-green">
                04 · {t("section4.badge")}
              </p>

              <h2 className="showcase-stagger-2 text-[1.35rem] sm:text-2xl lg:text-5xl font-extrabold tracking-tight font-[var(--font-display)] text-[var(--text-primary)] leading-tight">
                {t("section4.title")}
              </h2>

              <ul className="showcase-stagger-3 grid grid-cols-2 lg:grid-cols-1 gap-x-3 gap-y-2 lg:gap-y-3.5 max-w-md mx-auto lg:mx-0 text-start">
                {section4Bullets.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs sm:text-sm lg:text-lg font-bold text-[var(--text-primary)] leading-snug"
                  >
                    <CheckCircle2 className="h-4 w-4 lg:h-5 lg:w-5 text-brand-green shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* SECTION 5: All-In-One Finale CTA (Boxless!) */}
          <div
            id="ecosystem-cta"
            ref={(el) => {
              stepRefs.current[4] = el;
            }}
            className={`${stagePanelClass(4)} scroll-mt-24`}
          >
            <div
              className={`showcase-reveal space-y-3 sm:space-y-4 lg:space-y-5 text-center lg:text-start ${
                revealedStages[4] ? "is-visible" : ""
              }`}
            >
              <h2 className="showcase-stagger-1 text-[1.5rem] sm:text-3xl lg:text-5xl font-extrabold tracking-tight font-[var(--font-display)] text-[var(--text-primary)] leading-tight">
                {t("section5.title")}
              </h2>

              <div className="showcase-stagger-2 inline-flex items-center justify-center lg:justify-start gap-1 text-lg sm:text-2xl lg:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-green via-emerald-500 to-teal-400">
                <span>{t("section5.brandLine")}</span>
                <AnimatedScissorsMark className="h-6 w-6 sm:h-8 sm:w-8 lg:h-9 lg:w-9" />
              </div>

              <p className="showcase-stagger-3 hidden sm:block text-sm lg:text-base text-[var(--text-secondary)] max-w-md mx-auto lg:mx-0 leading-relaxed">
                {t("section5.subtitle")}
              </p>

              <div className="showcase-stagger-4 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-1">
                <Link
                  href="/download"
                  className="apple-btn-primary apple-press min-h-[46px] lg:min-h-[52px] px-7 lg:px-9 rounded-2xl text-sm lg:text-base font-extrabold inline-flex items-center justify-center gap-2.5 shadow-lg"
                >
                  <Download className="h-4 w-4 shrink-0" />
                  <span>{t("section5.ctaDownload")}</span>
                </Link>

                <button
                  type="button"
                  onClick={() => openModal()}
                  className="apple-press min-h-[46px] lg:min-h-[52px] px-5 lg:px-6 rounded-2xl border border-black/15 dark:border-white/20 hover:border-brand-green/60 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 text-foreground cursor-pointer transition-colors"
                >
                  <ShoppingCart className="h-4 w-4 text-brand-green shrink-0" />
                  <span>{t("section5.ctaBuy")}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
