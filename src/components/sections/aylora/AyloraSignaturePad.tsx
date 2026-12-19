"use client";

import React, { useEffect, useRef } from "react";
import { Eraser, PenTool } from "lucide-react";

interface AyloraSignaturePadProps {
  value: string | null;
  onChange: (dataUrl: string | null) => void;
  placeholder: string;
  clearLabel: string;
  signedLabel: string;
}

export default function AyloraSignaturePad({
  value,
  onChange,
  placeholder,
  clearLabel,
  signedLabel,
}: AyloraSignaturePadProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const hasStrokeRef = useRef(false);

  // Size canvas cleanly with DPR scaling while preserving any existing signature
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextWidth = Math.round(rect.width * dpr);
      const nextHeight = Math.round(rect.height * dpr);
      if (canvas.width === nextWidth && canvas.height === nextHeight) return;

      canvas.width = nextWidth;
      canvas.height = nextHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.scale(dpr, dpr);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = 2.25;
      ctx.strokeStyle = "#111827";

      if (value) {
        const img = new Image();
        img.onload = () => {
          ctx.clearRect(0, 0, rect.width, rect.height);
          ctx.drawImage(img, 0, 0, rect.width, rect.height);
        };
        img.src = value;
      }
    };

    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [value]);

  function getPoint(e: React.PointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  }

  function handlePointerDown(e: React.PointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const pt = getPoint(e);
    if (!canvas || !ctx || !pt) return;

    canvas.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    hasStrokeRef.current = true;
    // Always draw crisp dark ink so the exported PNG prints sharply on white PDF
    ctx.strokeStyle = "#111827";
    ctx.lineWidth = 2.25;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
  }

  function handlePointerMove(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const pt = getPoint(e);
    if (!canvas || !ctx || !pt) return;

    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
  }

  function finishStroke(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      canvas.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if already released
    }
    if (hasStrokeRef.current) {
      onChange(canvas.toDataURL("image/png"));
    }
  }

  function handleClear() {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    hasStrokeRef.current = false;
    onChange(null);
  }

  return (
    <div className="space-y-2">
      {/* White paper signing surface so ink stays sharp in both Light/Dark & Print */}
      <div
        className={`relative rounded-xl border-2 border-dashed transition-colors overflow-hidden bg-white ${
          value
            ? "border-[#25d366]/60"
            : "border-border dark:border-white/25"
        }`}
      >
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishStroke}
          onPointerCancel={finishStroke}
          className="block w-full h-[148px] sm:h-[160px] touch-none cursor-crosshair"
        />

        {/* Baseline guide */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-5 bottom-6 border-b border-dashed border-neutral-300"
        />

        {!value && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1.5 text-neutral-400">
            <PenTool className="h-4 w-4" />
            <span className="text-xs font-medium px-3 text-center">
              {placeholder}
            </span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-2">
        <span
          className={`text-[11px] font-medium ${
            value
              ? "text-[#128c7e] dark:text-[#25d366]"
              : "text-muted-foreground"
          }`}
        >
          {value ? signedLabel : ""}
        </span>

        <button
          type="button"
          onClick={handleClear}
          disabled={!value}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-border bg-background text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-accent disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          <Eraser className="h-3.5 w-3.5" />
          {clearLabel}
        </button>
      </div>
    </div>
  );
}
