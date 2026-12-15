import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { accessibilitySections } from "@/app/[locale]/accessibility/content";
import { InformationalPage } from "@/components/content/InformationalPage";
import { normalizeLocale } from "@/lib/localization";
import { createPageMetadata } from "@/lib/seo";

interface AccessibilityPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: AccessibilityPageProps): Promise<Metadata> {
  const locale = normalizeLocale((await params).locale);
  const t = await getTranslations({
    locale,
    namespace: "AccessibilityPage.metadata",
  });

  return createPageMetadata({
    locale,
    title: t("title"),
    description: t("description"),
    path: "/accessibility",
  });
}

export default async function AccessibilityPage({
  params,
}: Readonly<AccessibilityPageProps>) {
  const locale = normalizeLocale((await params).locale);

  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "AccessibilityPage" });

  return (
    <InformationalPage
      locale={locale}
      path="/accessibility"
      title={t("title")}
      description={t("description")}
      updatedAt="2026-12-15"
      sections={accessibilitySections}
    />
  );
}
