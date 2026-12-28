import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { SITE_URL } from "@/lib/seo";

const PUBLIC_ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "", changeFrequency: "weekly", priority: 1.0 },
  { path: "/features", changeFrequency: "weekly", priority: 0.9 },
  { path: "/pricing", changeFrequency: "weekly", priority: 0.9 },
  { path: "/faq", changeFrequency: "monthly", priority: 0.85 },
  { path: "/download", changeFrequency: "weekly", priority: 0.9 },
  { path: "/nails", changeFrequency: "weekly", priority: 0.9 },
  { path: "/guide", changeFrequency: "monthly", priority: 0.8 },
  { path: "/nails/guide", changeFrequency: "monthly", priority: 0.8 },
  { path: "/tutorials", changeFrequency: "weekly", priority: 0.8 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.7 },
  { path: "/support", changeFrequency: "monthly", priority: 0.7 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.4 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-27T00:00:00.000Z");
  const entries: MetadataRoute.Sitemap = [];

  for (const route of PUBLIC_ROUTES) {
    const languages: Record<string, string> = {
      "x-default": `${SITE_URL}/ar${route.path}`,
    };
    for (const loc of routing.locales) {
      languages[loc] = `${SITE_URL}/${loc}${route.path}`;
    }

    for (const locale of routing.locales) {
      entries.push({
        url: `${SITE_URL}/${locale}${route.path}`,
        lastModified,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates: { languages },
      });
    }
  }

  return entries;
}
