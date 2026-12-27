import type { Metadata, Viewport } from "next";
import { BRAND_NAME, DEFAULT_OG_IMAGE, HOME_SEO, SITE_URL } from "@/lib/seo";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fcf5eb" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: HOME_SEO.ar.title,
  description: HOME_SEO.ar.description,
  applicationName: BRAND_NAME,
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  authors: [{ name: BRAND_NAME, url: SITE_URL }],
  creator: BRAND_NAME,
  publisher: BRAND_NAME,
  openGraph: {
    title: HOME_SEO.ar.ogTitle,
    description: HOME_SEO.ar.ogDescription,
    url: `${SITE_URL}/ar`,
    siteName: BRAND_NAME,
    images: [
      {
        url: DEFAULT_OG_IMAGE.url,
        width: DEFAULT_OG_IMAGE.width,
        height: DEFAULT_OG_IMAGE.height,
        type: DEFAULT_OG_IMAGE.type,
        alt: "Salon DZ Tech — تطبيق صالون رقم 1",
      },
    ],
    locale: "ar_DZ",
    alternateLocale: ["fr_DZ", "en_US"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_SEO.ar.ogTitle,
    description: HOME_SEO.ar.ogDescription,
    images: [DEFAULT_OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "q1jarEVDEmuBTbPULI7_nAgz0_vtXJFkTKEUg22y6oQ",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
