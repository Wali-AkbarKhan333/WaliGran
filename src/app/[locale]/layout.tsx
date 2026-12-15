import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import {
  NextIntlClientProvider,
  hasLocale,
} from "next-intl";
import {
  getMessages,
  setRequestLocale,
} from "next-intl/server";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { routing } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";

import { FloatingWhatsAppButton } from "@/components/common/FloatingWhatsAppButton";
import { SiteAnalytics } from "@/components/common/SiteAnalytics";

import "../globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://www.waligran.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "WaliGran",
  authors: [
    {
      name: "WaliGran",
      url: siteUrl,
    },
  ],
  creator: "WaliGran",
  publisher: "WaliGran",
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

export const dynamicParams = false;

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
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages();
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
    >
      <body>
        <NextIntlClientProvider messages={messages}>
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
