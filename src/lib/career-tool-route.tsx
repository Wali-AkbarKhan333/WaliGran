import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import type { ReactNode } from "react";

import type { LinkRow } from "@/components/page/LinkRows";
import { AtsScannerTool } from "@/components/tools/ats-scanner/AtsScannerTool";
import { CareerAdvisorTool } from "@/components/tools/career-advisor/CareerAdvisorTool";
import { CareerMatchTool } from "@/components/tools/career-match/CareerMatchTool";
import { CoverLetterTool } from "@/components/tools/cover-letter/CoverLetterTool";
import { CvAnalyzerTool } from "@/components/tools/cv-analyzer/CvAnalyzerTool";
import { InterviewCoachTool } from "@/components/tools/interview-coach/InterviewCoachTool";
import {
  SkillsGapTool,
  type SkillsByRole,
} from "@/components/tools/skills-gap/SkillsGapTool";
import { ToolPage, type ToolPageCopy } from "@/components/tools/ToolPage";
import type { RecipeShape } from "@/components/tools/ToolRecipe";
import {
  careerToolRepository,
  resourceRepository,
  solutionRepository,
} from "@/data/repositories";
import { normalizeLocale } from "@/lib/localization";
import { skillsGapRoles } from "@/lib/skills-gap";
import { messages } from "@/messages";
import type { CareerTool } from "@/types/career-tool";
import type { Locale } from "@/types/common";

interface CareerToolRouteParameters {
  locale: string;
  slug: string;
}

interface ToolView {
  copy: ToolPageCopy;
  recipe: RecipeShape;
  tool: ReactNode;
}

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.waligran.com";

export async function createCareerToolMetadata({
  locale,
  slug,
}: CareerToolRouteParameters): Promise<Metadata> {
  const currentLocale = normalizeLocale(locale);
  const tool = await careerToolRepository.getBySlug(slug);

  if (!tool) {
    return {};
  }

  return createToolMetadata({
    locale: currentLocale,
    path: `/tools/${tool.slug}`,
    title: tool.seo.title[currentLocale],
    description: tool.seo.description[currentLocale],
    keywords: tool.seo.keywords?.[currentLocale],
  });
}

