import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

const DISALLOWED_PATHS = [
  "/api/",
  "/tv",
  "/*.pdf",
  "/download/*.exe",
  "/downloads/*.exe",
  "/download/*.apk",
  "/aylora-contract",
  "/*/aylora-contract",
  "/*/aylora-contract/*",
  "/ecom-shymss-offer-x94k7m",
  "/*/ecom-shymss-offer-x94k7m",
  "/*/sheymss_app",
  "/*/nails_app_dowload",
  "/admin-contract-sheymss-x89k2.html",
  "/contract_ar.html",
  "/contract_fr.html",
  "/contract-work.html",
  "/contract-ar/",
  "/contract-work/",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/llms.txt"],
        disallow: DISALLOWED_PATHS,
      },
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "Applebot",
          "OAI-SearchBot",
          "GPTBot",
          "ChatGPT-User",
          "PerplexityBot",
          "ClaudeBot",
          "anthropic-ai",
        ],
        allow: ["/", "/llms.txt"],
        disallow: DISALLOWED_PATHS,
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
