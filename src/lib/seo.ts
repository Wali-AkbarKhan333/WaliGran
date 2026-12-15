import type { Metadata } from "next";

type SeoLocale = "en" | "ar";

interface PageMetadataOptions {
  locale: SeoLocale;
  title: string;
  description: string;
  path?: string;
  type?: "website" | "article";
}

const SITE_NAME = "Wali Gran";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://www.waligran.com"
).replace(/\/+$/, "");

const SOCIAL_IMAGE =
  `${SITE_URL}/brand/waligran-social.png`;

export function createPageMetadata({
  locale,
  title,
  description,
  path = "",
  type = "website",
}: PageMetadataOptions): Metadata {
  const normalizedPath =
    path === ""
      ? ""
      : path.startsWith("/")
        ? path
        : `/${path}`;

  const pageUrl =
    `${SITE_URL}/${locale}${normalizedPath}`;

  const englishUrl =
    `${SITE_URL}/en${normalizedPath}`;

  const arabicUrl =
    `${SITE_URL}/ar${normalizedPath}`;

  return {
    title,
    description,

    alternates: {
      canonical: pageUrl,

      languages: {
        en: englishUrl,
        ar: arabicUrl,
        "x-default": arabicUrl,
      },
    },

    openGraph: {
      type,
      title,
      description,
      url: pageUrl,
      siteName: SITE_NAME,

      locale:
        locale === "ar"
          ? "ar_SA"
          : "en_SA",

      alternateLocale: [
        locale === "ar"
          ? "en_SA"
          : "ar_SA",
      ],

      images: [
        {
          url: SOCIAL_IMAGE,
          width: 1200,
          height: 630,
          alt:
            "Wali Gran - Your Career. Our Guidance.",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [SOCIAL_IMAGE],
    },
  };
}

export function createHomeMetadata({
  locale,
  title,
  description,
}: Omit<
  PageMetadataOptions,
  "path" | "type"
>): Metadata {
  return createPageMetadata({
    locale,
    title,
    description,
    path: "",
    type: "website",
  });
}
