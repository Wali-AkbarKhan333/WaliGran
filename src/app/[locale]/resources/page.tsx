import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { HomeNewsletter } from "@/components/home/HomeNewsletter";
import { ResourcesPage } from "@/components/resources/ResourcesPage";
import { normalizeLocale } from "@/lib/localization";

interface ResourcesRouteProps {
  params: Promise<{
    locale: string;
  }>;

  searchParams: Promise<{
    search?: string;
    category?: string;
    format?: string;
  }>;
}

export async function generateMetadata({
  params,
}: Pick<
  ResourcesRouteProps,
  "params"
>): Promise<Metadata> {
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
  searchParams,
}: Readonly<ResourcesRouteProps>) {
  const { locale } = await params;
  const query = await searchParams;

  const currentLocale = normalizeLocale(locale);

  setRequestLocale(currentLocale);

  const t = await getTranslations("Resources");
  const newsletterT = await getTranslations("Home.newsletter");

  return (
    <>
      <ResourcesPage
        locale={currentLocale}
        search={query.search}
        category={query.category}
        format={query.format}
        translations={{
          eyebrow: t("hero.eyebrow"),
          title: t("hero.title"),
          description: t("hero.description"),
          searchLabel: t("filters.searchLabel"),
          searchPlaceholder: t("filters.searchPlaceholder"),
          categoryLabel: t("filters.categoryLabel"),
          allCategories: t("filters.allCategories"),
          formatLabel: t("filters.formatLabel"),
          allFormats: t("filters.allFormats"),
          submitLabel: t("filters.submit"),
          resultsLabel: t("results.title"),
          readingTimeLabel: t("cards.readingTime"),
          viewLabel: t("cards.view"),
          emptyTitle: t("empty.title"),
          emptyDescription: t("empty.description"),
          clearFiltersLabel: t("empty.clearFilters"),
        }}
      />

      <HomeNewsletter
        locale={currentLocale}
        eyebrow={newsletterT("eyebrow")}
        title={newsletterT("title")}
        description={newsletterT("description")}
        emailLabel={newsletterT("form.emailLabel")}
        emailPlaceholder={newsletterT("form.emailPlaceholder")}
        submitLabel={newsletterT("form.submit")}
        submittingLabel={newsletterT("form.submitting")}
        successTitle={newsletterT("success.title")}
        successDescription={newsletterT("success.description")}
        invalidEmailMessage={newsletterT("validation.invalidEmail")}
        privacyMessage={newsletterT("privacy")}
      />
    </>
  );
}
