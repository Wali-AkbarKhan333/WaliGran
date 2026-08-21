import type { Metadata } from "next";
import {
  getTranslations,
  setRequestLocale,
} from "next-intl/server";

import { InformationalPage } from "@/components/content/InformationalPage";
import { createPageMetadata } from "@/lib/seo";

interface TermsPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export async function generateMetadata({
  params,
}: TermsPageProps): Promise<Metadata> {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: "TermsPage.metadata",
  });

  const currentLocale =
  locale === "ar" ? "ar" : "en";

return createPageMetadata({
  locale: currentLocale,
  title: t("title"),
  description: t("description"),
  path: "/terms",
});
}

export default async function TermsPage({
  params,
}: Readonly<TermsPageProps>) {
  const { locale } = await params;

  setRequestLocale(locale);

  const t = await getTranslations({
    locale,
    namespace: "TermsPage",
  });

  return (
    <InformationalPage
      eyebrow={t("eyebrow")}
      title={t("title")}
      description={t("description")}
      sections={[
        {
          id: "acceptance",
          title: t("sections.acceptance.title"),
          content: (
            <p>
              {t("sections.acceptance.content")}
            </p>
          ),
        },
        {
          id: "advisory",
          title: t("sections.advisory.title"),
          content: (
            <p>
              {t("sections.advisory.content")}
            </p>
          ),
        },
        {
          id: "user-responsibility",
          title: t(
            "sections.userResponsibility.title"
          ),
          content: (
            <p>
              {t(
                "sections.userResponsibility.content"
              )}
            </p>
          ),
        },
        {
          id: "acceptable-use",
          title: t(
            "sections.acceptableUse.title"
          ),
          content: (
            <p>
              {t(
                "sections.acceptableUse.content"
              )}
            </p>
          ),
        },
        {
          id: "uploads",
          title: t("sections.uploads.title"),
          content: (
            <p>
              {t("sections.uploads.content")}
            </p>
          ),
        },
        {
          id: "intellectual-property",
          title: t(
            "sections.intellectualProperty.title"
          ),
          content: (
            <p>
              {t(
                "sections.intellectualProperty.content"
              )}
            </p>
          ),
        },
        {
          id: "availability",
          title: t(
            "sections.availability.title"
          ),
          content: (
            <p>
              {t(
                "sections.availability.content"
              )}
            </p>
          ),
        },
        {
          id: "limitations",
          title: t(
            "sections.limitations.title"
          ),
          content: (
            <p>
              {t(
                "sections.limitations.content"
              )}
            </p>
          ),
        },
        {
          id: "changes",
          title: t("sections.changes.title"),
          content: (
            <p>
              {t("sections.changes.content")}
            </p>
          ),
        },
      ]}
    />
  );
}