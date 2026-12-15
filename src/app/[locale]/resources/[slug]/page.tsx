import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getTranslations,
  setRequestLocale,
} from "next-intl/server";

import { ResourceDetailPage } from "@/components/resources/ResourceDetailPage";
import {
  resourceRepository,
} from "@/data/repositories";
import {
  getLocalizedList,
  getLocalizedText,
  normalizeLocale,
} from "@/lib/localization";

interface ResourceRouteProps {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  const resources =
    await resourceRepository.getAll();

  return resources.flatMap((resource) => [
    {
      locale: "en",
      slug: resource.slug,
    },
    {
      locale: "ar",
      slug: resource.slug,
    },
  ]);
}

export async function generateMetadata({
  params,
}: ResourceRouteProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const currentLocale =
    normalizeLocale(locale);

  const resource =
    await resourceRepository.getBySlug(slug);

  if (!resource) {
    return {};
  }

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://www.waligran.com";

  const pageUrl =
    `${siteUrl}/${currentLocale}/resources/${resource.slug}`;

    const socialImageUrl =
  `${siteUrl}/brand/waligran-social.png`;

  return {
    title: getLocalizedText(
      resource.seo.title,
      currentLocale
    ),

    description: getLocalizedText(
      resource.seo.description,
      currentLocale
    ),

    keywords: resource.seo.keywords
    ? [
        ...getLocalizedList(
          resource.seo.keywords,
          currentLocale
        ),
      ]
    : undefined,

    alternates: {
      canonical: pageUrl,

      languages: {
        en:
          `${siteUrl}/en/resources/${resource.slug}`,
      
        ar:
          `${siteUrl}/ar/resources/${resource.slug}`,
      
        "x-default":
          `${siteUrl}/ar/resources/${resource.slug}`,
      },
    },

    openGraph: {
      type: "article",
    
      title: getLocalizedText(
        resource.seo.title,
        currentLocale
      ),
    
      description: getLocalizedText(
        resource.seo.description,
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
        resource.publishedAt,
    
      modifiedTime:
        resource.updatedAt,
    
      authors: [
        getLocalizedText(
          resource.author.name,
          currentLocale
        ),
      ],
    },
    twitter: {
      card: "summary_large_image",
    
      title: getLocalizedText(
        resource.seo.title,
        currentLocale
      ),
    
      description: getLocalizedText(
        resource.seo.description,
        currentLocale
      ),
    
      images: [socialImageUrl],
    },
  };
}

export default async function ResourceRoute({
  params,
}: Readonly<ResourceRouteProps>) {
  const { locale, slug } = await params;
  const currentLocale =
    normalizeLocale(locale);

  setRequestLocale(currentLocale);

  const resource =
    await resourceRepository.getBySlug(slug);

  if (!resource) {
    notFound();
  }

  const relatedResources =
    await resourceRepository.getRelated(
      resource.id,
      2
    );

  const t = await getTranslations(
    "ResourceDetail"
  );

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://www.waligran.com";

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: getLocalizedText(
      resource.title,
      currentLocale
    ),
    description: getLocalizedText(
      resource.summary,
      currentLocale
    ),
    articleSection: getLocalizedText(
      resource.categoryLabel,
      currentLocale
    ),
    keywords: getLocalizedList(
      resource.tags,
      currentLocale
    ),
    datePublished: resource.publishedAt,
    dateModified: resource.updatedAt,
    inLanguage:
      currentLocale === "ar"
        ? "ar-SA"
        : "en-SA",
    mainEntityOfPage:
      `${siteUrl}/${currentLocale}/resources/${resource.slug}`,
    author: {
      "@type": "Organization",
      name: getLocalizedText(
        resource.author.name,
        currentLocale
      ),
    },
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

      <ResourceDetailPage
        locale={currentLocale}
        resource={resource}
        relatedResources={relatedResources}
        translations={{
          breadcrumbHome: t("breadcrumb.home"),
          breadcrumbResources: t(
            "breadcrumb.resources"
          ),
          readingTime: t("meta.readingTime"),
          published: t("meta.published"),
          updated: t("meta.updated"),
          author: t("meta.author"),
          keyTakeaways: t(
            "sections.keyTakeaways"
          ),
          relatedResources: t(
            "sections.relatedResources"
          ),
          relatedAction: t(
            "actions.readRelated"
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
          backToResources: t(
            "actions.backToResources"
          ),
          disclaimer: t("disclaimer"),
        }}
      />
    </>
  );
}
