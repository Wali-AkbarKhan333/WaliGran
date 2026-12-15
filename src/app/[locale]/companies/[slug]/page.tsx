import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getTranslations,
  setRequestLocale,
} from "next-intl/server";

import { CompanyDetailPage } from "@/components/companies/CompanyDetailPage";
import {
  cityRepository,
  companyRepository,
} from "@/data/repositories";
import {
  getLocalizedList,
  getLocalizedText,
  normalizeLocale,
} from "@/lib/localization";

interface CompanyRouteProps {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  const companies =
    await companyRepository.getAll();

  return companies.flatMap((company) => [
    {
      locale: "en",
      slug: company.slug,
    },
    {
      locale: "ar",
      slug: company.slug,
    },
  ]);
}

export async function generateMetadata({
  params,
}: CompanyRouteProps): Promise<Metadata> {
  const { locale, slug } = await params;

  const currentLocale =
    normalizeLocale(locale);

  const company =
    await companyRepository.getBySlug(slug);

  if (!company) {
    return {};
  }

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://www.waligran.com";

  const pageUrl =
    `${siteUrl}/${currentLocale}/companies/${company.slug}`;

    const socialImageUrl =
  `${siteUrl}/brand/waligran-social.png`;

  return {
    title: getLocalizedText(
      company.seo.title,
      currentLocale
    ),

    description: getLocalizedText(
      company.seo.description,
      currentLocale
    ),

    keywords: company.seo.keywords
  ? [
      ...getLocalizedList(
        company.seo.keywords,
        currentLocale
      ),
    ]
  : undefined,

    alternates: {
      canonical: pageUrl,

      languages: {
        en:
          `${siteUrl}/en/companies/${company.slug}`,
      
        ar:
          `${siteUrl}/ar/companies/${company.slug}`,
      
        "x-default":
          `${siteUrl}/ar/companies/${company.slug}`,
      },
    },

    openGraph: {
      type: "website",
    
      title: getLocalizedText(
        company.seo.title,
        currentLocale
      ),
    
      description: getLocalizedText(
        company.seo.description,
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
        company.seo.title,
        currentLocale
      ),
    
      description: getLocalizedText(
        company.seo.description,
        currentLocale
      ),
    
      images: [socialImageUrl],
    },
  };
}

export default async function CompanyRoute({
  params,
}: Readonly<CompanyRouteProps>) {
  const { locale, slug } = await params;

  const currentLocale =
    normalizeLocale(locale);

  setRequestLocale(currentLocale);

  const company =
    await companyRepository.getBySlug(slug);

  if (!company) {
    notFound();
  }

  const [
    relatedCompanies,
    headquartersCity,
  ] = await Promise.all([
    companyRepository.getRelated(
      company.id,
      2
    ),

    cityRepository.getById(
      company.headquartersCityId
    ),
  ]);

  const t = await getTranslations(
    "CompanyDetail"
  );

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://www.waligran.com";

  const pageUrl =
    `${siteUrl}/${currentLocale}/companies/${company.slug}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",

    name: getLocalizedText(
      company.name,
      currentLocale
    ),

    alternateName: getLocalizedText(
      company.shortName,
      currentLocale
    ),

    description: getLocalizedText(
      company.description,
      currentLocale
    ),

    url: company.website ?? pageUrl,

    foundingDate: company.foundedYear
      ? String(company.foundedYear)
      : undefined,

    address: headquartersCity
      ? {
          "@type": "PostalAddress",

          addressLocality:
            getLocalizedText(
              headquartersCity.shortTitle,
              currentLocale
            ),

          addressRegion:
            getLocalizedText(
              headquartersCity.regionLabel,
              currentLocale
            ),

          addressCountry: "SA",
        }
      : undefined,

    sameAs: company.website
      ? [company.website]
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

      <CompanyDetailPage
        locale={currentLocale}
        company={company}
        relatedCompanies={relatedCompanies}
        headquartersName={
          headquartersCity
            ? getLocalizedText(
                headquartersCity.shortTitle,
                currentLocale
              )
            : undefined
        }
        translations={{
          breadcrumbHome: t(
            "breadcrumb.home"
          ),

          breadcrumbCompanies: t(
            "breadcrumb.companies"
          ),

          overview: t(
            "sections.overview"
          ),

          careerAreas: t(
            "sections.careerAreas"
          ),

          hiringConsiderations: t(
            "sections.hiringConsiderations"
          ),

          commonSkills: t(
            "sections.commonSkills"
          ),

          candidateProfiles: t(
            "sections.candidateProfiles"
          ),

          workEnvironments: t(
            "sections.workEnvironments"
          ),

          relatedCompanies: t(
            "sections.relatedCompanies"
          ),

          founded: t(
            "meta.founded"
          ),

          companyWebsite: t(
            "actions.companyWebsite"
          ),

          relatedCompanyAction: t(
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

          backToCompanies: t(
            "actions.backToCompanies"
          ),

          disclaimer: t("disclaimer"),
        }}
      />
    </>
  );
}
