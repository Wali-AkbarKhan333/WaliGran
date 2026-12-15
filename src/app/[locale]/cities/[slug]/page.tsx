import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { CityDetailPage } from "@/components/cities/CityDetailPage";
import { cityPlaces } from "@/content/cities/places";
import { cityRepository } from "@/data/repositories";
import { getLocalizedList, normalizeLocale } from "@/lib/localization";
import { createPageMetadata } from "@/lib/seo";

interface CityRouteProps {
  params: Promise<{ locale: string; slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  const cities = await cityRepository.getAll();

  return cities.flatMap(({ slug }) => [
    { locale: "en", slug },
    { locale: "ar", slug },
  ]);
}

export async function generateMetadata({
  params,
}: CityRouteProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const currentLocale = normalizeLocale(locale);
  const city = await cityRepository.getBySlug(slug);

  if (!city) {
    return {};
  }

  const metadata = createPageMetadata({
    locale: currentLocale,
    title: city.seo.title[currentLocale],
    description: city.seo.description[currentLocale],
    path: `/cities/${city.slug}`,
    type: "article",
  });

  return {
    ...metadata,
    keywords: city.seo.keywords
      ? [...getLocalizedList(city.seo.keywords, currentLocale)]
      : undefined,
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      publishedTime: city.publishedAt,
      modifiedTime: city.updatedAt,
    },
  };
}

export default async function CityRoute({ params }: Readonly<CityRouteProps>) {
  const { locale, slug } = await params;
  const currentLocale = normalizeLocale(locale);

  setRequestLocale(currentLocale);

  const city = await cityRepository.getBySlug(slug);
  const place = cityPlaces[slug];

  if (!city || !place) {
    notFound();
  }

  const t = await getTranslations("CityDetail");
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.waligran.com"
  ).replace(/\/+$/, "");
  const waliGran = { "@type": "Organization", name: "Wali Gran", url: siteUrl };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: city.title[currentLocale],
    description: city.seo.description[currentLocale],
    about: {
      "@type": "City",
      name: city.shortTitle[currentLocale],
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: city.regionLabel[currentLocale],
      },
    },
    datePublished: city.publishedAt,
    dateModified: city.updatedAt,
    inLanguage: currentLocale === "ar" ? "ar-SA" : "en-SA",
    mainEntityOfPage: `${siteUrl}/${currentLocale}/cities/${city.slug}`,
    author: waliGran,
    publisher: waliGran,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <CityDetailPage
        locale={currentLocale}
        city={city}
        place={place}
        translations={{
          cities: t("cities"),
          primaryAction: t("primaryAction"),
          secondaryAction: t("secondaryAction"),
          mapNote: t("mapNote"),
          fit: t("fit"),
        }}
      />
    </>
  );
}
