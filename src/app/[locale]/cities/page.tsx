import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { CitiesPage } from "@/components/cities/CitiesPage";
import { normalizeLocale } from "@/lib/localization";

interface CitiesRouteProps {
  params: Promise<{
    locale: string;
  }>;

  searchParams: Promise<{
    search?: string;
    region?: string;
  }>;
}

export async function generateMetadata({
  params,
}: Pick<
  CitiesRouteProps,
  "params"
>): Promise<Metadata> {
  const { locale } = await params;

  const currentLocale =
    normalizeLocale(locale);

  const t = await getTranslations({
    locale: currentLocale,
    namespace: "Cities.metadata",
  });

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://www.waligran.com";

  const pageUrl =
    `${siteUrl}/${currentLocale}/cities`;

  const socialImageUrl =
    `${siteUrl}/brand/waligran-social.png`;

  return {
    title: t("title"),
    description: t("description"),

    alternates: {
      canonical: pageUrl,

      languages: {
        en: `${siteUrl}/en/cities`,
        ar: `${siteUrl}/ar/cities`,
        "x-default": `${siteUrl}/ar/cities`,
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

export default async function CitiesRoute({
  params,
  searchParams,
}: Readonly<CitiesRouteProps>) {
  const { locale } = await params;
  const query = await searchParams;

  const currentLocale = normalizeLocale(locale);

  setRequestLocale(currentLocale);

  const t = await getTranslations("Cities");

  return (
    <CitiesPage
      locale={currentLocale}
      search={query.search}
      region={query.region}
      translations={{
        eyebrow: t("hero.eyebrow"),
        title: t("hero.title"),
        description: t("hero.description"),
        searchLabel: t("filters.searchLabel"),
        searchPlaceholder: t("filters.searchPlaceholder"),
        regionLabel: t("filters.regionLabel"),
        allRegions: t("filters.allRegions"),
        submitLabel: t("filters.submit"),
        resultsLabel: t("results.title"),
        careerAreasLabel: t("cards.careerAreas"),
        skillsLabel: t("cards.skills"),
        viewLabel: t("cards.view"),
        emptyTitle: t("empty.title"),
        emptyDescription: t("empty.description"),
        clearFiltersLabel: t("empty.clearFilters"),
      }}
    />
  );
}
