import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { CitiesPage } from "@/components/cities/CitiesPage";
import { normalizeLocale } from "@/lib/localization";
import { createPageMetadata } from "@/lib/seo";

interface CitiesRouteProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: CitiesRouteProps): Promise<Metadata> {
  const { locale } = await params;
  const currentLocale = normalizeLocale(locale);
  const t = await getTranslations({
    locale: currentLocale,
    namespace: "Cities.metadata",
  });

  return createPageMetadata({
    locale: currentLocale,
    title: t("title"),
    description: t("description"),
    path: "/cities",
  });
}

export default async function CitiesRoute({
  params,
}: Readonly<CitiesRouteProps>) {
  const { locale } = await params;
  const currentLocale = normalizeLocale(locale);

  setRequestLocale(currentLocale);

  return <CitiesPage locale={currentLocale} />;
}
