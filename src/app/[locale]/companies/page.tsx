import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { CompaniesPage } from "@/components/companies/CompaniesPage";
import { normalizeLocale } from "@/lib/localization";
import { createPageMetadata } from "@/lib/seo";

interface CompaniesRouteProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: CompaniesRouteProps): Promise<Metadata> {
  const { locale } = await params;
  const currentLocale = normalizeLocale(locale);
  const t = await getTranslations({
    locale: currentLocale,
    namespace: "Companies.metadata",
  });

  return createPageMetadata({
    locale: currentLocale,
    title: t("title"),
    description: t("description"),
    path: "/companies",
  });
}

export default async function CompaniesRoute({
  params,
}: Readonly<CompaniesRouteProps>) {
  const { locale } = await params;
  const currentLocale = normalizeLocale(locale);

  setRequestLocale(currentLocale);

  return <CompaniesPage locale={currentLocale} />;
}
