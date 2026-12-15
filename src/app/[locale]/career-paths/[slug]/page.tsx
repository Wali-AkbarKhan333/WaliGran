import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getTranslations,
  setRequestLocale,
} from "next-intl/server";

import { CareerPathDetailPage } from "@/components/careers/CareerPathDetailPage";
import {
  careerPathRepository,
} from "@/data/repositories";
import {
  getLocalizedList,
  getLocalizedText,
  normalizeLocale,
} from "@/lib/localization";



interface CareerPathRouteProps {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  const careerPaths =
    await careerPathRepository.getAll();

  return careerPaths.flatMap((careerPath) => [
    {
      locale: "en",
      slug: careerPath.slug,
    },
    {
      locale: "ar",
      slug: careerPath.slug,
    },
  ]);
}

export async function generateMetadata({
  params,
}: CareerPathRouteProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const currentLocale =
    normalizeLocale(locale);

  const careerPath =
    await careerPathRepository.getBySlug(slug);

  if (!careerPath) {
    return {};
  }

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://www.waligran.com";

  const pageUrl =
    `${siteUrl}/${currentLocale}/career-paths/${careerPath.slug}`;

    const socialImageUrl =
  `${siteUrl}/brand/waligran-social.png`;

  return {
    title: getLocalizedText(
      careerPath.seo.title,
      currentLocale
    ),

    description: getLocalizedText(
      careerPath.seo.description,
      currentLocale
    ),

    keywords: careerPath.seo.keywords
    ? [
        ...getLocalizedList(
          careerPath.seo.keywords,
          currentLocale
        ),
      ]
    : undefined,

    alternates: {
      canonical: pageUrl,

      languages: {
        en:
          `${siteUrl}/en/career-paths/${careerPath.slug}`,
      
        ar:
          `${siteUrl}/ar/career-paths/${careerPath.slug}`,
      
        "x-default":
          `${siteUrl}/ar/career-paths/${careerPath.slug}`,
      },
    },

    openGraph: {
      type: "article",
    
      title: getLocalizedText(
        careerPath.seo.title,
        currentLocale
      ),
    
      description: getLocalizedText(
        careerPath.seo.description,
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
        careerPath.publishedAt,
    
      modifiedTime:
        careerPath.updatedAt,
    },
    twitter: {
      card: "summary_large_image",
    
      title: getLocalizedText(
        careerPath.seo.title,
        currentLocale
      ),
    
      description: getLocalizedText(
        careerPath.seo.description,
        currentLocale
      ),
    
      images: [socialImageUrl],
    },
  };
}

export default async function CareerPathRoute({
  params,
}: Readonly<CareerPathRouteProps>) {
  const { locale, slug } = await params;
  const currentLocale =
    normalizeLocale(locale);

  setRequestLocale(currentLocale);

  const careerPath =
    await careerPathRepository.getBySlug(slug);

  if (!careerPath) {
    notFound();
  }

  const relatedCareerPaths =
    await careerPathRepository.getRelated(
      careerPath.id,
      3
    );

  const t = await getTranslations(
    "CareerPathDetail"
  );

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://www.waligran.com";

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Occupation",
    name: getLocalizedText(
      careerPath.title,
      currentLocale
    ),
    description: getLocalizedText(
      careerPath.description,
      currentLocale
    ),
    occupationalCategory:
      getLocalizedText(
        careerPath.occupationGroup.name,
        currentLocale
      ),
    skills: careerPath.skills.map((skill) =>
      getLocalizedText(
        skill.name,
        currentLocale
      )
    ),
    qualifications:
      careerPath.qualifications.map(
        (qualification) =>
          getLocalizedText(
            qualification.name,
            currentLocale
          )
      ),
    url:
      `${siteUrl}/${currentLocale}/career-paths/${careerPath.slug}`,
    inLanguage:
      currentLocale === "ar"
        ? "ar-SA"
        : "en-SA",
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

      <CareerPathDetailPage
        locale={currentLocale}
        careerPath={careerPath}
        relatedCareerPaths={
          relatedCareerPaths
        }
        translations={{
          breadcrumbHome: t(
            "breadcrumb.home"
          ),
          breadcrumbCareers: t(
            "breadcrumb.careers"
          ),
          overview: t("sections.overview"),
          responsibilities: t(
            "sections.responsibilities"
          ),
          skills: t("sections.skills"),
          technicalSkills: t(
            "sections.technicalSkills"
          ),
          professionalSkills: t(
            "sections.professionalSkills"
          ),
          qualifications: t(
            "sections.qualifications"
          ),
          required: t("labels.required"),
          useful: t("labels.useful"),
          certifications: t(
            "sections.certifications"
          ),
          workEnvironment: t(
            "sections.workEnvironment"
          ),
          progression: t(
            "sections.progression"
          ),
          relatedCareers: t(
            "sections.relatedCareers"
          ),
          relatedCareerAction: t(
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
          disclaimer: t("disclaimer"),
        }}
      />
    </>
  );
}
