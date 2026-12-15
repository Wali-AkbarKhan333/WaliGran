import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { ResourcesCta, ResourcesPage } from "@/components/resources/ResourcesPage";
import { normalizeLocale } from "@/lib/localization";

interface ResourcesRouteProps {
  params: Promise<{
    locale: string;
  }>;
}

export async function generateMetadata({
  params,
}: ResourcesRouteProps): Promise<Metadata> {
  const { locale } = await params;

  const currentLocale =
    normalizeLocale(locale);

  const t = await getTranslations({
    locale: currentLocale,
    namespace: "Resources.metadata",
  });

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://www.waligran.com";

  const pageUrl =
    `${siteUrl}/${currentLocale}/resources`;

  const socialImageUrl =
    `${siteUrl}/brand/waligran-social.png`;

  return {
    title: t("title"),
    description: t("description"),

    alternates: {
      canonical: pageUrl,

      languages: {
        en:
          `${siteUrl}/en/resources`,

        ar:
          `${siteUrl}/ar/resources`,

        "x-default":
          `${siteUrl}/ar/resources`,
      },
    },

    openGraph: {
      type: "website",

      title: t("title"),
      description: t("description"),

      url: pageUrl,
      siteName: "Wali Gran",

      locale:
        currentLocale === "ar"
          ? "ar_SA"
          : "en_SA",

      alternateLocale: [
        currentLocale === "ar"
          ? "en_SA"
          : "ar_SA",
      ],

      images: [
        {
          url: socialImageUrl,
          width: 1200,
          height: 630,
          alt:
            "Wali Gran - Your Career. Our Guidance.",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",

      title: t("title"),
      description: t("description"),

      images: [socialImageUrl],
    },
  };
}

export default async function ResourcesRoute({
  params,
}: Readonly<ResourcesRouteProps>) {
  const { locale } = await params;

  const currentLocale = normalizeLocale(locale);

  setRequestLocale(currentLocale);

  return (
    <>
      <ResourcesPage locale={currentLocale} />

      <ResourcesCta locale={currentLocale} />
    </>
  );
}
