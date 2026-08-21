import type { Metadata } from "next";
import {
  getTranslations,
  setRequestLocale,
} from "next-intl/server";

import { InformationalPage } from "@/components/content/InformationalPage";
import { createPageMetadata } from "@/lib/seo";

interface AccessibilityPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export async function generateMetadata({
  params,
}: AccessibilityPageProps): Promise<Metadata> {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: "AccessibilityPage.metadata",
  });

  const currentLocale =
  locale === "ar" ? "ar" : "en";

return createPageMetadata({
  locale: currentLocale,
  title: t("title"),
  description: t("description"),
  path: "/accessibility",
});
}

export default async function AccessibilityPage({
  params,
}: Readonly<AccessibilityPageProps>) {
  const { locale } = await params;

  setRequestLocale(locale);

  const t = await getTranslations({
    locale,
    namespace: "AccessibilityPage",
  });

  return (
    <InformationalPage
      eyebrow={t("eyebrow")}
      title={t("title")}
      description={t("description")}
      sections={[
        {
          id: "commitment",
          title: t("sections.commitment.title"),
          content: (
            <p>
              {t("sections.commitment.content")}
            </p>
          ),
        },
        {
          id: "structure",
          title: t("sections.structure.title"),
          content: (
            <p>
              {t("sections.structure.content")}
            </p>
          ),
        },
        {
          id: "keyboard",
          title: t("sections.keyboard.title"),
          content: (
            <p>
              {t("sections.keyboard.content")}
            </p>
          ),
        },
        {
          id: "forms",
          title: t("sections.forms.title"),
          content: (
            <p>
              {t("sections.forms.content")}
            </p>
          ),
        },
        {
          id: "language",
          title: t("sections.language.title"),
          content: (
            <p>
              {t("sections.language.content")}
            </p>
          ),
        },
        {
          id: "visual",
          title: t("sections.visual.title"),
          content: (
            <p>
              {t("sections.visual.content")}
            </p>
          ),
        },
        {
          id: "limitations",
          title: t("sections.limitations.title"),
          content: (
            <p>
              {t("sections.limitations.content")}
            </p>
          ),
        },
        {
          id: "feedback",
          title: t("sections.feedback.title"),
          content: (
            <p>
              {t("sections.feedback.content")}
            </p>
          ),
        },
      ]}
    />
  );
}