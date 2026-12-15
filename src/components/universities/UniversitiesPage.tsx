import { getTranslations } from "next-intl/server";

import { Section } from "@/components/layout/Section";
import { CtaBand } from "@/components/page/CtaBand";
import { FaqSection } from "@/components/page/FaqSection";
import { GuideSections } from "@/components/page/GuideSections";
import { PageHero } from "@/components/page/PageHero";
import { SectionHeading } from "@/components/page/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import {
  getCityTone,
  underlinedLink,
} from "@/components/universities/city-tones";
import {
  cityGroups,
  comparisonNotes,
  fieldLabels,
  listingFaqs,
} from "@/content/universities/listing";
import { getUniversityProfile } from "@/content/universities/universities";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/common";
import type { University } from "@/types/university";

interface UniversitiesPageProps {
  locale: Locale;
  universities: readonly University[];
}

/** GuideSections wants both languages; these strings are already localised. */
const text = (value: string) => ({ en: value, ar: value });
const cells = (...values: string[]) => ({ en: values, ar: values });

export async function UniversitiesPage({
  locale,
  universities,
}: Readonly<UniversitiesPageProps>) {
  const t = await getTranslations("Universities");

  const entries = universities.map((university) => ({
    university,
    profile: getUniversityProfile(university.id),
  }));

  return (
    <main>
      <PageHero
        locale={locale}
        crumbs={[{ label: t("breadcrumb"), href: "/universities" }]}
        title={t("hero.title")}
        description={t("hero.description")}
        actions={
          <>
            <ButtonLink href="/consultation" variant="accent" size="lg">
              {t("hero.action")}
            </ButtonLink>
            <a
              href="#fields-title"
              className={cn(underlinedLink, "min-h-12 justify-center px-3 text-lg")}
            >
              {t("fields.title")}
            </a>
          </>
        }
        media={
          <nav aria-label={t("hero.listLabel")} className="space-y-3">
            {cityGroups.map((group) => (
              <div
                key={group.cityId}
                className={cn(
                  "grid gap-x-6 rounded-[1.5rem] px-5 py-4 sm:grid-cols-[0.55fr_1.45fr] sm:px-6",
                  getCityTone(group.cityId)
                )}
              >
                <p className="pt-2 text-xl font-bold leading-7">
                  {group.label[locale]}
                </p>
                <ul>
                  {universities
                    .filter((item) => item.cityId === group.cityId)
                    .map((item) => (
                      <li key={item.id}>
                        <Link
                          href={`/universities/${item.slug}`}
                          className={cn(underlinedLink, "py-1.5 leading-7")}
                        >
                          {item.name[locale]}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </nav>
        }
      />

      <Section aria-labelledby="fields-title">
        <SectionHeading
          id="fields-title"
          title={t("fields.title")}
          description={t("fields.description")}
        />

        <nav aria-label={t("fields.jump")} className="mt-6">
          <ul className="flex flex-wrap gap-x-7 gap-y-1 text-[var(--color-primary)]">
            {fieldLabels.map((field) => (
              <li key={field.id}>
                <a href={`#field-${field.id}`} className={underlinedLink}>
                  {field.label[locale]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-8 border-t border-[var(--border-color)]">
          {fieldLabels.map((field) => (
            <section
              key={field.id}
              aria-labelledby={`field-${field.id}`}
              className="grid gap-x-12 gap-y-4 border-b border-[var(--border-color)] py-8 lg:grid-cols-[0.5fr_1.5fr]"
            >
              <h3
                id={`field-${field.id}`}
                className="scroll-mt-28 text-2xl font-bold text-[var(--text-primary)]"
              >
                {field.label[locale]}
              </h3>
              <ul className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
                {entries.map(({ university, profile }) => {
                  const note = profile.fields[field.id];

                  return note ? (
                    <li key={university.id}>
                      <Link
                        href={`/universities/${university.slug}`}
                        className={cn(
                          underlinedLink,
                          "text-lg text-[var(--color-primary)]"
                        )}
                      >
                        {university.name[locale]}
                      </Link>
                      <p className="leading-7 text-[var(--gray-700)]">
                        {note[locale]}
                      </p>
                    </li>
                  ) : null;
                })}
              </ul>
            </section>
          ))}
        </div>
      </Section>

      <Section background="muted" spacing="sm">
        <GuideSections
          locale={locale}
          sections={[
            {
              id: "training-comparison",
              heading: text(t("comparison.title")),
              blocks: [
                { type: "paragraph", text: text(t("comparison.description")) },
                {
                  type: "table",
                  caption: text(t("comparison.caption")),
                  head: cells(
                    t("comparison.university"),
                    t("comparison.training")
                  ),
                  rows: entries.map(({ university, profile }) =>
                    cells(
                      university.name[locale],
                      profile.trainingSummary[locale]
                    )
                  ),
                },
                ...comparisonNotes,
                { type: "paragraph", text: text(t("independence")) },
              ],
            },
          ]}
        />
      </Section>

      <FaqSection locale={locale} items={listingFaqs} />

      <CtaBand
        locale={locale}
        title={t("consultation.title")}
        description={t("consultation.description")}
        whatsappMessage={t("consultation.whatsapp")}
        placement="universities"
      />
    </main>
  );
}
