
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getTranslations,
  setRequestLocale,
} from "next-intl/server";

import { SolutionDetailPage } from "@/components/solutions/SolutionDetailPage";
import type { SolutionPricingItem } from "@/components/solutions/SolutionPricingSection";
import {
  servicePricing,
  type ServicePricingItem,
} from "@/config/service-pricing";
import { solutionRepository } from "@/data/repositories";
import {
  getLocalizedList,
  getLocalizedText,
  normalizeLocale,
} from "@/lib/localization";

interface SolutionRouteProps {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  const solutions =
    await solutionRepository.getAll();

  return solutions.flatMap((solution) => [
    {
      locale: "en",
      slug: solution.slug,
    },
    {
      locale: "ar",
      slug: solution.slug,
    },
  ]);
}

export async function generateMetadata({
  params,
}: SolutionRouteProps): Promise<Metadata> {
  const { locale, slug } = await params;

  const currentLocale =
    normalizeLocale(locale);

  const solution =
    await solutionRepository.getBySlug(slug);

  if (!solution) {
    return {};
  }

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://www.waligran.com";

  const pageUrl =
    `${siteUrl}/${currentLocale}/solutions/${solution.slug}`;
    
    const socialImageUrl =
  `${siteUrl}/brand/waligran-social.png`;

  return {
    title: getLocalizedText(
      solution.seo.title,
      currentLocale
    ),

    description: getLocalizedText(
      solution.seo.description,
      currentLocale
    ),

    keywords: solution.seo.keywords
      ? [
          ...getLocalizedList(
            solution.seo.keywords,
            currentLocale
          ),
        ]
      : undefined,

      alternates: {
        canonical: pageUrl,
      
        languages: {
          en:
            `${siteUrl}/en/solutions/${solution.slug}`,
      
          ar:
            `${siteUrl}/ar/solutions/${solution.slug}`,
      
          "x-default":
            `${siteUrl}/ar/solutions/${solution.slug}`,
        },
      },

    openGraph: {
      type: "article",

      title: getLocalizedText(
        solution.seo.title,
        currentLocale
      ),

      description: getLocalizedText(
        solution.seo.description,
        currentLocale
      ),

      url: pageUrl,

      siteName: "Wali Gran",

      locale:
  currentLocale === "ar"
    ? "ar_SA"
    : "en_SA",

images: [
  {
    url: socialImageUrl,
    width: 1200,
    height: 630,
    alt: "Wali Gran - Your Career. Our Guidance.",
  },
],

      publishedTime:
        solution.publishedAt,

      modifiedTime:
        solution.updatedAt,
    },
    twitter: {
      card: "summary_large_image",
    
      title: getLocalizedText(
        solution.seo.title,
        currentLocale
      ),
    
      description: getLocalizedText(
        solution.seo.description,
        currentLocale
      ),
    
      images: [socialImageUrl],
    },
  };
}

