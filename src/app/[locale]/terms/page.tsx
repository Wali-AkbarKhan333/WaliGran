import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { termsSections } from "@/app/[locale]/terms/content";
import { InformationalPage } from "@/components/content/InformationalPage";
import { normalizeLocale } from "@/lib/localization";
import { createPageMetadata } from "@/lib/seo";

interface TermsPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: TermsPageProps): Promise<Metadata> {
  const locale = normalizeLocale((await params).locale);
  const t = await getTranslations({
    locale,
    namespace: "TermsPage.metadata",
  });

  return createPageMetadata({
    locale,
    title: t("title"),
    description: t("description"),
    path: "/terms",
  });
}

export default async function TermsPage({
  params,
}: Readonly<TermsPageProps>) {
  const locale = normalizeLocale((await params).locale);

  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "TermsPage" });

  return (
    <InformationalPage
      locale={locale}
      path="/terms"
      title={t("title")}
      description={t("description")}
      updatedAt="2026-12-15"
      sections={termsSections}
    />
  );
}
