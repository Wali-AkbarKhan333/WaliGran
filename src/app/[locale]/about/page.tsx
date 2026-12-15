import type { Metadata } from "next";
import Image from "next/image";
import {
  getTranslations,
  setRequestLocale,
} from "next-intl/server";

import {
  InformationalPage,
} from "@/components/content/InformationalPage";

import {
  normalizeLocale,
} from "@/lib/localization";

import {
  createPageMetadata,
} from "@/lib/seo";

interface AboutPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export async function generateMetadata({
  params,
}: AboutPageProps): Promise<Metadata> {
  const { locale } = await params;

  const currentLocale =
    normalizeLocale(locale);

  const t = await getTranslations({
    locale: currentLocale,
    namespace: "AboutPage.metadata",
  });

  return createPageMetadata({
    locale: currentLocale,
    title: t("title"),
    description: t("description"),
    path: "/about",
  });
}

export default async function AboutPage({
  params,
}: Readonly<AboutPageProps>) {
  const { locale } = await params;

  const currentLocale =
    normalizeLocale(locale);

  setRequestLocale(currentLocale);

  const t = await getTranslations({
    locale: currentLocale,
    namespace: "AboutPage",
  });

  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://www.waligran.com"
  ).replace(/\/+$/, "");

  const pageUrl =
    `${siteUrl}/${currentLocale}/about`;

  const organizationId =
    `${siteUrl}/#organization`;

  const personId =
    `${siteUrl}/about/#tutor-wali`;

  const structuredData = [
    {
      "@context":
        "https://schema.org",

      "@type":
        "AboutPage",

      "@id":
        `${pageUrl}/#aboutpage`,

      url:
        pageUrl,

      name:
        t("metadata.title"),

      description:
        t("metadata.description"),

      inLanguage:
        currentLocale === "ar"
          ? "ar-SA"
          : "en-SA",

      about: [
        {
          "@id":
            organizationId,
        },
        {
          "@id":
            personId,
        },
      ],
    },

    {
      "@context":
        "https://schema.org",

      "@type":
        "Organization",

      "@id":
        organizationId,

      name:
        "Wali Gran",

      alternateName: [
        "WaliGran",
        "واليجران",
        "والي جران",
      ],

      url:
        siteUrl,

      logo: {
        "@type":
          "ImageObject",

        url:
          `${siteUrl}/brand/waligran-logo.png`,
      },

      areaServed: {
        "@type":
          "Country",

        name:
          "Saudi Arabia",
      },

      founder: {
        "@id":
          personId,
      },
    },

    {
      "@context":
        "https://schema.org",

      "@type":
        "Person",

      "@id":
        personId,

      name:
        "Tutor Wali",

      alternateName:
        "Tutor Wali",

      description:
        currentLocale === "ar"
          ? "مهندس برمجيات ومدرّس ومؤسس واليجران، لديه خبرة في دعم الطلاب والخريجين والمهنيين في التعلم التقني والمشاريع والتطوير المهني."
          : "Software engineer, tutor, and founder of Wali Gran with experience supporting students, graduates, and professionals across technical learning, projects, and career development.",

      jobTitle: [
        "Software Engineer",
        "Tutor",
      ],

      knowsAbout: [
        "Software Engineering",
        "Computer Science",
        "Technical Education",
        "Career Guidance",
        "Career Development",
        "Graduation Projects",
        "Senior Projects",
        "CV Writing",
        "Interview Preparation",
        "Professional Development",
      ],

      worksFor: {
        "@id":
          organizationId,
      },
    },
  ];

  const sections = [
    {
      id: "tutor-wali",
      title: t(
        "sections.founder.title"
      ),
      content: (
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center">
          <div className="shrink-0">
            <div className="relative h-40 w-40 overflow-hidden rounded-full border-4 border-white shadow-lg ring-1 ring-black/10 sm:h-48 sm:w-48">
              <Image
                src="/brand/tutor-wali-2.png"
                alt={t(
                  "sections.founder.imageAlt"
                )}
                fill
                sizes="192px"
                className="object-cover object-center"
                priority
              />
            </div>
          </div>
    
          <div className="text-center sm:text-start">
            <p className="text-lg font-semibold text-slate-900">
              Tutor Wali
            </p>
    
            <p className="mt-1 text-sm font-medium text-slate-600">
              {t(
                "sections.founder.role"
              )}
            </p>
    
            <p className="mt-4 leading-7 text-slate-600">
              {t(
                "sections.founder.content"
              )}
            </p>
          </div>
        </div>
      ),
    },

    {
      id: "brand-meaning",
      title: t(
        "sections.brandMeaning.title"
      ),
      content: (
        <p>
          {t(
            "sections.brandMeaning.content"
          )}
        </p>
      ),
    },

    {
      id: "story",
      title: t(
        "sections.story.title"
      ),
      content: (
        <p>
          {t(
            "sections.story.content"
          )}
        </p>
      ),
    },

    {
      id: "experience",
      title: t(
        "sections.experience.title"
      ),
      content: (
        <p>
          {t(
            "sections.experience.content"
          )}
        </p>
      ),
    },

    {
      id: "academic-to-career",
      title: t(
        "sections.academicToCareer.title"
      ),
      content: (
        <p>
          {t(
            "sections.academicToCareer.content"
          )}
        </p>
      ),
    },

    {
      id: "what-we-help-with",
      title: t(
        "sections.whatWeHelpWith.title"
      ),
      content: (
        <p>
          {t(
            "sections.whatWeHelpWith.content"
          )}
        </p>
      ),
    },

    {
      id: "audience",
      title: t(
        "sections.audience.title"
      ),
      content: (
        <p>
          {t(
            "sections.audience.content"
          )}
        </p>
      ),
    },

    {
      id: "saudi-experience",
      title: t(
        "sections.saudiExperience.title"
      ),
      content: (
        <p>
          {t(
            "sections.saudiExperience.content"
          )}
        </p>
      ),
    },

    {
      id: "approach",
      title: t(
        "sections.approach.title"
      ),
      content: (
        <p>
          {t(
            "sections.approach.content"
          )}
        </p>
      ),
    },

    {
      id: "mission",
      title: t(
        "sections.mission.title"
      ),
      content: (
        <p>
          {t(
            "sections.mission.content"
          )}
        </p>
      ),
    },

    {
      id: "responsibility",
      title: t(
        "sections.responsibility.title"
      ),
      content: (
        <p>
          {t(
            "sections.responsibility.content"
          )}
        </p>
      ),
    },
  ];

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

      <InformationalPage
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t(
          "description"
        )}
        sections={sections}
      />
    </>
  );
}
