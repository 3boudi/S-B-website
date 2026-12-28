"use client";

import Image from "next/image";

interface DeviceFallback2DProps {
  activeStage: number;
  className?: string;
}

/**
 * Lightweight 0ms SSR poster & graceful WebGL fallback.
 * Uses the exact same compressed WebP real-app screenshots inside sleek metallic CSS 3D frames
 * so initial FCP is instant, CLS = 0, and non-WebGL / low-power devices enjoy all 5 stages smoothly.
 */
export default function DeviceFallback2D({
  activeStage,
  className = "",
}: DeviceFallback2DProps) {
  const showLaptop = activeStage === 0 || activeStage === 1 || activeStage === 4;
  const showSidePhones = activeStage === 0 || activeStage === 4;

  const heroScreen =
    activeStage === 2
      ? "/images/showcase-3d/screen-client.webp"
      : activeStage === 3
        ? "/images/showcase-3d/screen-worker.webp"
        : "/images/showcase-3d/screen-manager.webp";

  const laptopTransform =
    activeStage === 1
      ? "translate3d(10%, -2%, 0) scale(0.96) rotateY(-10deg)"
      : "translate3d(0%, -10%, 0) scale(0.94) rotateX(4deg)";

  const heroPhoneTransform =
    activeStage === 1
      ? "translate3d(-135%, 10%, 0) scale(1.06) rotateY(12deg)"
      : activeStage === 2
        ? "translate3d(0%, 2%, 0) scale(1.42) rotateY(14deg) rotateZ(-4deg)"
        : activeStage === 3
          ? "translate3d(0%, 2%, 0) scale(1.42) rotateY(-14deg) rotateZ(4deg)"
          : "translate3d(-108%, 26%, 0) scale(0.86) rotateZ(-6deg)";

  return (
    <div
      className={`relative w-full h-full flex items-center justify-center select-none pointer-events-none ${className}`}
      style={{ perspective: "1100px" }}
      aria-hidden="true"
    >
      {/* Subtle grounded shadow */}
      <div
        className="absolute bottom-[10%] left-1/2 -translate-x-1/2 w-[68%] h-8 rounded-full blur-xl opacity-35 dark:opacity-55 transition-transform duration-500"
        style={{
          background:
            "radial-gradient(ellipse, rgba(6, 78, 59, 0.45) 0%, transparent 72%)",
          transform: `translateX(-50%) scale(${showLaptop ? 1 : 0.55})`,
        }}
      />

      {/* Laptop Mockup */}
      <div
        className="relative w-[78%] max-w-[440px] transition-all duration-500 ease-out"
        style={{
          opacity: showLaptop ? 1 : 0,
          transform: showLaptop
            ? laptopTransform
            : "translate3d(20%, -30%, 0) scale(0.75)",
        }}
      >
        <div className="rounded-t-2xl bg-[#14181b] p-[5px] sm:p-[7px] border border-slate-400/50 dark:border-slate-500/40 shadow-[0_22px_45px_-16px_rgba(0,0,0,0.35)]">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#0a0f0c]">
            <Image
              src="/images/showcase-3d/screen-desktop.webp"
              alt=""
              width={1024}
              height={640}
              priority
              fetchPriority="high"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="mx-auto h-2.5 sm:h-3 w-[106%] -ms-[3%] rounded-b-xl bg-gradient-to-b from-slate-200 via-slate-300 to-slate-400 dark:from-slate-600 dark:via-slate-700 dark:to-slate-800 shadow-md" />
      </div>

      {/* Hero Morphing Phone (Manager -> Client -> Worker) */}
      <div
        className="absolute w-[24%] max-w-[138px] transition-all duration-500 ease-out z-20"
        style={{
          transform: heroPhoneTransform,
        }}
      >
        <div className="rounded-[22px] sm:rounded-[26px] bg-[#121619] p-[3px] sm:p-[4px] border border-slate-400/60 dark:border-slate-500/50 shadow-[0_20px_38px_-10px_rgba(0,0,0,0.4)]">
          <div className="relative aspect-[1/2] w-full overflow-hidden rounded-[19px] sm:rounded-[22px] bg-[#090b0d]">
            <Image
              src={heroScreen}
              alt=""
              width={512}
              height={1024}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Center Client Phone (Section 1 & Finale) */}
      <div
        className="absolute w-[25%] max-w-[144px] transition-all duration-500 ease-out z-30"
        style={{
          opacity: showSidePhones ? 1 : 0,
          transform: showSidePhones
            ? "translate3d(0%, 30%, 0) scale(0.92)"
            : "translate3d(0%, 60%, 0) scale(0.6)",
        }}
      >
        <div className="rounded-[22px] sm:rounded-[26px] bg-[#121619] p-[3px] sm:p-[4px] border border-slate-400/60 dark:border-slate-500/50 shadow-[0_24px_42px_-10px_rgba(0,0,0,0.45)]">
          <div className="relative aspect-[1/2] w-full overflow-hidden rounded-[19px] sm:rounded-[22px] bg-[#090b0d]">
            <Image
              src="/images/showcase-3d/screen-client.webp"
              alt=""
              width={512}
              height={1024}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Right Worker Phone (Section 1 & Finale) */}
      <div
        className="absolute w-[24%] max-w-[138px] transition-all duration-500 ease-out z-20"
        style={{
          opacity: showSidePhones ? 1 : 0,
          transform: showSidePhones
            ? "translate3d(108%, 26%, 0) scale(0.86) rotateZ(6deg)"
            : "translate3d(130%, 55%, 0) scale(0.6)",
        }}
      >
        <div className="rounded-[22px] sm:rounded-[26px] bg-[#121619] p-[3px] sm:p-[4px] border border-slate-400/60 dark:border-slate-500/50 shadow-[0_20px_38px_-10px_rgba(0,0,0,0.4)]">
          <div className="relative aspect-[1/2] w-full overflow-hidden rounded-[19px] sm:rounded-[22px] bg-[#090b0d]">
            <Image
              src="/images/showcase-3d/screen-worker.webp"
              alt=""
              width={512}
              height={1024}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
