import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getTranslations,
  setRequestLocale,
} from "next-intl/server";

import { IndustryDetailPage } from "@/components/industries/IndustryDetailPage";
import {
  industryRepository,
} from "@/data/repositories";
import {
  getLocalizedList,
  getLocalizedText,
  normalizeLocale,
} from "@/lib/localization";

interface IndustryRouteProps {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  const industries =
    await industryRepository.getAll();

  return industries.flatMap((industry) => [
    {
      locale: "en",
      slug: industry.slug,
    },
    {
      locale: "ar",
      slug: industry.slug,
    },
  ]);
}

export async function generateMetadata({
  params,
}: IndustryRouteProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const currentLocale =
    normalizeLocale(locale);

  const industry =
    await industryRepository.getBySlug(slug);

  if (!industry) {
    return {};
  }

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://www.waligran.com";

  const pageUrl =
    `${siteUrl}/${currentLocale}/industries/${industry.slug}`;

    const socialImageUrl =
    `${siteUrl}/brand/waligran-social.png`;

  return {
    title: getLocalizedText(
      industry.seo.title,
      currentLocale
    ),

    description: getLocalizedText(
      industry.seo.description,
      currentLocale
    ),

    keywords: industry.seo.keywords
  ? [
      ...getLocalizedList(
        industry.seo.keywords,
        currentLocale
      ),
    ]
  : undefined,

    alternates: {
      canonical: pageUrl,

      languages: {
  en:
    `${siteUrl}/en/industries/${industry.slug}`,

  ar:
    `${siteUrl}/ar/industries/${industry.slug}`,

  "x-default":
    `${siteUrl}/ar/industries/${industry.slug}`,
},
    },

    openGraph: {
      type: "article",
    
      title: getLocalizedText(
        industry.seo.title,
        currentLocale
      ),
    
      description: getLocalizedText(
        industry.seo.description,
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
        industry.publishedAt,
    
      modifiedTime:
        industry.updatedAt,
    },

    twitter: {
      card: "summary_large_image",
    
      title: getLocalizedText(
        industry.seo.title,
        currentLocale
      ),
    
      description: getLocalizedText(
        industry.seo.description,
        currentLocale
      ),
    
      images: [socialImageUrl],
    },
  };
}

export default async function IndustryRoute({
  params,
}: Readonly<IndustryRouteProps>) {
  const { locale, slug } = await params;
  const currentLocale =
    normalizeLocale(locale);

  setRequestLocale(currentLocale);

  const industry =
    await industryRepository.getBySlug(slug);

  if (!industry) {
    notFound();
  }

  const t = await getTranslations(
    "IndustryDetail"
  );

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://www.waligran.com";

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: getLocalizedText(
      industry.title,
      currentLocale
    ),
    description: getLocalizedText(
      industry.description,
      currentLocale
    ),
    articleSection: getLocalizedText(
      industry.categoryLabel,
      currentLocale
    ),
    keywords: getLocalizedList(
      industry.commonSkills,
      currentLocale
    ),
    datePublished: industry.publishedAt,
    dateModified: industry.updatedAt,
    inLanguage:
      currentLocale === "ar"
        ? "ar-SA"
        : "en-SA",
    mainEntityOfPage:
      `${siteUrl}/${currentLocale}/industries/${industry.slug}`,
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

      <IndustryDetailPage
        locale={currentLocale}
        industry={industry}
        translations={{
          breadcrumbHome: t("breadcrumb.home"),
          breadcrumbIndustries: t(
            "breadcrumb.industries"
          ),
          overview: t("sections.overview"),
          careerAreas: t(
            "sections.careerAreas"
          ),
          trends: t("sections.trends"),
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
          backToIndustries: t(
            "actions.backToIndustries"
          ),
          disclaimer: t("disclaimer"),
        }}
      />
    </>
  );
}
