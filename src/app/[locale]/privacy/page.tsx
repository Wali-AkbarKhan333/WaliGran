import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { privacySections } from "@/app/[locale]/privacy/content";
import { InformationalPage } from "@/components/content/InformationalPage";
import { normalizeLocale } from "@/lib/localization";
import { createPageMetadata } from "@/lib/seo";

interface PrivacyPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: PrivacyPageProps): Promise<Metadata> {
  const locale = normalizeLocale((await params).locale);
  const t = await getTranslations({
    locale,
    namespace: "PrivacyPage.metadata",
  });

  return createPageMetadata({
    locale,
    title: t("title"),
    description: t("description"),
    path: "/privacy",
  });
}

export default async function PrivacyPage({
  params,
}: Readonly<PrivacyPageProps>) {
  const locale = normalizeLocale((await params).locale);

  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "PrivacyPage" });

  return (
    <InformationalPage
      locale={locale}
      path="/privacy"
      title={t("title")}
      description={t("description")}
      updatedAt="2026-12-15"
      sections={privacySections}
    />
  );
}
