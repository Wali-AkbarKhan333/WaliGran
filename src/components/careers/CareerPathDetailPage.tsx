import type { ComponentType } from "react";
import { getTranslations } from "next-intl/server";

import { CybersecurityVisual } from "@/components/careers/CybersecurityVisual";
import { DataAnalystVisual } from "@/components/careers/DataAnalystVisual";
import { LearningPlan } from "@/components/careers/LearningPlan";
import { SoftwareEngineerVisual } from "@/components/careers/SoftwareEngineerVisual";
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
import type { CareerPathDetails } from "@/content/career-paths/career-path-details";
import type { CareerPath } from "@/types/career-path";
import type { Locale } from "@/types/common";

const visuals: Readonly<
  Record<string, ComponentType<{ locale: Locale }>>
> = {
  "software-engineer": SoftwareEngineerVisual,
  "data-analyst": DataAnalystVisual,
  "cybersecurity-specialist": CybersecurityVisual,
};

interface CareerPathDetailPageProps {
  locale: Locale;
  careerPath: CareerPath;
  details: CareerPathDetails;
}

export async function CareerPathDetailPage({
  locale,
  careerPath,
  details,
}: Readonly<CareerPathDetailPageProps>) {
  const t = await getTranslations("CareerPathDetail");
  const Visual = visuals[careerPath.slug];
  const guide = careerPath.guide ?? [];

  return (
    <main>
      <PageHero
        locale={locale}
        crumbs={[
          { label: t("breadcrumb"), href: "/career-paths" },
          {
            label: careerPath.title[locale],
            href: `/career-paths/${careerPath.slug}`,
          },
        ]}
        title={details.heading[locale]}
        description={details.intro[locale]}
        actions={
          <>
            <ButtonLink href="#plan" variant="accent" size="lg">
              {t("actions.plan")}
            </ButtonLink>
            <ButtonLink
              href="/solutions/job-application-support"
              variant="onDark"
              size="lg"
            >
              {t("actions.apply")}
            </ButtonLink>
          </>
        }
        media={Visual ? <Visual locale={locale} /> : undefined}
      />

      <Section
        aria-labelledby="workday-title"
        spacing="sm"
        containerClassName="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16"
      >
        <SectionHeading
          id="workday-title"
          title={details.workdayTitle[locale]}
          description={details.workdayNote[locale]}
        />
        <ol>
          {details.workday.map((moment) => (
            <li
              key={moment.time.en}
              className="grid gap-x-6 border-t border-[var(--border-color)] py-5 last:border-b sm:grid-cols-[9rem_1fr]"
            >
              <span className="text-lg font-bold text-[var(--color-primary)]">
                {moment.time[locale]}
              </span>
              <p className="text-lg leading-8 text-[var(--gray-700)]">
                {moment.task[locale]}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <LearningPlan
        locale={locale}
        details={details}
        labels={{
          learn: t("plan.learn"),
          build: t("plan.build"),
          ready: t("plan.ready"),
          apply: t("plan.apply"),
        }}
      />

      <Section containerClassName="grid gap-12 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-16">
        <aside className="hidden lg:block">
          <div className="sticky top-28">
            <TableOfContents locale={locale} sections={guide} />
          </div>
        </aside>
        <div className="min-w-0">
          <GuideSections locale={locale} sections={guide} />
        </div>
      </Section>

      <FaqSection locale={locale} items={careerPath.faqs ?? []} />

      <Section aria-labelledby="related-title" spacing="sm">
        <SectionHeading id="related-title" title={t("related")} />
        <div className="mt-8">
          <LinkRows
            items={details.related.map((item) => ({
              href: item.href,
              title: item.title[locale],
              description: item.description[locale],
            }))}
          />
        </div>
        <div className="mt-12">
          <SourceList locale={locale} sources={careerPath.sources ?? []} />
        </div>
      </Section>

      <CtaBand
        locale={locale}
        title={details.ctaTitle[locale]}
        description={details.ctaDescription[locale]}
        whatsappMessage={details.whatsapp[locale]}
        placement={`career-path-${careerPath.slug}`}
      />
    </main>
  );
}
