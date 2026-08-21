import type { Metadata } from "next";
import {
  getTranslations,
  setRequestLocale,
} from "next-intl/server";

import { InformationalPage } from "@/components/content/InformationalPage";
import { createPageMetadata } from "@/lib/seo";

interface PrivacyPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export async function generateMetadata({
  params,
}: PrivacyPageProps): Promise<Metadata> {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: "PrivacyPage.metadata",
  });

  const currentLocale =
  locale === "ar" ? "ar" : "en";

return createPageMetadata({
  locale: currentLocale,
  title: t("title"),
  description: t("description"),
  path: "/privacy",
});
}

export default async function PrivacyPage({
  params,
}: Readonly<PrivacyPageProps>) {
  const { locale } = await params;

  setRequestLocale(locale);

  const t = await getTranslations({
    locale,
    namespace: "PrivacyPage",
  });

  return (
    <InformationalPage
      eyebrow={t("eyebrow")}
      title={t("title")}
      description={t("description")}
      sections={[
        {
          id: "collection",
          title: t("sections.collection.title"),
          content: (
            <p>
              {t("sections.collection.content")}
            </p>
          ),
        },
        {
          id: "usage",
          title: t("sections.usage.title"),
          content: (
            <p>
              {t("sections.usage.content")}
            </p>
          ),
        },
        {
          id: "documents",
          title: t("sections.documents.title"),
          content: (
            <p>
              {t("sections.documents.content")}
            </p>
          ),
        },
        {
          id: "retention",
          title: t("sections.retention.title"),
          content: (
            <p>
              {t("sections.retention.content")}
            </p>
          ),
        },
        {
          id: "security",
          title: t("sections.security.title"),
          content: (
            <p>
              {t("sections.security.content")}
            </p>
          ),
        },
        {
          id: "rights",
          title: t("sections.rights.title"),
          content: (
            <p>
              {t("sections.rights.content")}
            </p>
          ),
        },
        {
          id: "contact",
          title: t("sections.contact.title"),
          content: (
            <p>
              {t("sections.contact.content")}
            </p>
          ),
        },
      ]}
    />
  );
}