export default async function SolutionRoute({
  params,
}: Readonly<SolutionRouteProps>) {
  const { locale, slug } = await params;

  const currentLocale =
    normalizeLocale(locale);

  setRequestLocale(currentLocale);

  const solution =
    await solutionRepository.getBySlug(slug);

  if (!solution) {
    notFound();
  }

  const t = await getTranslations({
    locale: currentLocale,
    namespace: "SolutionDetail",
  });

  const pricingT =
    await getTranslations({
      locale: currentLocale,
      namespace: "PricingPage",
    });

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://www.waligran.com";

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",

    name: getLocalizedText(
      solution.title,
      currentLocale
    ),

    description: getLocalizedText(
      solution.description,
      currentLocale
    ),

    serviceType: getLocalizedText(
      solution.categoryLabel,
      currentLocale
    ),

    provider: {
      "@type": "Organization",
      name: "Wali Gran",
      url: siteUrl,
    },

    areaServed: {
      "@type": "Country",
      name: "Saudi Arabia",
    },

    audience: getLocalizedList(
      solution.audience,
      currentLocale
    ),

    url:
      `${siteUrl}/${currentLocale}/solutions/${solution.slug}`,

    inLanguage:
      currentLocale === "ar"
        ? "ar-SA"
        : "en-SA",
  };

  const pricingServiceKeys =
    getPricingServiceKeys(
      solution.slug
    );

  const pricingServices =
    servicePricing.filter((item) =>
      pricingServiceKeys.includes(
        item.key
      )
    );

  const pricingItems:
    readonly SolutionPricingItem[] =
      pricingServices.map((item) => ({
        key: item.key,


        title: pricingT(
          `services.${item.key}.title`
        ),

        description: pricingT(
          `services.${item.key}.description`
        ),

        price: formatSolutionPrice(
          item,
          currentLocale
        ),

        featured: item.featured,
      }));

 

  const hasPricing =
    pricingItems.length > 0;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            structuredData
          ).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <SolutionDetailPage
        locale={currentLocale}
        solution={solution}
        pricingItems={pricingItems}
        translations={{
          breadcrumbHome:
            t("breadcrumb.home"),

          breadcrumbSolutions:
            t("breadcrumb.solutions"),

          overview:
            t("sections.overview"),

          audience:
            t("sections.audience"),

          outcomes:
            t("sections.outcomes"),

          features:
            t("sections.features"),

          process:
            t("sections.process"),

          deliverables:
            t("sections.deliverables"),

          consultationTitle:
            t("consultation.title"),

          consultationDescription:
            t(
              "consultation.description"
            ),

          consultationAction:
            t("consultation.action"),

          backToSolutions:
            t(
              "actions.backToSolutions"
            ),

          disclaimer:
            t("disclaimer"),

          pricingTitle:
            hasPricing
              ? t("pricing.title")
              : undefined,

          pricingDescription:
            hasPricing
              ? t(
                  "pricing.description"
                )
              : undefined,

          pricingIncludedLabel:
            solution.slug ===
            "job-application-support"
              ? t(
                  "pricing.includedLabel"
                )
              : undefined,

          pricingAction:
            hasPricing
              ? t("pricing.action")
              : undefined,

          pricingNote:
            solution.slug === "job-application-support" ? pricingT(
                  "notes.applicationCvNote"
                )
              : solution.slug ===
                  "final-year-project-guidance"
                ? pricingT(
                    "notes.fypScopeNote"
                  )
                : undefined,
        }}
      />
    </>
  );
}

function getPricingServiceKeys(
  slug: string
): readonly string[] {
  const pricingMap: Record<
    string,
    readonly string[]
  > = {
    "career-consultation": [
      "careerConsultation",
    ],

    "career-roadmap": [
      "careerRoadmap",
    ],

    "cv-writing": [
      "cvWriting",
      "cvCustomization",
    ],

    "linkedin-profile-optimization": [
      "linkedinCreation",
      "linkedinReview",
    ],

    "job-internship-search": [
      "jobSearchStrategy",
    ],
    
    "job-application-support": [
      "applications5",
      "applications10",
      "applications20",
    ],

    "interview-preparation": [
      "mockInterview",
    ],

    "final-year-project-guidance": [
      "fypDirection",
      "fypEndToEnd",
    ],
    "course-selection-career-alignment": [
      "courseSelection",
    ],
    
    "cover-letter-writing": [
      "coverLetterWriting",
    ],
    
    "portfolio-github-review": [
      "portfolioReview",
    ],
  };

  return pricingMap[slug] ?? [];
}

function formatSolutionPrice(
  item: ServicePricingItem,
  locale: "en" | "ar"
): string {
  if (
    item.pricingType === "free"
  ) {
    return locale === "ar"
      ? "ر.س"
      : "Free";
  }

  const currency =
    locale === "ar"
      ? "ر.س"
      : "SAR";

  if (
    item.pricingType ===
      "range" &&
    item.price !== undefined &&
    item.maxPrice !== undefined
  ) {
    return `${item.price}–${item.maxPrice} ${currency}`;
  }

  if (
    item.pricingType ===
      "starting" &&
    item.price !== undefined
  ) {
    return locale === "ar"
      ? `Ù…Ù† ${item.price} ${currency}`
      : `From ${item.price} ${currency}`;
  }

  return `${item.price ?? 0} ${currency}`;
}
