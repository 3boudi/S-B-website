import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";

const intlMiddleware = createMiddleware(routing);

const CANONICAL_HOST = "salondz.tech";
const WWW_HOST = "www.salondz.tech";

const LOCALE_PREFIX_RE = /^\/(ar|fr|en)(\/|$)/;

const NON_LOCALE_EXACT = new Set([
  "/robots.txt",
  "/sitemap.xml",
  "/llms.txt",
  "/manifest.webmanifest",
]);

const NON_LOCALE_PREFIXES = [
  "/api/",
  "/tv",
  "/aylora-contract",
  "/ecom-shymss-offer-x94k7m",
  "/nails",
  "/support",
  "/contract-ar",
  "/contract-work",
];

function isNonLocalePath(pathname: string): boolean {
  if (NON_LOCALE_EXACT.has(pathname)) return true;
  if (pathname.endsWith(".html") || pathname.endsWith(".xml") || pathname.endsWith(".txt")) {
    return true;
  }
  return NON_LOCALE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

export default function proxy(request: NextRequest) {
  const hostCandidates = [
    request.nextUrl.hostname,
    request.headers.get("host"),
    request.headers.get("x-forwarded-host"),
  ]
    .filter((h): h is string => Boolean(h))
    .map((h) => h.toLowerCase().split(":")[0].trim());

  const isWww = hostCandidates.includes(WWW_HOST);
  const isCanonical = hostCandidates.includes(CANONICAL_HOST);
  const { pathname, search } = request.nextUrl;

  // 1. Canonical 301 redirect: www.salondz.tech -> salondz.tech (single-hop for root)
  if (isWww) {
    const destPath = pathname === "/" ? "/ar" : pathname;
    const target = new URL(`${destPath}${search}`, `https://${CANONICAL_HOST}`);
    return NextResponse.redirect(target, 301);
  }

  // 2. Permanent 301 from apex "/" -> "/ar" (localeDetection is disabled; consolidates link equity)
  if (pathname === "/") {
    const base = isCanonical ? `https://${CANONICAL_HOST}` : request.url;
    const target = new URL(`/ar${search}`, base);
    return NextResponse.redirect(target, 301);
  }

  // 3. Bypass next-intl for metadata endpoints, AI manifests, APIs, TV pairing, and static HTML files
  if (isNonLocalePath(pathname)) {
    return NextResponse.next();
  }

  // 4. Delegate locale routes (and any other localized path) to next-intl
  if (LOCALE_PREFIX_RE.test(pathname)) {
    return intlMiddleware(request);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|videos|images|download|.*\\.(?:png|jpg|jpeg|webp|gif|svg|ico|pdf|apk|mp4|woff2|css|js|map)$).*)",
  ],
};
