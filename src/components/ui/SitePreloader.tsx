"use client";

/**
 * Non-blocking preloader placeholder.
 * Previously emitted a full-screen SSR opacity-100 GIF overlay that blocked
 * LCP and hid initial page content from crawlers. Kept as a no-op export so
 * imports remain stable while first paint renders immediately.
 */
export default function SitePreloader() {
  return null;
}
