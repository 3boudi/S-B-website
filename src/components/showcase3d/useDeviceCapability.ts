"use client";

import { useSyncExternalStore } from "react";

export type RenderTier = "high" | "mobile" | "fallback";

export interface DeviceCapability {
  tier: RenderTier;
  isMobile: boolean;
  maxDpr: number;
  prefersReducedMotion: boolean;
}

const SERVER_SNAPSHOT: DeviceCapability = {
  tier: "fallback",
  isMobile: false,
  maxDpr: 1,
  prefersReducedMotion: false,
};

let cachedClientSnapshot: DeviceCapability | null = null;
let webglSupportedCache: boolean | null = null;

function detectWebGLSupport(): boolean {
  if (webglSupportedCache !== null) return webglSupportedCache;
  if (typeof document === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: true }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: true }) ||
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl");
    webglSupportedCache = Boolean(gl);
    if (gl && "getExtension" in gl) {
      const loseCtx = gl.getExtension("WEBGL_lose_context");
      loseCtx?.loseContext();
    }
  } catch {
    webglSupportedCache = false;
  }
  return webglSupportedCache;
}

function computeClientCapability(): DeviceCapability {
  if (typeof window === "undefined") return SERVER_SNAPSHOT;

  const isMobile = window.innerWidth < 1024;
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  const lowMemory =
    typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2;
  const lowCores =
    typeof nav.hardwareConcurrency === "number" &&
    nav.hardwareConcurrency <= 2;
  const saveData = Boolean(nav.connection?.saveData);

  const hasWebGL = detectWebGLSupport();

  if (!hasWebGL || saveData || (lowMemory && lowCores)) {
    return {
      tier: "fallback",
      isMobile,
      maxDpr: 1,
      prefersReducedMotion,
    };
  }

  if (isMobile) {
    return {
      tier: "mobile",
      isMobile: true,
      maxDpr: Math.min(window.devicePixelRatio || 1, 2),
      prefersReducedMotion,
    };
  }

  return {
    tier: "high",
    isMobile: false,
    maxDpr: Math.min(window.devicePixelRatio || 1, 2),
    prefersReducedMotion,
  };
}

function getClientSnapshot(): DeviceCapability {
  if (!cachedClientSnapshot) {
    cachedClientSnapshot = computeClientCapability();
  }
  return cachedClientSnapshot;
}

function subscribeCapability(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};

  const update = () => {
    const next = computeClientCapability();
    const prev = cachedClientSnapshot;
    if (
      !prev ||
      prev.tier !== next.tier ||
      prev.isMobile !== next.isMobile ||
      prev.maxDpr !== next.maxDpr ||
      prev.prefersReducedMotion !== next.prefersReducedMotion
    ) {
      cachedClientSnapshot = next;
      callback();
    }
  };

  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  window.addEventListener("resize", update, { passive: true });
  mq.addEventListener("change", update);
  return () => {
    window.removeEventListener("resize", update);
    mq.removeEventListener("change", update);
  };
}

export function useDeviceCapability(): DeviceCapability {
  return useSyncExternalStore(
    subscribeCapability,
    getClientSnapshot,
    () => SERVER_SNAPSHOT
  );
}
