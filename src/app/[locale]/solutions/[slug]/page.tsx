
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getTranslations,
  setRequestLocale,
} from "next-intl/server";

import { SolutionDetailPage } from "@/components/solutions/SolutionDetailPage";
import { getPricingItems } from "@/components/solutions/pricing";
import { solutionBriefs } from "@/content/solutions/solutions";
import { solutionRepository } from "@/data/repositories";
import {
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
  const currentLocale = normalizeLocale(locale);

  setRequestLocale(currentLocale);

  const solution = await solutionRepository.getBySlug(slug);
  const brief = solutionBriefs[slug];

  if (!solution || !brief) {
    notFound();
  }

  const pricingT = await getTranslations("PricingPage");
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.waligran.com";
  const pageUrl = `${siteUrl}/${currentLocale}/solutions/${solution.slug}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: solution.title[currentLocale],
    description: solution.summary[currentLocale],
    serviceType: solution.shortTitle[currentLocale],
    provider: {
      "@type": "Organization",
      name: "Wali Gran",
      url: siteUrl,
    },
    areaServed: {
      "@type": "Country",
      name: "Saudi Arabia",
    },
    url: pageUrl,
    offers: getPricingItems(brief.pricingKeys).map((item) => ({
      "@type": "Offer",
      name: pricingT(`services.${item.key}.title`),
      url: pageUrl,
      priceCurrency: "SAR",
      ...(item.maxPrice === undefined
        ? { price: item.price }
        : {
            priceSpecification: {
              "@type": "PriceSpecification",
              priceCurrency: "SAR",
              minPrice: item.price,
              maxPrice: item.maxPrice,
            },
          }),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <SolutionDetailPage
        locale={currentLocale}
        solution={solution}
        brief={brief}
      />
    </>
  );
}
