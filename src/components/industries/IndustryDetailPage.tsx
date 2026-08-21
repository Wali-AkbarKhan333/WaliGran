import {
    Building2,
    CheckCircle2,
    Compass,
    MapPin,
    Sparkles,
    TrendingUp,
    Users,
  } from "lucide-react";
  
  import { IndustryCareerAreas } from "@/components/industries/IndustryCareerAreas";
  import { IndustryTrends } from "@/components/industries/IndustryTrends";
  import { Container } from "@/components/layout/Container";
  import { Section } from "@/components/layout/Section";
  import { Badge } from "@/components/ui/Badge";
  import { ButtonLink } from "@/components/ui/Button";
  import {
    Card,
    CardContent,
    CardHeader,
  } from "@/components/ui/Card";
  import { Typography } from "@/components/ui/Typography";
  import { Link } from "@/i18n/navigation";
  import {
    getLocalizedList,
    getLocalizedText,
  } from "@/lib/localization";
  import { cn } from "@/lib/utils";
  import type { Locale } from "@/types/common";
  import type { Industry } from "@/types/industry";
  
  interface IndustryDetailTranslations {
    breadcrumbHome: string;
    breadcrumbIndustries: string;
    overview: string;
    careerAreas: string;
    trends: string;
    commonSkills: string;
    workEnvironments: string;
    consultationTitle: string;
    consultationDescription: string;
    consultationAction: string;
    backToIndustries: string;
    disclaimer: string;
  }
  
  interface IndustryDetailPageProps {
    locale: Locale;
    industry: Industry;
    translations: IndustryDetailTranslations;
  }
  
  export function IndustryDetailPage({
    locale,
    industry,
    translations,
  }: Readonly<IndustryDetailPageProps>) {
    const commonSkills = getLocalizedList(
      industry.commonSkills,
      locale
    );
  
    const workEnvironments = getLocalizedList(
      industry.workEnvironments,
      locale
    );
  
    return (
      <main>
        <section className="border-b border-[var(--border-color)] bg-[var(--background-section)] py-14 sm:py-20 lg:py-24">
          <Container size="wide">
            <nav
              aria-label="Breadcrumb"
              className="text-sm text-[var(--text-muted)]"
            >
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link
                    href="/"
                    className="hover:text-[var(--color-primary)]"
                  >
                    {translations.breadcrumbHome}
                  </Link>
                </li>
  
                <li aria-hidden="true">/</li>
  
                <li>
                  <Link
                    href="/industries"
                    className="hover:text-[var(--color-primary)]"
                  >
                    {translations.breadcrumbIndustries}
                  </Link>
                </li>
  
                <li aria-hidden="true">/</li>
  
                <li
                  aria-current="page"
                  className="text-[var(--text-primary)]"
                >
                  {getLocalizedText(
                    industry.title,
                    locale
                  )}
                </li>
              </ol>
            </nav>
  
            <div className="mt-8 max-w-4xl">
              <Badge variant="primary">
                {getLocalizedText(
                  industry.categoryLabel,
                  locale
                )}
              </Badge>
  
              <Typography
                as="h1"
                variant="heading1"
                className="mt-6 text-balance"
              >
                {getLocalizedText(
                  industry.title,
                  locale
                )}
              </Typography>
  
              <Typography
                variant="bodyLarge"
                tone="secondary"
                className="mt-5 max-w-3xl text-pretty"
              >
                {getLocalizedText(
                  industry.summary,
                  locale
                )}
              </Typography>
  
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink
                  href="/consultation"
                  size="lg"
                >
                  {translations.consultationAction}
                </ButtonLink>
  
                <ButtonLink
                  href="/industries"
                  variant="outline"
                  size="lg"
                >
                  {translations.backToIndustries}
                </ButtonLink>
              </div>
            </div>
          </Container>
        </section>
  
        <Section>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_330px]">
            <div className="space-y-12">
              <section aria-labelledby="industry-overview-title">
                <SectionHeading
                  id="industry-overview-title"
                  icon={Compass}
                  title={translations.overview}
                />
  
                <Typography
                  tone="secondary"
                  className="mt-5 text-lg leading-8"
                >
                  {getLocalizedText(
                    industry.description,
                    locale
                  )}
                </Typography>
              </section>
  
              <section aria-labelledby="industry-career-areas-title">
                <SectionHeading
                  id="industry-career-areas-title"
                  icon={Building2}
                  title={translations.careerAreas}
                />
  
                <div className="mt-6">
                  <IndustryCareerAreas
                    locale={locale}
                    areas={industry.careerAreas}
                  />
                </div>
              </section>
  
              <section aria-labelledby="industry-trends-title">
                <SectionHeading
                  id="industry-trends-title"
                  icon={TrendingUp}
                  title={translations.trends}
                />
  
                <div className="mt-6">
                  <IndustryTrends
                    locale={locale}
                    trends={industry.trends}
                  />
                </div>
              </section>
  
              <section aria-labelledby="industry-skills-title">
                <SectionHeading
                  id="industry-skills-title"
                  icon={Sparkles}
                  title={translations.commonSkills}
                />
  
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {commonSkills.map((skill) => (
                    <div
                      key={skill}
                      className="flex items-start gap-3 rounded-[var(--radius-lg)] border border-[var(--border-color)] bg-white p-4"
                    >
                      <CheckCircle2
                        aria-hidden="true"
                        focusable="false"
                        className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-success)]"
                      />
  
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>
  
            <aside className="space-y-6">
              <Card variant="elevated">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Users
                      aria-hidden="true"
                      focusable="false"
                      className="h-5 w-5 text-[var(--color-primary)]"
                    />
  
                    <Typography
                      as="h2"
                      variant="heading4"
                    >
                      {translations.workEnvironments}
                    </Typography>
                  </div>
                </CardHeader>
  
                <CardContent>
                  <ul className="space-y-3">
                    {workEnvironments.map(
                      (environment) => (
                        <li
                          key={environment}
                          className="flex items-start gap-3"
                        >
                          <MapPin
                            aria-hidden="true"
                            focusable="false"
                            className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary)]"
                          />
  
                          <span>{environment}</span>
                        </li>
                      )
                    )}
                  </ul>
                </CardContent>
              </Card>
  
              <Card
                variant="elevated"
                className="bg-[var(--color-primary)] text-white"
              >
                <CardHeader>
                  <Typography
                    as="h2"
                    variant="heading4"
                    tone="inverse"
                  >
                    {translations.consultationTitle}
                  </Typography>
                </CardHeader>
  
                <CardContent>
                  <Typography
                    tone="inverse"
                    className="text-white/80"
                  >
                    {translations.consultationDescription}
                  </Typography>
                </CardContent>
  
                <div className="mt-6">
                  <ButtonLink
                    href="/consultation"
                    variant="secondary"
                    fullWidth
                  >
                    {translations.consultationAction}
                  </ButtonLink>
                </div>
              </Card>
  
              <ButtonLink
                href="/industries"
                variant="outline"
                fullWidth
              >
                {translations.backToIndustries}
              </ButtonLink>
  
              <Typography
                variant="bodySmall"
                tone="muted"
                className="leading-6"
              >
                {translations.disclaimer}
              </Typography>
            </aside>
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
          <Icon
            aria-hidden="true"
            focusable="false"
            className="h-5 w-5"
          />
        </div>
  
        <Typography
          id={id}
          as="h2"
          variant="heading3"
        >
          {title}
        </Typography>
      </div>
    );
  }