import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { CareerPathsPage } from "@/components/careers/CareerPathsPage";
import { normalizeLocale } from "@/lib/localization";

interface CareerPathsRouteProps {
  params: Promise<{
    locale: string;
  }>;

  searchParams: Promise<{
    search?: string;
    family?: string;
  }>;
}

export async function generateMetadata({
  params,
}: Pick<
  CareerPathsRouteProps,
  "params"
>): Promise<Metadata> {
  const { locale } = await params;

  const currentLocale =
    normalizeLocale(locale);

  const t = await getTranslations({
    locale: currentLocale,
    namespace: "CareerPaths.metadata",
  });

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://www.waligran.com";

  const pageUrl =
    `${siteUrl}/${currentLocale}/career-paths`;

  const socialImageUrl =
    `${siteUrl}/brand/waligran-social.png`;

  return {
    title: t("title"),
    description: t("description"),

    alternates: {
      canonical: pageUrl,

      languages: {
        en:
          `${siteUrl}/en/career-paths`,

        ar:
          `${siteUrl}/ar/career-paths`,

        "x-default":
          `${siteUrl}/ar/career-paths`,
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

export default async function CareerPathsRoute({
  params,
  searchParams,
}: Readonly<CareerPathsRouteProps>) {
  const { locale } = await params;
  const query = await searchParams;

  const currentLocale = normalizeLocale(locale);

  setRequestLocale(currentLocale);

  const t = await getTranslations("CareerPaths");

  return (
    <CareerPathsPage
      locale={currentLocale}
      search={query.search}
      family={query.family}
      translations={{
        eyebrow: t("hero.eyebrow"),
        title: t("hero.title"),
        description: t("hero.description"),
        searchLabel: t("filters.searchLabel"),
        searchPlaceholder: t("filters.searchPlaceholder"),
        familyLabel: t("filters.familyLabel"),
        allFamilies: t("filters.allFamilies"),
        submitLabel: t("filters.submit"),
        resultsLabel: t("results.title"),
        skillsLabel: t("cards.skills"),
        viewLabel: t("cards.view"),
        emptyTitle: t("empty.title"),
        emptyDescription: t("empty.description"),
        clearFiltersLabel: t("empty.clearFilters"),
      }}
    />
  );
}
