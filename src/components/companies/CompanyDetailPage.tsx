import { ApplicationDoors } from "@/components/companies/ApplicationDoors";
import { SelectionLines } from "@/components/companies/SelectionLines";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { CtaBand } from "@/components/page/CtaBand";
import { FaqSection } from "@/components/page/FaqSection";
import { GuideSections } from "@/components/page/GuideSections";
import { LinkRows } from "@/components/page/LinkRows";
import { PageHero } from "@/components/page/PageHero";
import { SectionHeading } from "@/components/page/SectionHeading";
import { SourceList } from "@/components/page/SourceList";
import { TableOfContents } from "@/components/page/TableOfContents";
import { ButtonLink } from "@/components/ui/Button";
import type { CompanyRoute } from "@/content/companies/company-route";
import type { Company } from "@/types/company";
import type { Locale } from "@/types/common";

interface CompanyDetailPageProps {
  locale: Locale;
  company: Company;
  route: CompanyRoute;
  translations: {
    companies: string;
    primaryAction: string;
    portalLabel: string;
    independenceTitle: string;
  };
}

export function CompanyDetailPage({
  locale,
  company,
  route,
  translations,
}: Readonly<CompanyDetailPageProps>) {
  const sections = company.guide ?? [];

  return (
    <main>
      <PageHero
        locale={locale}
        crumbs={[
          { label: translations.companies, href: "/companies" },
          {
            label: company.name[locale],
            href: `/companies/${company.slug}`,
          },
        ]}
        title={route.title[locale]}
        description={route.intro[locale]}
        actions={
          <ButtonLink href="/consultation" variant="accent" size="lg">
            {translations.primaryAction}
          </ButtonLink>
        }
        media={
          <ApplicationDoors
            locale={locale}
            route={route}
            portalLabel={translations.portalLabel}
          />
        }
      />

      <aside
        aria-labelledby="independence-title"
        className="border-b border-[#1b1304]/15 bg-[var(--background-sand)] py-8"
      >
        <Container
          size="wide"
          className="grid gap-x-16 gap-y-2 lg:grid-cols-[0.6fr_1.4fr]"
        >
          <h2
            id="independence-title"
            className="text-2xl font-bold text-[var(--text-primary)]"
          >
            {translations.independenceTitle}
          </h2>
          <p className="max-w-[75ch] text-lg leading-8 text-[var(--gray-700)]">
            {route.independence[locale]}
          </p>
        </Container>
      </aside>

      <Section aria-labelledby="stages-title" spacing="sm">
        <SectionHeading
          id="stages-title"
          title={route.stagesTitle[locale]}
          description={route.stagesIntro[locale]}
        />
        <div className="mt-8">
          <SelectionLines locale={locale} lines={route.lines} />
        </div>
        <p className="mt-6 max-w-[75ch] text-lg leading-8 text-[var(--gray-700)]">
          {route.stagesNote[locale]}
        </p>
      </Section>

      <Section
        background="muted"
        containerClassName="grid gap-12 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16"
      >
        <div className="lg:sticky lg:top-28 lg:self-start">
          <TableOfContents locale={locale} sections={sections} />
        </div>
        <div className="min-w-0">
          <GuideSections locale={locale} sections={sections} />
        </div>
      </Section>

      <Section aria-labelledby="related-title" spacing="sm">
        <SectionHeading id="related-title" title={route.relatedTitle[locale]} />
        <div className="mt-8">
          <LinkRows
            items={route.related.map((item) => ({
              href: item.href,
              title: item.title[locale],
              description: item.description[locale],
            }))}
          />
        </div>
      </Section>

      <FaqSection locale={locale} items={company.faqs ?? []} />

      <Section spacing="sm">
        <SourceList locale={locale} sources={company.sources ?? []} />
      </Section>

      <CtaBand
        locale={locale}
        title={route.cta.title[locale]}
        description={route.cta.description[locale]}
        whatsappMessage={route.whatsappMessage[locale]}
        placement={`company-${company.slug}`}
      />
    </main>
  );
}
