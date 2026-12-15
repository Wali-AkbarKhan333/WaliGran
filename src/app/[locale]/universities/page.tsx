import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { UniversitiesPage } from "@/components/universities/UniversitiesPage";
import { normalizeLocale } from "@/lib/localization";

interface UniversitiesRouteProps {
  params: Promise<{
    locale: string;
  }>;

  searchParams: Promise<{
    search?: string;
    category?: string;
    ownership?: string;
  }>;
}

export async function generateMetadata({
  params,
}: Pick<
  UniversitiesRouteProps,
  "params"
>): Promise<Metadata> {
  const { locale } = await params;

  const currentLocale =
    normalizeLocale(locale);

  const t = await getTranslations({
    locale: currentLocale,
    namespace: "Universities.metadata",
  });

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://www.waligran.com";

  const pageUrl =
    `${siteUrl}/${currentLocale}/universities`;

  const socialImageUrl =
    `${siteUrl}/brand/waligran-social.png`;

  return {
    title: t("title"),
    description: t("description"),

    alternates: {
      canonical: pageUrl,

      languages: {
        en:
          `${siteUrl}/en/universities`,

        ar:
          `${siteUrl}/ar/universities`,

        "x-default":
          `${siteUrl}/ar/universities`,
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

export default async function UniversitiesRoute({
  params,
  searchParams,
}: Readonly<UniversitiesRouteProps>) {
  const { locale } = await params;
  const query = await searchParams;

  const currentLocale = normalizeLocale(locale);

  setRequestLocale(currentLocale);

  const t = await getTranslations("Universities");

  return (
    <UniversitiesPage
      locale={currentLocale}
      search={query.search}
      category={query.category}
      ownership={query.ownership}
      translations={{
        eyebrow: t("hero.eyebrow"),
        title: t("hero.title"),
        description: t("hero.description"),

        searchLabel: t("filters.searchLabel"),

        searchPlaceholder: t("filters.searchPlaceholder"),

        categoryLabel: t("filters.categoryLabel"),

        allCategories: t("filters.allCategories"),

        ownershipLabel: t("filters.ownershipLabel"),

        allOwnershipTypes: t("filters.allOwnershipTypes"),

        submitLabel: t("filters.submit"),

        resultsLabel: t("results.title"),

        programAreasLabel: t("cards.programAreas"),

        skillsLabel: t("cards.skills"),

        viewLabel: t("cards.view"),

        emptyTitle: t("empty.title"),

        emptyDescription: t("empty.description"),

        clearFiltersLabel: t("empty.clearFilters"),
      }}
    />
  );
}
