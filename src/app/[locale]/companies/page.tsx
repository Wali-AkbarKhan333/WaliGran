import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { CompaniesPage } from "@/components/companies/CompaniesPage";
import { normalizeLocale } from "@/lib/localization";

interface CompaniesRouteProps {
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
  CompaniesRouteProps,
  "params"
>): Promise<Metadata> {
  const { locale } = await params;

  const currentLocale =
    normalizeLocale(locale);

  const t = await getTranslations({
    locale: currentLocale,
    namespace: "Companies.metadata",
  });

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://www.waligran.com";

  const pageUrl =
    `${siteUrl}/${currentLocale}/companies`;

  const socialImageUrl =
    `${siteUrl}/brand/waligran-social.png`;

  return {
    title: t("title"),
    description: t("description"),

    alternates: {
      canonical: pageUrl,

      languages: {
        en:
          `${siteUrl}/en/companies`,

        ar:
          `${siteUrl}/ar/companies`,

        "x-default":
          `${siteUrl}/ar/companies`,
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

export default async function CompaniesRoute({
  params,
  searchParams,
}: Readonly<CompaniesRouteProps>) {
  const { locale } = await params;
  const query = await searchParams;

  const currentLocale = normalizeLocale(locale);

  setRequestLocale(currentLocale);

  const t = await getTranslations("Companies");

  return (
    <CompaniesPage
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
