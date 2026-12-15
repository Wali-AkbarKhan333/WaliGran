import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getTranslations,
  setRequestLocale,
} from "next-intl/server";

import { CityDetailPage } from "@/components/cities/CityDetailPage";
import {
  cityRepository,
} from "@/data/repositories";
import { 
  getLocalizedList,
  getLocalizedText,
  normalizeLocale,
} from "@/lib/localization";

interface CityRouteProps {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  const cities =
    await cityRepository.getAll();

  return cities.flatMap((city) => [
    {
      locale: "en",
      slug: city.slug,
    },
    {
      locale: "ar",
      slug: city.slug,
    },
  ]);
}

export async function generateMetadata({
  params,
}: CityRouteProps): Promise<Metadata> {
  const { locale, slug } = await params;

  const currentLocale =
    normalizeLocale(locale);

  const city =
    await cityRepository.getBySlug(slug);

  if (!city) {
    return {};
  }

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://www.waligran.com";

  const pageUrl =
    `${siteUrl}/${currentLocale}/cities/${city.slug}`;

    const socialImageUrl =
  `${siteUrl}/brand/waligran-social.png`;

  return {
    title: getLocalizedText(
      city.seo.title,
      currentLocale
    ),

    description: getLocalizedText(
      city.seo.description,
      currentLocale
    ),

    keywords: city.seo.keywords
    ? [
        ...getLocalizedList(
          city.seo.keywords,
          currentLocale
        ),
      ]
    : undefined,

    alternates: {
      canonical: pageUrl,

      languages: {
        en:
          `${siteUrl}/en/cities/${city.slug}`,
      
        ar:
          `${siteUrl}/ar/cities/${city.slug}`,
      
        "x-default":
          `${siteUrl}/ar/cities/${city.slug}`,
      },
    },

    openGraph: {
      type: "article",
    
      title: getLocalizedText(
        city.seo.title,
        currentLocale
      ),
    
      description: getLocalizedText(
        city.seo.description,
        currentLocale
      ),
    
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
    
      publishedTime:
        city.publishedAt,
    
      modifiedTime:
        city.updatedAt,
    },

    twitter: {
      card: "summary_large_image",
    
      title: getLocalizedText(
        city.seo.title,
        currentLocale
      ),
    
      description: getLocalizedText(
        city.seo.description,
        currentLocale
      ),
    
      images: [socialImageUrl],
    },
  };
}

export default async function CityRoute({
  params,
}: Readonly<CityRouteProps>) {
  const { locale, slug } = await params;

  const currentLocale =
    normalizeLocale(locale);

  setRequestLocale(currentLocale);

  const city =
    await cityRepository.getBySlug(slug);

  if (!city) {
    notFound();
  }

  const t = await getTranslations(
    "CityDetail"
  );

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://www.waligran.com";

  const pageUrl =
    `${siteUrl}/${currentLocale}/cities/${city.slug}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",

    headline: getLocalizedText(
      city.title,
      currentLocale
    ),

    description: getLocalizedText(
      city.description,
      currentLocale
    ),

    about: {
      "@type": "City",

      name: getLocalizedText(
        city.shortTitle,
        currentLocale
      ),

      containedInPlace: {
        "@type":
          "AdministrativeArea",

        name: getLocalizedText(
          city.regionLabel,
          currentLocale
        ),
      },
    },

    keywords: getLocalizedList(
      city.commonSkills,
      currentLocale
    ),

    datePublished: city.publishedAt,
    dateModified: city.updatedAt,

    inLanguage:
      currentLocale === "ar"
        ? "ar-SA"
        : "en-SA",

    mainEntityOfPage: pageUrl,

    publisher: {
      "@type": "Organization",
      name: "Wali Gran",
      url: siteUrl,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            structuredData
          ).replace(/</g, "\\u003c"),
        }}
      />

      <CityDetailPage
        locale={currentLocale}
        city={city}
        translations={{
          breadcrumbHome: t(
            "breadcrumb.home"
          ),

          breadcrumbCities: t(
            "breadcrumb.cities"
          ),

          overview: t(
            "sections.overview"
          ),

          careerAreas: t(
            "sections.careerAreas"
          ),

          considerations: t(
            "sections.considerations"
          ),

          commonSkills: t(
            "sections.commonSkills"
          ),

          workEnvironments: t(
            "sections.workEnvironments"
          ),

          consultationTitle: t(
            "consultation.title"
          ),

          consultationDescription: t(
            "consultation.description"
          ),

          consultationAction: t(
            "consultation.action"
          ),

          backToCities: t(
            "actions.backToCities"
          ),

          disclaimer: t("disclaimer"),
        }}
      />
    </>
  );
}
