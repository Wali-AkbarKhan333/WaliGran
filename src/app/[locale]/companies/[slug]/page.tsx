import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { CompanyDetailPage } from "@/components/companies/CompanyDetailPage";
import { companyRoutes } from "@/content/companies/routes";
import { companyRepository } from "@/data/repositories";
import { getLocalizedList, normalizeLocale } from "@/lib/localization";
import { createPageMetadata } from "@/lib/seo";

interface CompanyRouteProps {
  params: Promise<{ locale: string; slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  const companies = await companyRepository.getAll();

  return companies.flatMap(({ slug }) => [
    { locale: "en", slug },
    { locale: "ar", slug },
  ]);
}

export async function generateMetadata({
  params,
}: CompanyRouteProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const currentLocale = normalizeLocale(locale);
  const company = await companyRepository.getBySlug(slug);

  if (!company) {
    return {};
  }

  const metadata = createPageMetadata({
    locale: currentLocale,
    title: company.seo.title[currentLocale],
    description: company.seo.description[currentLocale],
    path: `/companies/${company.slug}`,
    type: "article",
  });

  return {
    ...metadata,
    keywords: company.seo.keywords
      ? [...getLocalizedList(company.seo.keywords, currentLocale)]
      : undefined,
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      publishedTime: company.publishedAt,
      modifiedTime: company.updatedAt,
    },
  };
}

export default async function CompanyRoute({ params }: Readonly<CompanyRouteProps>) {
  const { locale, slug } = await params;
  const currentLocale = normalizeLocale(locale);

  setRequestLocale(currentLocale);

  const company = await companyRepository.getBySlug(slug);
  const route = companyRoutes[slug];

  if (!company || !route) {
    notFound();
  }

  const t = await getTranslations("CompanyDetail");
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.waligran.com"
  ).replace(/\/+$/, "");
  const waliGran = { "@type": "Organization", name: "Wali Gran", url: siteUrl };

  // The page is our article about the employer. It must never describe Wali
  // Gran as the employer, or the employer as the publisher.
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: route.title[currentLocale],
    description: company.seo.description[currentLocale],
    about: {
      "@type": "Organization",
      name: company.name[currentLocale],
      url: company.website,
    },
    datePublished: company.publishedAt,
    dateModified: company.updatedAt,
    inLanguage: currentLocale === "ar" ? "ar-SA" : "en-SA",
    mainEntityOfPage: `${siteUrl}/${currentLocale}/companies/${company.slug}`,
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

      <CompanyDetailPage
        locale={currentLocale}
        company={company}
        route={route}
        translations={{
          companies: t("companies"),
          primaryAction: t("primaryAction"),
          portalLabel: t("portalLabel"),
          independenceTitle: t("independenceTitle"),
        }}
      />
    </>
  );
}
