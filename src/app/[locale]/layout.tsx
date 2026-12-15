import type { Metadata } from "next";
import type { ReactNode } from "react";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import { notFound } from "next/navigation";
import {
  NextIntlClientProvider,
  hasLocale,
} from "next-intl";
import { setRequestLocale } from "next-intl/server";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { routing } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";

import { FloatingWhatsAppButton } from "@/components/common/FloatingWhatsAppButton";
import { SiteAnalytics } from "@/components/common/SiteAnalytics";

import "../globals.css";

// One family for both languages: it includes matching Latin glyphs.
const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-plex-arabic",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://www.waligran.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Wali Gran",
  authors: [
    {
      name: "Wali Gran",
      url: siteUrl,
    },
  ],
  creator: "Wali Gran",
  publisher: "Wali Gran",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

interface LocaleLayoutProps {
  children: ReactNode;
  params: Promise<{
    locale: string;
  }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({
    locale,
  }));
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<LocaleLayoutProps>) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    setRequestLocale(routing.defaultLocale);
    notFound();
  }

  setRequestLocale(locale);

  const whatsappT = await getTranslations({
    locale,
    namespace: "WhatsApp",
  });
  
  const safeLocale: "en" | "ar" =
    locale === "ar" ? "ar" : "en";

  return (
    <html
      lang={safeLocale}
      dir={safeLocale === "ar" ? "rtl" : "ltr"}
      className={plexArabic.variable}
    >
      <body>
        {/*
          No client component reads translations, so none are sent to the
          browser. If one ever calls useTranslations, pass only the
          namespaces it needs here.
        */}
        <NextIntlClientProvider messages={null}>
          <div className="flex min-h-screen flex-col">
            <Header locale={safeLocale} />

            <div className="flex-1">
              {children}
            </div>

            <Footer locale={safeLocale} />

            <FloatingWhatsAppButton
              locale={safeLocale}
              label={whatsappT("label")}
              expandedText={whatsappT(
                "expandedText"
              )}
              message={whatsappT("message")}
            />
          </div>
        </NextIntlClientProvider>

        <SiteAnalytics />
      </body>
    </html>
  );
}
