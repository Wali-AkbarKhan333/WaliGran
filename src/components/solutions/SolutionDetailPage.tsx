import {
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FileCheck2,
  ListChecks,
  Sparkles,
  Target,
  Users,
} from "lucide-react";

import { SolutionProcess } from "@/components/solutions/SolutionProcess";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { Typography } from "@/components/ui/Typography";
import { Link } from "@/i18n/navigation";
import { getLocalizedList, getLocalizedText } from "@/lib/localization";
import { SolutionHeroVisual } from "@/components/solutions/SolutionHeroVisual";
import { RevealOnScroll } from "@/components/common/RevealOnScroll";
import {
  SolutionPricingSection,
  type SolutionPricingItem,
} from "@/components/solutions/SolutionPricingSection";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/common";
import type { Solution } from "@/types/solution";

interface SolutionDetailTranslations {
  breadcrumbHome: string;
  breadcrumbSolutions: string;
  overview: string;
  audience: string;
  outcomes: string;
  features: string;
  process: string;
  deliverables: string;
  consultationTitle: string;
  consultationDescription: string;
  consultationAction: string;
  backToSolutions: string;
  disclaimer: string;

  pricingTitle?: string;
  pricingDescription?: string;
  pricingIncludedLabel?: string;
  pricingAction?: string;
  pricingNote?: string;
}

interface SolutionDetailPageProps {
  locale: Locale;
  solution: Solution;
  translations: SolutionDetailTranslations;
  pricingItems?: readonly SolutionPricingItem[];
}

