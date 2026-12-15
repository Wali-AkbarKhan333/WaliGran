import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { CareerToolsPage } from "@/components/tools/CareerToolsPage";
import { normalizeLocale } from "@/lib/localization";

interface CareerToolsRouteProps {
  params: Promise<{
    locale: string;
  }>;

  searchParams: Promise<{
    search?: string;
    category?: string;
    availability?: string;
  }>;
}

export async function generateMetadata({
  params,
}: Pick<
  CareerToolsRouteProps,
  "params"
>): Promise<Metadata> {
  const { locale } = await params;

  const currentLocale =
    normalizeLocale(locale);

  const t = await getTranslations({
    locale: currentLocale,
    namespace: "CareerTools.metadata",
  });

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://www.waligran.com";

  const pageUrl =
    `${siteUrl}/${currentLocale}/tools`;

  const socialImageUrl =
    `${siteUrl}/brand/waligran-social.png`;

  return {
    title: t("title"),
    description: t("description"),

    alternates: {
      canonical: pageUrl,

      languages: {
        en:
          `${siteUrl}/en/tools`,

        ar:
          `${siteUrl}/ar/tools`,

        "x-default":
          `${siteUrl}/ar/tools`,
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

export default async function CareerToolsRoute({
  params,
  searchParams,
}: Readonly<CareerToolsRouteProps>) {
  const { locale } = await params;
  const query = await searchParams;

  const currentLocale = normalizeLocale(locale);

  setRequestLocale(currentLocale);

  const t = await getTranslations("CareerTools");

  return (
    <CareerToolsPage
      locale={currentLocale}
      search={query.search}
      category={query.category}
      availability={query.availability}
      translations={{
        eyebrow: t("hero.eyebrow"),
        title: t("hero.title"),
        description: t("hero.description"),

        searchLabel: t("filters.searchLabel"),

        searchPlaceholder: t("filters.searchPlaceholder"),

        categoryLabel: t("filters.categoryLabel"),

        allCategories: t("filters.allCategories"),

        availabilityLabel: t("filters.availabilityLabel"),

        allAvailabilityTypes: t("filters.allAvailabilityTypes"),

        submitLabel: t("filters.submit"),

        resultsLabel: t("results.title"),

        benefitsLabel: t("cards.benefits"),

        estimatedTimeLabel: t("cards.estimatedTime"),

        fileUploadLabel: t("cards.fileUpload"),

        viewLabel: t("cards.view"),

        emptyTitle: t("empty.title"),

        emptyDescription: t("empty.description"),

        clearFiltersLabel: t("empty.clearFilters"),
      }}
    />
  );
}
