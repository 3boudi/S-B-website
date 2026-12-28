"use client";

/**
 * Full-screen Salon DZ Tech loading screen displaying the original scissors-cutting-logo
 * animation at its native 800x450 resolution (cleaned Animated WebP with original GIF fallback),
 * seamlessly centered on its exact matching background (#f7f4f8) — zero extra chrome.
 */
export default function BrandedLoader() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-[#f7f4f8] overflow-hidden select-none">
      <picture className="flex items-center justify-center">
        <source srcSet="/loading.webp" type="image/webp" />
        <img
          src="/loading.gif"
          alt="Salon DZ Tech"
          width={800}
          height={450}
          decoding="sync"
          fetchPriority="high"
          className="max-w-[min(800px,100vw)] max-h-[min(450px,100vh)] w-auto h-auto object-contain"
        />
      </picture>
    </div>
  );
}
