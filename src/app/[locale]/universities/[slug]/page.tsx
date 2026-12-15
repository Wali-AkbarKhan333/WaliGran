import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { UniversityDetailPage } from "@/components/universities/UniversityDetailPage";
import { getUniversityProfile } from "@/content/universities/universities";
import {
  cityRepository,
  universityRepository,
} from "@/data/repositories";
import { normalizeLocale } from "@/lib/localization";

interface UniversityRouteProps {
  params: Promise<{ locale: string; slug: string }>;
}

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.waligran.com";

export const dynamicParams = false;

export async function generateStaticParams() {
  const universities = await universityRepository.getAll();

  return universities.flatMap(({ slug }) => [
    { locale: "en", slug },
    { locale: "ar", slug },
  ]);
}

export async function generateMetadata({
  params,
}: UniversityRouteProps): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale = normalizeLocale(rawLocale);
  const university = await universityRepository.getBySlug(slug);

  if (!university) {
    return {};
  }

  const title = university.seo.title[locale];
  const description = university.seo.description[locale];
  const url = `${siteUrl}/${locale}/universities/${slug}`;
  const image = `${siteUrl}/brand/waligran-social.png`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: `${siteUrl}/en/universities/${slug}`,
        ar: `${siteUrl}/ar/universities/${slug}`,
        "x-default": `${siteUrl}/ar/universities/${slug}`,
      },
    },
    openGraph: {
      type: "article",
      title,
      description,
      url,
      siteName: "Wali Gran",
      locale: locale === "ar" ? "ar_SA" : "en_SA",
      alternateLocale: [locale === "ar" ? "en_SA" : "ar_SA"],
      images: [
        {
          url: image,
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
      images: [image],
    },
  };
}

export default async function UniversityRoute({
  params,
}: Readonly<UniversityRouteProps>) {
  const { locale: rawLocale, slug } = await params;
  const locale = normalizeLocale(rawLocale);

  setRequestLocale(locale);

  const university = await universityRepository.getBySlug(slug);

  if (!university) {
    notFound();
  }

  const [relatedUniversities, city] = await Promise.all([
    universityRepository.getRelated(university.id, 2),
    cityRepository.getById(university.cityId),
  ]);

  const profile = getUniversityProfile(university.id);

  // This page is Wali Gran's guide about a university, not the university's
  // own page, so the institution only appears as the subject.
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: profile.headline[locale],
    description: university.description[locale],
    inLanguage: locale,
    mainEntityOfPage: `${siteUrl}/${locale}/universities/${slug}`,
    image: `${siteUrl}/brand/waligran-social.png`,
    datePublished: university.publishedAt,
    dateModified: university.updatedAt,
    author: {
      "@type": "Organization",
      name: "Wali Gran",
      url: siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: "Wali Gran",
      url: siteUrl,
    },
    about: {
      "@type": "CollegeOrUniversity",
      name: university.name[locale],
      url: university.website,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <UniversityDetailPage
        locale={locale}
        university={university}
        profile={profile}
        relatedUniversities={relatedUniversities}
        cityName={(profile.campus ?? city?.shortTitle)?.[locale]}
      />
    </>
  );
}
