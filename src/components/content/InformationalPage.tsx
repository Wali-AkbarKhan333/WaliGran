import { getTranslations } from "next-intl/server";

import { Section } from "@/components/layout/Section";
import { GuideSections } from "@/components/page/GuideSections";
import { PageHero } from "@/components/page/PageHero";
import { TableOfContents } from "@/components/page/TableOfContents";
import type { ContentSection, Locale } from "@/types/common";

interface InformationalPageProps {
  locale: Locale;
  /** Path without the locale, for example "/privacy". */
  path: string;
  title: string;
  description: string;
  /** ISO date of the last change to the text. */
  updatedAt: string;
  sections: readonly ContentSection[];
}

/** Reading layout for policies: contents list beside plain sections. */
export async function InformationalPage({
  locale,
  path,
  title,
  description,
  updatedAt,
  sections,
}: Readonly<InformationalPageProps>) {
  const t = await getTranslations({ locale, namespace: "LegalPages" });

  const updated = new Intl.DateTimeFormat(
    locale === "ar" ? "ar-SA-u-ca-gregory-nu-latn" : "en-GB",
    { dateStyle: "long", timeZone: "UTC" }
  ).format(new Date(updatedAt));

  return (
    <main>
      <PageHero
        locale={locale}
        crumbs={[{ label: title, href: path }]}
        title={title}
        description={description}
        facts={[`${t("updated")}: ${updated}`]}
        className="[&_h1]:text-[clamp(2rem,3.6vw,3rem)]"
      />

      <Section
        spacing="sm"
        containerClassName="grid grid-cols-1 gap-12 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-20"
      >
        <div className="lg:sticky lg:top-28 lg:self-start">
          <TableOfContents locale={locale} sections={sections} />
        </div>
        <GuideSections locale={locale} sections={sections} />
      </Section>
    </main>
  );
}
