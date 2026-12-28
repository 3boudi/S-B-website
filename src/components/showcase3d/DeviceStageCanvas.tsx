"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Environment, Lightformer, PerformanceMonitor, useProgress } from "@react-three/drei";
import * as THREE from "three";
import { EcosystemRig, preloadShowcaseModels } from "./DeviceModels";

interface InvalidateBridgeProps {
  invalidateRef: React.MutableRefObject<(() => void) | null>;
}

function InvalidateBridge({ invalidateRef }: InvalidateBridgeProps) {
  const { invalidate } = useThree();
  useEffect(() => {
    invalidateRef.current = invalidate;
    return () => {
      invalidateRef.current = null;
    };
  }, [invalidate, invalidateRef]);
  return null;
}

function LoadProgressBridge({
  onModelProgress,
}: {
  onModelProgress?: (pct: number) => void;
}) {
  const { progress } = useProgress();
  useEffect(() => {
    onModelProgress?.(Math.max(0, Math.min(100, progress)));
  }, [progress, onModelProgress]);
  return null;
}

export interface DeviceStageCanvasProps {
  scrollProgressRef: React.RefObject<number>;
  isMobile: boolean;
  isRtl: boolean;
  maxDpr: number;
  prefersReducedMotion: boolean;
  isVisible: boolean;
  invalidateRef: React.MutableRefObject<(() => void) | null>;
  onProgress?: (pct: number) => void;
  onReady: () => void;
  onFallback: () => void;
}

