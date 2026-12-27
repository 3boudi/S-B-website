import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { ThemeProvider } from "@/components/theme-provider";
import { BuyModalProvider } from "@/components/ui/BuyModal";
import BarberBackground from "@/components/ui/BarberBackground";
import { routing } from "@/i18n/routing";
import { buildLocalizedMetadata, HOME_SEO, normalizeLocale } from "@/lib/seo";
import { buildCoreGraph } from "@/lib/structuredData";
import { LAYOUT_NAMESPACES, pickMessages } from "@/lib/i18nNamespaces";
import Script from "next/script";
import { Inter, DM_Sans, Noto_Kufi_Arabic } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const notoKufiArabic = Noto_Kufi_Arabic({
  subsets: ["arabic"],
  variable: "--font-noto-kufi",
  display: "swap",
  weight: ["400", "700", "800"],
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const seo = HOME_SEO[locale];
  return buildLocalizedMetadata({
    locale,
    pathname: "",
    title: seo.title,
    description: seo.description,
    ogTitle: seo.ogTitle,
    ogDescription: seo.ogDescription,
  });
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  setRequestLocale(locale);
  const allMessages = await getMessages();
  const layoutMessages = pickMessages(allMessages, LAYOUT_NAMESPACES);
  const isRTL = locale === "ar";
  const coreGraph = buildCoreGraph(locale);

  return (
    <html
      lang={locale}
      dir={isRTL ? "rtl" : "ltr"}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${dmSans.variable} ${notoKufiArabic.variable}`}
    >
      <body className="min-h-screen bg-transparent text-foreground antialiased">
        <Script id="theme-loader" strategy="beforeInteractive">
          {`(function(){try{var s=localStorage.getItem('theme');if(s==='dark'){document.documentElement.classList.add('dark')}else{document.documentElement.classList.remove('dark')}}catch(e){}})()`}
        </Script>

        {/* Unified SEO / AEO / GEO Entity Graph (Organization, WebSite, SoftwareApplication) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(coreGraph) }}
        />

        <ThemeProvider>
          <BarberBackground />
          <NextIntlClientProvider locale={locale} messages={layoutMessages}>
            <BuyModalProvider>{children}</BuyModalProvider>
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
