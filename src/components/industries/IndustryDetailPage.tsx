import { getTranslations } from "next-intl/server";

import { industryScenes } from "@/components/industries/IndustryScene";
import { IndustryTrail } from "@/components/industries/IndustryTrail";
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
import type { IndustryDetails } from "@/content/industries/industry-details";
import type { Locale } from "@/types/common";
import type { Industry } from "@/types/industry";

interface IndustryDetailPageProps {
  locale: Locale;
  industry: Industry;
  details: IndustryDetails;
}

export async function IndustryDetailPage({
  locale,
  industry,
  details,
}: Readonly<IndustryDetailPageProps>) {
  const t = await getTranslations("IndustryDetail");
  const Scene = industryScenes[industry.slug as keyof typeof industryScenes];
  const guide = industry.guide ?? [];

  return (
    <main>
      <PageHero
        locale={locale}
        crumbs={[
          { label: t("breadcrumb"), href: "/industries" },
          {
            label: industry.shortTitle[locale],
            href: `/industries/${industry.slug}`,
          },
        ]}
        title={details.heading[locale]}
        description={details.intro[locale]}
        actions={
          <>
            <ButtonLink
              href="/solutions/job-application-support"
              variant="accent"
              size="lg"
            >
              {t("actions.apply")}
            </ButtonLink>
            <ButtonLink href="#roles" variant="onDark" size="lg">
              {t("actions.roles")}
            </ButtonLink>
          </>
        }
        media={Scene ? <Scene locale={locale} /> : undefined}
      />

      <IndustryTrail
        locale={locale}
        details={details}
        rolesLabel={t("trailRoles")}
      />

      <Section
        background="muted"
        containerClassName="grid gap-12 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-16"
      >
        <div className="min-w-0">
          <GuideSections locale={locale} sections={guide} />
        </div>
        <aside className="hidden lg:block">
          <div className="sticky top-28">
            <TableOfContents locale={locale} sections={guide} />
          </div>
        </aside>
      </Section>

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
      </Section>

      <FaqSection locale={locale} items={industry.faqs ?? []} />

      <Section spacing="sm">
        <SourceList locale={locale} sources={industry.sources ?? []} />
      </Section>

      <CtaBand
        locale={locale}
        title={details.ctaTitle[locale]}
        description={details.ctaDescription[locale]}
        whatsappMessage={details.whatsapp[locale]}
        placement={`industry-${industry.slug}`}
      />
    </main>
  );
}
