import { Check } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { WhatsAppLink } from "@/components/common/WhatsAppLink";
import { Section } from "@/components/layout/Section";
import { CtaBand } from "@/components/page/CtaBand";
import { FaqSection } from "@/components/page/FaqSection";
import { GuideSections } from "@/components/page/GuideSections";
import { LinkRows } from "@/components/page/LinkRows";
import { PageHero } from "@/components/page/PageHero";
import { SectionHeading } from "@/components/page/SectionHeading";
import { SourceList } from "@/components/page/SourceList";
import { TableOfContents } from "@/components/page/TableOfContents";
import { ApprovalExample } from "@/components/solutions/ApprovalExample";
import {
  formatLowestPrice,
  getPricingItems,
} from "@/components/solutions/pricing";
import { SolutionHeroVisual } from "@/components/solutions/SolutionHeroVisual";
import { SolutionOffer } from "@/components/solutions/SolutionOffer";
import { SolutionSteps } from "@/components/solutions/SolutionSteps";
import { ButtonLink } from "@/components/ui/Button";
import type { SolutionBrief } from "@/content/solutions/solutions";
import { Link } from "@/i18n/navigation";
import { getWhatsAppHref } from "@/lib/whatsapp";
import type { Locale } from "@/types/common";
import type { Solution } from "@/types/solution";

interface SolutionDetailPageProps {
  locale: Locale;
  solution: Solution;
  brief: SolutionBrief;
}

export async function SolutionDetailPage({
  locale,
  solution,
  brief,
}: Readonly<SolutionDetailPageProps>) {
  const t = await getTranslations("SolutionDetail");
  const pricing = getPricingItems(brief.pricingKeys);
  const whatsappHref = getWhatsAppHref(brief.whatsapp[locale]);
  const consultationHref = `/consultation?service=${brief.pricingKeys[0]}`;
  const guide = solution.guide ?? [];

  return (
    <main>
      <PageHero
        locale={locale}
        crumbs={[
          { label: t("breadcrumb"), href: "/solutions" },
          {
            label: solution.shortTitle[locale],
            href: `/solutions/${solution.slug}`,
          },
        ]}
        title={solution.title[locale]}
        description={solution.summary[locale]}
        facts={[
          `${t("price")}: ${formatLowestPrice(pricing, locale)}`,
          t("languages"),
        ]}
        actions={
          <>
            <ButtonLink href={consultationHref} variant="accent" size="lg">
              {t("book")}
            </ButtonLink>
            {whatsappHref ? (
              <WhatsAppLink
                href={whatsappHref}
                label={t("whatsapp")}
                locale={locale}
                placement={`solution-hero-${solution.slug}`}
              />
            ) : null}
          </>
        }
        media={<SolutionHeroVisual slug={solution.slug} locale={locale} />}
      />

      <SolutionOffer
        locale={locale}
        solution={solution}
        brief={brief}
        pricing={pricing}
      />

      <Section
        spacing="sm"
        className="pt-0 sm:pt-0"
        containerClassName="grid gap-10 lg:grid-cols-2 lg:gap-16"
      >
        <div>
          <SectionHeading title={t("fit.yes")} />
          <ul className="mt-6 space-y-4 text-lg leading-8 text-[var(--gray-700)]">
            {solution.audience[locale].map((entry) => (
              <li key={entry} className="flex gap-3">
                <Check
                  aria-hidden="true"
                  className="mt-1.5 h-5 w-5 shrink-0 text-[#2f855a]"
                  strokeWidth={3}
                />
                {entry}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <SectionHeading title={t("fit.no")} />
          <ul className="mt-6 border-t border-[var(--border-color)]">
            {brief.notFor.map((entry) => (
              <li
                key={entry.href}
                className="border-b border-[var(--border-color)] py-3"
              >
                <span className="block text-lg leading-7 text-[var(--gray-700)]">
                  {entry.text[locale]}
                </span>
                <Link
                  href={entry.href}
                  className="inline-flex min-h-11 items-center rounded-[var(--radius-xs)] font-semibold text-[var(--color-primary)] underline decoration-current/30 underline-offset-[6px] hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                >
                  {entry.label[locale]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <SolutionSteps locale={locale} solution={solution} brief={brief} />

      {solution.slug === "job-application-support" ? (
        <ApprovalExample />
      ) : null}

      <Section containerClassName="grid gap-10 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <TableOfContents locale={locale} sections={guide} />
        </div>

        <div className="min-w-0">
          <GuideSections locale={locale} sections={guide} />
          {solution.sources?.length ? (
            <div className="mt-12 border-t border-[var(--border-color)] pt-6">
              <SourceList locale={locale} sources={solution.sources} />
            </div>
          ) : null}
        </div>
      </Section>

      <FaqSection locale={locale} items={solution.faqs ?? []} />

      <Section spacing="sm" aria-labelledby="related-title">
        <SectionHeading id="related-title" title={t("related")} />
        <div className="mt-8">
          <LinkRows
            items={brief.related.map((entry) => ({
              href: entry.href,
              title: entry.title[locale],
              description: entry.description[locale],
            }))}
          />
        </div>
      </Section>

      <CtaBand
        locale={locale}
        title={brief.cta.title[locale]}
        description={brief.cta.description[locale]}
        action={{ href: consultationHref, label: t("book") }}
        whatsappMessage={brief.whatsapp[locale]}
        placement={`solution-${solution.slug}`}
      />
    </main>
  );
}
