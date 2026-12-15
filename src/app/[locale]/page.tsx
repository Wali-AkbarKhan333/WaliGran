import type { Metadata } from "next";
import {
  getTranslations,
  setRequestLocale,
} from "next-intl/server";

import { Homepage } from "@/components/home/Homepage";
import {
  normalizeLocale,
} from "@/lib/localization";
import {
  createHomeMetadata,
} from "@/lib/seo";

interface LocaleHomePageProps {
  params: Promise<{
    locale: string;
  }>;
}

export async function generateMetadata({
  params,
}: LocaleHomePageProps): Promise<Metadata> {
  const { locale } = await params;

  const currentLocale =
    normalizeLocale(locale);

  const t = await getTranslations({
    locale: currentLocale,
    namespace: "Metadata.home",
  });

  return createHomeMetadata({
    locale: currentLocale,
    title: t("title"),
    description: t("description"),
  });
}

export default async function LocaleHomePage({
  params,
}: Readonly<LocaleHomePageProps>) {
  const { locale } = await params;

  const currentLocale =
    normalizeLocale(locale);

  setRequestLocale(currentLocale);

  const t = await getTranslations({
    locale: currentLocale,
    namespace: "Metadata.home",
  });

  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://www.waligran.com"
  ).replace(/\/+$/, "");

  const pageUrl =
    `${siteUrl}/${currentLocale}`;

  const organizationId =
    `${siteUrl}/#organization`;

  const websiteId =
    `${siteUrl}/#website`;

  const structuredData = [
    {
      "@context":
        "https://schema.org",

      "@type":
        "Organization",

      "@id":
        organizationId,

      name:
        "Wali Gran",

      alternateName: [
        "WaliGran",
        "واليجران",
        "والي جران",
      ],

      url:
        siteUrl,

      logo: {
        "@type":
          "ImageObject",

        url:
          `${siteUrl}/brand/waligran-logo.png`,
      },

      areaServed: {
        "@type":
          "Country",

        name:
          "Saudi Arabia",
      },
    },

    {
      "@context":
        "https://schema.org",

      "@type":
        "WebSite",

      "@id":
        websiteId,

      name:
        "Wali Gran",

      alternateName: [
        "WaliGran",
        "واليجران",
        "والي جران",
      ],

      url:
        siteUrl,

      publisher: {
        "@id":
          organizationId,
      },

      inLanguage: [
        "ar-SA",
        "en-SA",
      ],
    },

    {
      "@context":
        "https://schema.org",

      "@type":
        "WebPage",

      "@id":
        `${pageUrl}/#webpage`,

      url:
        pageUrl,

      name:
        t("title"),

      description:
        t("description"),

      inLanguage:
        currentLocale === "ar"
          ? "ar-SA"
          : "en-SA",

      isPartOf: {
        "@id":
          websiteId,
      },

      about: {
        "@id":
          organizationId,
      },

      audience: {
        "@type":
          "Audience",

        audienceType:
          currentLocale === "ar"
            ? "الطلاب والخريجون والمهنيون في المملكة العربية السعودية"
            : "Students, graduates, and professionals in Saudi Arabia",
      },
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            structuredData
          ).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <Homepage
        locale={currentLocale}
      />
    </>
  );
}
