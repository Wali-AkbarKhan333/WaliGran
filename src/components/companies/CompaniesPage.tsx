import { ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Section } from "@/components/layout/Section";
import { CtaBand } from "@/components/page/CtaBand";
import { FaqSection } from "@/components/page/FaqSection";
import { GuideSections } from "@/components/page/GuideSections";
import { LinkRows } from "@/components/page/LinkRows";
import { PageHero } from "@/components/page/PageHero";
import { SectionHeading } from "@/components/page/SectionHeading";
import { SourceList } from "@/components/page/SourceList";
import { ButtonLink } from "@/components/ui/Button";
import {
  companiesFaqs,
  companiesGuide,
  companiesSources,
} from "@/content/companies/listing";
import { companyRoutes } from "@/content/companies/routes";
import { companyRepository } from "@/data/repositories";
import type { Locale } from "@/types/common";

const rows = ["field", "student", "graduate", "grades", "places"] as const;

export async function CompaniesPage({ locale }: Readonly<{ locale: Locale }>) {
  const t = await getTranslations("Companies");
  const companies = (await companyRepository.getAll()).flatMap((company) => {
    const route = companyRoutes[company.slug];
    return route ? [{ company, route }] : [];
  });

  return (
    <main>
      <PageHero
        locale={locale}
        crumbs={[{ label: t("breadcrumb"), href: "/companies" }]}
        title={t("hero.title")}
        description={t("hero.description")}
        actions={
          <ButtonLink href="/consultation" variant="accent" size="lg">
            {t("hero.action")}
          </ButtonLink>
        }
        media={
          <div className="rounded-[2rem] bg-[#ffdc94] p-6 text-[#1b1304] sm:p-8">
            <h2 className="text-2xl font-bold">{t("portals.title")}</h2>
            <ul className="mt-4 border-t border-[#1b1304]/20">
              {companies.map(({ company, route }) => (
                <li key={company.id} className="border-b border-[#1b1304]/20">
                  <a
                    href={route.portal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 rounded-[var(--radius-xs)] py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b1304]"
                  >
                    <span>
                      <span className="block">{company.name[locale]}</span>
                      <span
                        dir="ltr"
                        className="block text-xl rtl:text-right font-bold underline decoration-current/30 underline-offset-4 group-hover:decoration-current sm:text-2xl"
                      >
                        {route.portal.display}
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-6 w-6 shrink-0 rtl:-scale-x-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 leading-7">{t("portals.note")}</p>
          </div>
        }
      />

      <Section aria-labelledby="compare-title" spacing="sm">
        <SectionHeading
          id="compare-title"
          title={t("compare.title")}
          description={t("compare.description")}
        />

        <table
          role="table"
          className="mt-8 block w-full table-fixed border-collapse text-start lg:table"
        >
          <caption className="sr-only">{t("compare.title")}</caption>
          <thead role="rowgroup" className="sr-only lg:not-sr-only lg:table-header-group">
            <tr
              role="row"
              className="lg:border-b-2 lg:border-[var(--color-primary-deep)]"
            >
              <td className="w-[12rem]" />
              {companies.map(({ company }) => (
                <th
                  key={company.id}
                  role="columnheader"
                  scope="col"
                  className="pb-3 pe-6 text-start text-2xl font-bold text-[var(--text-primary)]"
                >
                  {company.shortName[locale]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup" className="block lg:table-row-group">
            {rows.map((row) => (
              <tr
                key={row}
                role="row"
                className="block border-t border-[var(--border-color)] py-5 align-top lg:table-row lg:py-0"
              >
                <th
                  role="rowheader"
                  scope="row"
                  className="block pb-1 text-start text-xl font-bold text-[var(--text-primary)] lg:table-cell lg:py-4 lg:pe-4 lg:text-base lg:font-semibold lg:text-[var(--text-secondary)]"
                >
                  {t(`compare.rows.${row}`)}
                </th>
                {companies.map(({ company, route }) => (
                  <td
                    key={company.id}
                    role="cell"
                    className="grid grid-cols-[5rem_1fr] gap-3 py-2 text-lg leading-7 text-[var(--text-primary)] lg:table-cell lg:py-4 lg:pe-6"
                  >
                    <span
                      aria-hidden="true"
                      className="font-bold text-[var(--color-primary)] lg:hidden"
                    >
                      {company.shortName[locale]}
                    </span>
                    <span>{route.compare[row][locale]}</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section aria-labelledby="guides-title" background="muted" spacing="sm">
        <SectionHeading id="guides-title" title={t("guides.title")} />
        <div className="mt-8">
          <LinkRows
            items={companies.map(({ company, route }) => ({
              href: `/companies/${company.slug}`,
              title: route.title[locale],
              description: company.summary[locale],
            }))}
          />
        </div>
      </Section>

      <Section>
        <GuideSections locale={locale} sections={companiesGuide} />
      </Section>

      <FaqSection locale={locale} items={companiesFaqs} />

      <Section spacing="sm">
        <SourceList locale={locale} sources={companiesSources} />
      </Section>

      <CtaBand
        locale={locale}
        title={t("cta.title")}
        description={t("cta.description")}
        whatsappMessage={t("cta.whatsapp")}
        placement="companies"
      />
    </main>
  );
}
