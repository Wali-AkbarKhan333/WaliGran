import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { UniversitiesPage } from "@/components/universities/UniversitiesPage";
import { universityRepository } from "@/data/repositories";
import { normalizeLocale } from "@/lib/localization";

interface UniversitiesRouteProps {
  params: Promise<{ locale: string }>;
}

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.waligran.com";

export async function generateMetadata({
  params,
}: UniversitiesRouteProps): Promise<Metadata> {
  const locale = normalizeLocale((await params).locale);

  const t = await getTranslations({
    locale,
    namespace: "Universities.metadata",
  });

  const title = t("title");
  const description = t("description");
  const url = `${siteUrl}/${locale}/universities`;
  const image = `${siteUrl}/brand/waligran-social.png`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: `${siteUrl}/en/universities`,
        ar: `${siteUrl}/ar/universities`,
        "x-default": `${siteUrl}/ar/universities`,
      },
    },
    openGraph: {
      type: "website",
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

export default async function UniversitiesRoute({
  params,
}: Readonly<UniversitiesRouteProps>) {
  const locale = normalizeLocale((await params).locale);

  setRequestLocale(locale);

  const [t, universities] = await Promise.all([
    getTranslations("Universities"),
    universityRepository.getAll(),
  ]);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: t("hero.title"),
    description: t("metadata.description"),
    url: `${siteUrl}/${locale}/universities`,
    inLanguage: locale,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: universities.map((university, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: university.name[locale],
        url: `${siteUrl}/${locale}/universities/${university.slug}`,
      })),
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
      <UniversitiesPage locale={locale} universities={universities} />
    </>
  );
}