/** Shared by the tools hub and every tool page. */
export function createToolMetadata({
  locale,
  path,
  title,
  description,
  keywords,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  keywords?: readonly string[];
}): Metadata {
  const pageUrl = `${siteUrl}/${locale}${path}`;
  const socialImageUrl = `${siteUrl}/brand/waligran-social.png`;

  return {
    title,
    description,
    keywords: keywords ? [...keywords] : undefined,
    alternates: {
      canonical: pageUrl,
      languages: {
        en: `${siteUrl}/en${path}`,
        ar: `${siteUrl}/ar${path}`,
        "x-default": `${siteUrl}/ar${path}`,
      },
    },
    openGraph: {
      type: "website",
      title,
      description,
      url: pageUrl,
      siteName: "Wali Gran",
      locale: locale === "ar" ? "ar_SA" : "en_SA",
      alternateLocale: [locale === "ar" ? "en_SA" : "ar_SA"],
      images: [
        {
          url: socialImageUrl,
          width: 1200,
          height: 630,
          alt: "Wali Gran - Your Career. Our Guidance.",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImageUrl],
    },
  };
}

export async function renderCareerToolPage({
  locale,
  slug,
}: CareerToolRouteParameters) {
  const currentLocale = normalizeLocale(locale);

  setRequestLocale(currentLocale);

  const tool = await careerToolRepository.getBySlug(slug);
  const view = createToolView(slug, currentLocale);

  if (!tool || !view) {
    notFound();
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.name[currentLocale],
    description: tool.seo.description[currentLocale],
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: `${siteUrl}/${currentLocale}/tools/${tool.slug}`,
    inLanguage: currentLocale === "ar" ? "ar-SA" : "en-SA",
    offers: { "@type": "Offer", price: "0", priceCurrency: "SAR" },
    publisher: { "@type": "Organization", name: "Wali Gran", url: siteUrl },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <ToolPage
        locale={currentLocale}
        tool={tool}
        copy={view.copy}
        shared={messages[currentLocale].CareerToolDetail}
        recipe={view.recipe}
        related={await getRelatedRows(tool, currentLocale)}
      >
        {view.tool}
      </ToolPage>
    </>
  );
}

/** Service first, then the next tools, then the guide to read. */
async function getRelatedRows(
  tool: CareerTool,
  locale: Locale
): Promise<LinkRow[]> {
  const [solutions, tools, resources] = await Promise.all([
    Promise.all(tool.solutionIds.map((id) => solutionRepository.getById(id))),
    careerToolRepository.getRelated(tool.id),
    Promise.all(tool.resourceIds.map((id) => resourceRepository.getById(id))),
  ]);

  return [
    ...solutions.flatMap((item) =>
      item
        ? {
            href: `/solutions/${item.slug}`,
            title: item.title[locale],
            description: item.summary[locale],
          }
        : []
    ),
    ...tools.map((item) => ({
      href: `/tools/${item.slug}`,
      title: item.name[locale],
      description: item.summary[locale],
    })),
    ...resources.flatMap((item) =>
      item
        ? {
            href: `/resources/${item.slug}`,
            title: item.title[locale],
            description: item.summary[locale],
          }
        : []
    ),
  ];
}

/** The working tool for a slug, with only the wording that tool needs. */
function createToolView(slug: string, locale: Locale): ToolView | null {
  const copy = messages[locale];
  const shared = copy.CareerToolDetail;

  switch (slug) {
    case "ats-scanner":
      return {
        copy: copy.AtsScanner,
        recipe: { kind: "weights", values: [45, 20, 20, 15] },
        tool: (
          <AtsScannerTool
            locale={locale}
            copy={copy.AtsScanner}
            shared={shared}
          />
        ),
      };

    case "cv-analyzer":
      return {
        copy: copy.CvAnalyzer,
        recipe: { kind: "weights", values: [25, 15, 15, 15, 15, 15] },
        tool: (
          <CvAnalyzerTool
            locale={locale}
            copy={copy.CvAnalyzer}
            shared={shared}
          />
        ),
      };

    case "cover-letter":
      return {
        copy: copy.CoverLetterBuilder,
        recipe: { kind: "letter" },
        tool: (
          <CoverLetterTool
            locale={locale}
            copy={copy.CoverLetterBuilder}
            shared={shared}
          />
        ),
      };

    case "interview-coach":
      return {
        copy: copy.InterviewCoach,
        recipe: { kind: "weights", values: [30, 25, 20, 15, 10] },
        tool: (
          <InterviewCoachTool
            locale={locale}
            copy={copy.InterviewCoach}
            shared={shared}
          />
        ),
      };

    case "career-match":
      return {
        copy: copy.CareerMatchAssessment,
        recipe: { kind: "points", values: [5, 4, 3, 2] },
        tool: (
          <CareerMatchTool
            locale={locale}
            copy={copy.CareerMatchAssessment}
            shared={shared}
          />
        ),
      };

    case "career-advisor":
      return {
        copy: copy.CareerAdvisorQuestionnaire,
        recipe: { kind: "points", values: [4, 3, 3, 2] },
        tool: (
          <CareerAdvisorTool
            locale={locale}
            copy={copy.CareerAdvisorQuestionnaire}
            shared={shared}
          />
        ),
      };

    case "skills-gap":
      return {
        copy: copy.SkillsGapAssessment,
        recipe: { kind: "ladder" },
        tool: (
          <SkillsGapTool
            locale={locale}
            copy={copy.SkillsGapAssessment}
            shared={shared}
            skillsByRole={
              Object.fromEntries(
                skillsGapRoles.map((role) => [
                  role.id,
                  role.requiredSkills.map((item) => item.skill),
                ])
              ) as SkillsByRole
            }
          />
        ),
      };

    default:
      return null;
  }
}
