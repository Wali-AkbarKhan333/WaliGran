import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { KingdomMap } from "@/components/cities/KingdomMap";
import { Section } from "@/components/layout/Section";
import { CtaBand } from "@/components/page/CtaBand";
import { FaqSection } from "@/components/page/FaqSection";
import { GuideSections } from "@/components/page/GuideSections";
import { PageHero } from "@/components/page/PageHero";
import { SectionHeading } from "@/components/page/SectionHeading";
import { SourceList } from "@/components/page/SourceList";
import { ButtonLink } from "@/components/ui/Button";
import {
  citiesFaqs,
  citiesGuide,
  citiesSources,
  cityPanels,
  fieldChoices,
} from "@/content/cities/listing";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/common";

const panels = [
  { slug: "riyadh", className: "bg-[#ffdc94] text-[#1b1304] lg:col-span-2" },
  { slug: "jeddah", className: "bg-[#cfe5f6] text-[#0b2740]" },
  { slug: "dammam", className: "bg-[#c5e8d5] text-[#0c2b1d]" },
] as const;

const cellLink =
  "inline-flex min-h-11 items-center rounded-[var(--radius-xs)] text-lg font-bold text-[var(--color-primary)] underline decoration-current/30 underline-offset-[6px] hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]";

export async function CitiesPage({ locale }: Readonly<{ locale: Locale }>) {
  const t = await getTranslations("Cities");

  return (
    <main>
      <PageHero
        locale={locale}
        crumbs={[{ label: t("breadcrumb"), href: "/cities" }]}
        title={t("hero.title")}
        description={t("hero.description")}
        actions={
          <ButtonLink href="/consultation" variant="accent" size="lg">
            {t("hero.action")}
          </ButtonLink>
        }
        media={
          <KingdomMap
            locale={locale}
            label={t("map.label")}
            note={t("map.note")}
          />
        }
      />

      <Section aria-labelledby="field-title" spacing="sm">
        <SectionHeading
          id="field-title"
          title={t("fields.title")}
          description={t("fields.description")}
        />

        <table className="mt-8 block w-full text-start lg:table">
          <caption className="sr-only">{t("fields.title")}</caption>
          <thead className="sr-only lg:not-sr-only lg:table-header-group">
            <tr className="border-b-2 border-[var(--color-primary-deep)]">
              {(["field", "first", "reason", "second"] as const).map((key) => (
                <th
                  key={key}
                  scope="col"
                  className="py-3 pe-6 text-start font-semibold text-[var(--text-secondary)]"
                >
                  {t(`fields.columns.${key}`)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="block lg:table-row-group">
            {fieldChoices.map((choice) => (
              <tr
                key={choice.field.en}
                className="block border-b border-[var(--border-color)] py-5 align-top lg:table-row lg:py-0"
              >
                <th
                  scope="row"
                  className="block text-start text-xl font-bold leading-7 text-[var(--text-primary)] lg:table-cell lg:w-[28%] lg:py-5 lg:pe-6"
                >
                  {choice.field[locale]}
                </th>
                <td className="block lg:table-cell lg:py-3 lg:pe-6">
                  <Link href={`/cities/${choice.first}`} className={cellLink}>
                    {t(`fields.cities.${choice.first}`)}
                  </Link>
                </td>
                <td className="block leading-7 text-[var(--gray-700)] lg:table-cell lg:w-[34%] lg:py-5 lg:pe-6">
                  {choice.reason[locale]}
                </td>
                <td className="mt-1 block leading-7 text-[var(--text-secondary)] lg:table-cell lg:py-5">
                  <span className="font-semibold lg:hidden">
                    {t("fields.columns.second")}:{" "}
                  </span>
                  {choice.second[locale]}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section aria-labelledby="guides-title" background="muted">
        <SectionHeading id="guides-title" title={t("guides.title")} />

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {panels.map(({ slug, className }) => {
            const panel = cityPanels[slug];
            const isWide = slug === "riyadh";

            return (
              <article
                key={slug}
                className={cn(
                  "rounded-[2rem] p-6 sm:p-10",
                  isWide && "grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16",
                  className
                )}
              >
                <div>
                  <h3 className="max-w-[18ch] text-balance text-[clamp(1.625rem,2.8vw,2.375rem)] font-bold leading-[1.15]">
                    {panel.heading[locale]}
                  </h3>
                  <p className="mt-4 max-w-[52ch] text-lg leading-8">
                    {panel.text[locale]}
                  </p>
                  <Link
                    href={`/cities/${slug}`}
                    className="group mt-5 inline-flex min-h-12 items-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-primary-deep)] px-5 text-lg font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-deep)] focus-visible:ring-offset-2"
                  >
                    {t(`guides.actions.${slug}`)}
                    <ArrowRight
                      aria-hidden="true"
                      className="h-5 w-5 transition-transform group-hover:translate-x-1 motion-reduce:transition-none rtl:rotate-180 rtl:group-hover:-translate-x-1"
                    />
                  </Link>
                </div>

                <div className={cn(!isWide && "mt-8")}>
                  <p className="font-semibold">{t("guides.areas")}</p>
                  <ul
                    className={cn(
                      "mt-2 border-t border-current/25",
                      !isWide && "flex flex-wrap gap-x-6 pt-2"
                    )}
                  >
                    {panel.areas[locale].map((area) => (
                      <li
                        key={area}
                        className={cn(
                          "py-2 text-lg",
                          isWide && "border-b border-current/25"
                        )}
                      >
                        {area}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      <Section>
        <GuideSections locale={locale} sections={citiesGuide} />
        <div className="mt-12">
          <SourceList locale={locale} sources={citiesSources} />
        </div>
      </Section>

      <FaqSection locale={locale} items={citiesFaqs} />

      <CtaBand
        locale={locale}
        title={t("cta.title")}
        description={t("cta.description")}
        whatsappMessage={t("cta.whatsapp")}
        placement="cities"
      />
    </main>
  );
}