export default function DeviceStageCanvas({
  scrollProgressRef,
  isMobile,
  isRtl,
  maxDpr,
  prefersReducedMotion,
  isVisible,
  invalidateRef,
  onProgress,
  onReady,
  onFallback,
}: DeviceStageCanvasProps) {
  const [dpr, setDpr] = useState<number>(maxDpr);
  const modelPctRef = useRef(0);
  const texPctRef = useRef(0);

  const emitCombinedProgress = useCallback(() => {
    // 10% base -> 65% GLB models -> 98% all 4 screen textures uploaded
    const combined = Math.round(
      10 + (modelPctRef.current / 100) * 55 + texPctRef.current * 33
    );
    onProgress?.(Math.min(98, combined));
  }, [onProgress]);

  const handleModelProgress = useCallback(
    (pct: number) => {
      modelPctRef.current = Math.max(modelPctRef.current, pct);
      emitCombinedProgress();
    },
    [emitCombinedProgress]
  );

  const handleTextureProgress = useCallback(
    (ratio: number) => {
      texPctRef.current = Math.max(texPctRef.current, Math.min(1, ratio));
      emitCombinedProgress();
    },
    [emitCombinedProgress]
  );

  const handleRigReady = useCallback(() => {
    onProgress?.(100);
    onReady();
  }, [onProgress, onReady]);
  const pointerDragRef = useRef<{ yaw: number; pitch: number; active: boolean }>({
    yaw: 0,
    pitch: 0,
    active: false,
  });
  const dragOriginRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    preloadShowcaseModels();
  }, []);

  // Re-trigger one demand frame whenever visibility/layout changes
  useEffect(() => {
    if (isVisible) {
      invalidateRef.current?.();
    }
  }, [isVisible, isMobile, isRtl, invalidateRef]);

  // Subtle interactive rotation without blocking vertical mobile scroll (touch-action: pan-y)
  const onPointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === "touch" && isMobile) {
        dragOriginRef.current = { x: e.clientX, y: e.clientY };
        return;
      }
      dragOriginRef.current = { x: e.clientX, y: e.clientY };
      pointerDragRef.current.active = true;
      invalidateRef.current?.();
    },
    [isMobile, invalidateRef]
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!isVisible) return;
      if (dragOriginRef.current) {
        const dx = e.clientX - dragOriginRef.current.x;
        const dy = e.clientY - dragOriginRef.current.y;
        // On touch, engage horizontal spin only when drag is clearly horizontal so scroll never traps
        if (e.pointerType === "touch" && Math.abs(dy) > Math.abs(dx) * 1.15) {
          return;
        }
        pointerDragRef.current.active = true;
        pointerDragRef.current.yaw = THREE.MathUtils.clamp(dx * 0.005, -0.45, 0.45);
        pointerDragRef.current.pitch = THREE.MathUtils.clamp(dy * 0.003, -0.22, 0.22);
        invalidateRef.current?.();
        return;
      }

      // Gentle desktop hover parallax
      if (!isMobile && e.pointerType === "mouse" && !prefersReducedMotion) {
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
        pointerDragRef.current.active = true;
        pointerDragRef.current.yaw = nx * 0.14;
        pointerDragRef.current.pitch = ny * 0.06;
        invalidateRef.current?.();
      }
    },
    [isMobile, isVisible, prefersReducedMotion, invalidateRef]
  );

  const releaseDrag = useCallback(() => {
    dragOriginRef.current = null;
    pointerDragRef.current.active = false;
    invalidateRef.current?.();
  }, [invalidateRef]);

  const handleCreated = useCallback(
    ({ gl }: { gl: THREE.WebGLRenderer }) => {
      gl.setClearColor(0x000000, 0);
      const canvas = gl.domElement;
      const onLost = (ev: Event) => {
        ev.preventDefault();
        onFallback();
      };
      canvas.addEventListener("webglcontextlost", onLost, false);
    },
    [onFallback]
  );

  return (
    <div
      className="relative w-full h-full select-none cursor-grab active:cursor-grabbing"
      style={{ touchAction: "pan-y" }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={releaseDrag}
      onPointerCancel={releaseDrag}
      onPointerLeave={releaseDrag}
    >
      <Canvas
        frameloop="demand"
        dpr={[1, Math.min(dpr, maxDpr)]}
        camera={{
          position: [0, 0.12, isMobile ? 8.15 : 8.35],
          fov: isMobile ? 36 : 34,
          near: 0.1,
          far: 45,
        }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.06,
        }}
        style={{ background: "transparent" }}
        onCreated={handleCreated}
      >
        <InvalidateBridge invalidateRef={invalidateRef} />
        <LoadProgressBridge onModelProgress={handleModelProgress} />

        {/* Adaptive GPU quality: gently steps down DPR only on sustained frame pressure while preserving clarity */}
        <PerformanceMonitor
          ms={250}
          iterations={6}
          threshold={0.72}
          onDecline={() => setDpr((cur) => Math.max(1.35, cur - 0.35))}
          onIncline={() => setDpr(maxDpr)}
        />

        {/* Crisp studio lighting rig (zero shadow maps, zero external HDR downloads) */}
        <ambientLight intensity={0.78} />
        <directionalLight position={[4, 6, 6]} intensity={1.45} color="#ffffff" />
        <directionalLight position={[-4, 2, -2]} intensity={0.65} color="#a7f3d0" />

        {/* Baked 256px procedural reflection environment (1 frame) for authentic metallic aluminum & glass sheen */}
        <Environment resolution={256} frames={1}>
          <Lightformer
            form="rect"
            intensity={2.4}
            position={[0, 5, 4]}
            scale={[10, 4, 1]}
            rotation={[Math.PI / 3, 0, 0]}
            color="#ffffff"
          />
          <Lightformer
            form="rect"
            intensity={1.5}
            position={[-6, 1, 3]}
            scale={[5, 6, 1]}
            rotation={[0, Math.PI / 2, 0]}
            color="#d1fae5"
          />
          <Lightformer
            form="rect"
            intensity={1.3}
            position={[6, 2, 1]}
            scale={[5, 5, 1]}
            rotation={[0, -Math.PI / 2, 0]}
            color="#f8fafc"
          />
        </Environment>

        <Suspense fallback={null}>
          <EcosystemRig
            scrollProgressRef={scrollProgressRef}
            pointerDragRef={pointerDragRef}
            isMobile={isMobile}
            isRtl={isRtl}
            prefersReducedMotion={prefersReducedMotion}
            isVisible={isVisible}
            onTextureProgress={handleTextureProgress}
            onReady={handleRigReady}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
