import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getTranslations,
  setRequestLocale,
} from "next-intl/server";

import { UniversityDetailPage } from "@/components/universities/UniversityDetailPage";
import {
  cityRepository,
  universityRepository,
} from "@/data/repositories";
import {
  getLocalizedList,
  getLocalizedText,
  normalizeLocale,
} from "@/lib/localization";

interface UniversityRouteProps {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  const universities =
    await universityRepository.getAll();

  return universities.flatMap(
    (university) => [
      {
        locale: "en",
        slug: university.slug,
      },
      {
        locale: "ar",
        slug: university.slug,
      },
    ]
  );
}

export async function generateMetadata({
  params,
}: UniversityRouteProps): Promise<Metadata> {
  const { locale, slug } = await params;

  const currentLocale =
    normalizeLocale(locale);

  const university =
    await universityRepository.getBySlug(slug);

  if (!university) {
    return {};
  }

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://www.waligran.com";

  const pageUrl =
    `${siteUrl}/${currentLocale}/universities/${university.slug}`;

    const socialImageUrl =
  `${siteUrl}/brand/waligran-social.png`;

  return {
    title: getLocalizedText(
      university.seo.title,
      currentLocale
    ),

    description: getLocalizedText(
      university.seo.description,
      currentLocale
    ),

    keywords: university.seo.keywords
    ? [
        ...getLocalizedList(
          university.seo.keywords,
          currentLocale
        ),
      ]
    : undefined,

    alternates: {
      canonical: pageUrl,

      languages: {
        en:
          `${siteUrl}/en/universities/${university.slug}`,
      
        ar:
          `${siteUrl}/ar/universities/${university.slug}`,
      
        "x-default":
          `${siteUrl}/ar/universities/${university.slug}`,
      },
    },

    openGraph: {
      type: "website",
    
      title: getLocalizedText(
        university.seo.title,
        currentLocale
      ),
    
      description: getLocalizedText(
        university.seo.description,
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
    },
    twitter: {
      card: "summary_large_image",
    
      title: getLocalizedText(
        university.seo.title,
        currentLocale
      ),
    
      description: getLocalizedText(
        university.seo.description,
        currentLocale
      ),
    
      images: [socialImageUrl],
    },
  };
}

export default async function UniversityRoute({
  params,
}: Readonly<UniversityRouteProps>) {
  const { locale, slug } = await params;

  const currentLocale =
    normalizeLocale(locale);

  setRequestLocale(currentLocale);

  const university =
    await universityRepository.getBySlug(slug);

  if (!university) {
    notFound();
  }

  const [
    relatedUniversities,
    city,
  ] = await Promise.all([
    universityRepository.getRelated(
      university.id,
      2
    ),

    cityRepository.getById(
      university.cityId
    ),
  ]);

  const t = await getTranslations(
    "UniversityDetail"
  );

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://www.waligran.com";

  const pageUrl =
    `${siteUrl}/${currentLocale}/universities/${university.slug}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollegeOrUniversity",

    name: getLocalizedText(
      university.name,
      currentLocale
    ),

    alternateName: getLocalizedText(
      university.shortName,
      currentLocale
    ),

    description: getLocalizedText(
      university.description,
      currentLocale
    ),

    url: university.website ?? pageUrl,

    foundingDate: university.foundedYear
      ? String(university.foundedYear)
      : undefined,

    address: city
      ? {
          "@type": "PostalAddress",

          addressLocality:
            getLocalizedText(
              city.shortTitle,
              currentLocale
            ),

          addressRegion:
            getLocalizedText(
              city.regionLabel,
              currentLocale
            ),

          addressCountry: "SA",
        }
      : undefined,

    sameAs: university.website
      ? [university.website]
      : undefined,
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

      <UniversityDetailPage
        locale={currentLocale}
        university={university}
        relatedUniversities={
          relatedUniversities
        }
        cityName={
          city
            ? getLocalizedText(
                city.shortTitle,
                currentLocale
              )
            : undefined
        }
        translations={{
          breadcrumbHome: t(
            "breadcrumb.home"
          ),

          breadcrumbUniversities: t(
            "breadcrumb.universities"
          ),

          overview: t(
            "sections.overview"
          ),

          programAreas: t(
            "sections.programAreas"
          ),

          careerConsiderations: t(
            "sections.careerConsiderations"
          ),

          developedSkills: t(
            "sections.developedSkills"
          ),

          graduateOpportunities: t(
            "sections.graduateOpportunities"
          ),

          studentEnvironments: t(
            "sections.studentEnvironments"
          ),

          relatedUniversities: t(
            "sections.relatedUniversities"
          ),

          founded: t(
            "meta.founded"
          ),

          universityWebsite: t(
            "actions.universityWebsite"
          ),

          relatedUniversityAction: t(
            "actions.viewRelated"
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

          backToUniversities: t(
            "actions.backToUniversities"
          ),

          disclaimer: t("disclaimer"),
        }}
      />
    </>
  );
}