export function SolutionDetailPage({
  locale,
  solution,
  translations,
  pricingItems,
}: Readonly<SolutionDetailPageProps>) {
  return (
    <main>
      <section className="border-b border-[var(--border-color)] bg-[var(--background-section)] pb-14 pt-6 sm:pb-16 sm:pt-8 lg:pb-16 lg:pt-10">
        <Container size="wide">
          <nav
            aria-label="Breadcrumb"
            className="text-sm text-[var(--text-muted)]"
          >
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-[var(--color-primary)]">
                  {translations.breadcrumbHome}
                </Link>
              </li>

              <li aria-hidden="true">/</li>

              <li>
                <Link
                  href="/solutions"
                  className="hover:text-[var(--color-primary)]"
                >
                  {translations.breadcrumbSolutions}
                </Link>
              </li>

              <li aria-hidden="true">/</li>

              <li aria-current="page" className="text-[var(--text-primary)]">
                {getLocalizedText(solution.title, locale)}
              </li>
            </ol>
          </nav>
          <div
            className={cn(
              "mt-6 grid items-center gap-12",
              "lg:grid-cols-[minmax(0,0.9fr)_minmax(420px,1.1fr)]"
            )}
          >
            <div className="max-w-4xl">
              <Badge variant="primary">
                {getLocalizedText(solution.categoryLabel, locale)}
              </Badge>

              <Typography
                as="h1"
                variant="heading1"
                className="mt-6 text-balance"
              >
                {getLocalizedText(solution.title, locale)}
              </Typography>

              <Typography
                variant="bodyLarge"
                tone="secondary"
                className="mt-5 max-w-3xl text-pretty"
              >
                {getLocalizedText(solution.summary, locale)}
              </Typography>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink
                  href={`/consultation?service=${
                    pricingItems?.[0]?.key ?? solution.slug
                  }`}
                  size="lg"
                >
                  {translations.consultationAction}
                </ButtonLink>

                <ButtonLink href="/solutions" variant="outline" size="lg">
                  {translations.backToSolutions}
                </ButtonLink>
              </div>
            </div>

            <SolutionHeroVisual slug={solution.slug} locale={locale} />
          </div>
        </Container>
      </section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_330px]">
          <div className="space-y-12">
          <RevealOnScroll>
            <section aria-labelledby="solution-overview-title">
              <SectionHeading
                id="solution-overview-title"
                icon={Compass}
                title={translations.overview}
              />
              

              <Typography tone="secondary" className="mt-5 text-lg leading-8">
                {getLocalizedText(solution.description, locale)}
              </Typography>
            </section>
            </RevealOnScroll>

            <RevealOnScroll delay={80}>
            <section aria-labelledby="solution-audience-title">
              <SectionHeading
                id="solution-audience-title"
                icon={Users}
                title={translations.audience}
              />

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {getLocalizedList(solution.audience, locale).map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-[var(--radius-lg)] border border-[var(--border-color)] bg-white p-4"
                  >
                    <CheckCircle2
                      aria-hidden="true"
                      focusable="false"
                      className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-success)]"
                    />

                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
            </RevealOnScroll>

            <RevealOnScroll delay={120}>
            <section aria-labelledby="solution-outcomes-title">
              <SectionHeading
                id="solution-outcomes-title"
                icon={Target}
                title={translations.outcomes}
              />

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {getLocalizedList(solution.outcomes, locale).map((outcome) => (
                  <Card key={outcome} variant="outlined">
                    <CardContent className="mt-0">
                      <div className="flex items-start gap-3">
                        <CheckCircle2
                          aria-hidden="true"
                          focusable="false"
                          className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-success)]"
                        />

                        <Typography>{outcome}</Typography>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
            </RevealOnScroll>

            <RevealOnScroll delay={160}>
            <section aria-labelledby="solution-features-title">
              <SectionHeading
                id="solution-features-title"
                icon={Sparkles}
                title={translations.features}
              />

              <div className="mt-6 grid gap-5 md:grid-cols-2">
                {solution.features.map((feature) => (
                  <Card
                    key={feature.id}
                    variant="interactive"
                    className="h-full"
                  >
                    <CardHeader>
                      <Typography as="h3" variant="heading4">
                        {getLocalizedText(feature.title, locale)}
                      </Typography>
                    </CardHeader>

                    <CardContent>
                      <Typography tone="secondary">
                        {getLocalizedText(feature.description, locale)}
                      </Typography>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
            </RevealOnScroll>

            <RevealOnScroll delay={200}>
            <section aria-labelledby="solution-process-title">
              <SectionHeading
                id="solution-process-title"
                icon={ListChecks}
                title={translations.process}
              />

              <div className="mt-6">
                <SolutionProcess locale={locale} steps={solution.process} />
              </div>
            </section>
            </RevealOnScroll>

            <RevealOnScroll delay={240}>
            <section aria-labelledby="solution-deliverables-title">
              <SectionHeading
                id="solution-deliverables-title"
                icon={FileCheck2}
                title={translations.deliverables}
              />

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {solution.deliverables.map((deliverable) => (
                  <Card key={deliverable.id} variant="outlined">
                    <CardHeader>
                      <div className="flex items-start gap-3">
                        <ClipboardCheck
                          aria-hidden="true"
                          focusable="false"
                          className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary)]"
                        />

                        <Typography as="h3" variant="heading4">
                          {getLocalizedText(deliverable.title, locale)}
                        </Typography>
                      </div>
                    </CardHeader>

                    {deliverable.description ? (
                      <CardContent>
                        <Typography tone="secondary">
                          {getLocalizedText(deliverable.description, locale)}
                        </Typography>
                      </CardContent>
                    ) : null}
                  </Card>
                ))}
              </div>
            </section>
            </RevealOnScroll>

            {pricingItems &&
pricingItems.length > 0 &&
translations.pricingTitle &&
translations.pricingDescription &&
translations.pricingAction ? (
  <RevealOnScroll delay={280}>
    <SolutionPricingSection
      title={
        translations.pricingTitle
      }
      description={
        translations.pricingDescription
      }
      items={pricingItems}
      includedLabel={
        translations.pricingIncludedLabel
      }
      actionLabel={
        translations.pricingAction
      }
      note={
        translations.pricingNote
      }
    />
  </RevealOnScroll>
) : null}
          </div>

          <RevealOnScroll delay={120}>
          <aside className="space-y-6">
            <Card
              variant="elevated"
              className="bg-[var(--color-primary)] text-white"
            >
              <CardHeader>
                <Typography as="h2" variant="heading4" tone="inverse">
                  {translations.consultationTitle}
                </Typography>
              </CardHeader>

              <CardContent>
                <Typography tone="inverse" className="text-white/80">
                  {translations.consultationDescription}
                </Typography>
              </CardContent>

              <div className="mt-6">
                <ButtonLink href="/consultation" variant="secondary" fullWidth>
                  {translations.consultationAction}
                </ButtonLink>
              </div>
            </Card>

            <ButtonLink href="/solutions" variant="outline" fullWidth>
              {translations.backToSolutions}
            </ButtonLink>

            <Typography variant="bodySmall" tone="muted" className="leading-6">
              {translations.disclaimer}
            </Typography>
          </aside>

          </RevealOnScroll>
        </div>
      </Section>
    </main>
  );
}

interface SectionHeadingProps {
  id: string;
  title: string;
  icon: typeof Compass;
}

function SectionHeading({
  id,
  title,
  icon: Icon,
}: Readonly<SectionHeadingProps>) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={cn(
          "flex h-10 w-10 shrink-0",
          "items-center justify-center",
          "rounded-[var(--radius-md)]",
          "bg-[var(--color-primary-light)]",
          "text-[var(--color-primary)]"
        )}
      >
        <Icon aria-hidden="true" focusable="false" className="h-5 w-5" />
      </div>

      <Typography id={id} as="h2" variant="heading3">
        {title}
      </Typography>
    </div>
  );
}
