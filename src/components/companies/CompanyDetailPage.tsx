import type { LucideIcon } from "lucide-react";
import {
  Building2,
  CheckCircle2,
  CircleAlert,
  Compass,
  ExternalLink,
  MapPin,
  Sparkles,
  UserRoundCheck,
  Users,
} from "lucide-react";

import { CompanyCareerAreas } from "@/components/companies/CompanyCareerAreas";
import { CompanyHiringConsiderations } from "@/components/companies/CompanyHiringConsiderations";
import { RelatedCompanies } from "@/components/companies/RelatedCompanies";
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
import type { Company } from "@/types/company";
import type { Locale } from "@/types/common";

interface CompanyDetailTranslations {
  breadcrumbHome: string;
  breadcrumbCompanies: string;

  overview: string;
  careerAreas: string;
  hiringConsiderations: string;
  commonSkills: string;
  candidateProfiles: string;
  workEnvironments: string;
  relatedCompanies: string;

  founded: string;
  companyWebsite: string;

  relatedCompanyAction: string;
  consultationTitle: string;
  consultationDescription: string;
  consultationAction: string;
  backToCompanies: string;
  disclaimer: string;
}

interface CompanyDetailPageProps {
  locale: Locale;
  company: Company;
  relatedCompanies: readonly Company[];
  headquartersName?: string;
  translations: CompanyDetailTranslations;
}

export function CompanyDetailPage({
  locale,
  company,
  relatedCompanies,
  headquartersName,
  translations,
}: Readonly<CompanyDetailPageProps>) {
  const commonSkills = getLocalizedList(
    company.commonSkills,
    locale
  );

  const candidateProfiles = getLocalizedList(
    company.candidateProfiles,
    locale
  );

  const workEnvironments = getLocalizedList(
    company.workEnvironments,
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
                  href="/companies"
                  className="hover:text-[var(--color-primary)]"
                >
                  {translations.breadcrumbCompanies}
                </Link>
              </li>

              <li aria-hidden="true">/</li>

              <li
                aria-current="page"
                className="text-[var(--text-primary)]"
              >
                {getLocalizedText(
                  company.shortName,
                  locale
                )}
              </li>
            </ol>
          </nav>

          <div className="mt-8 max-w-4xl">
            <div className="flex flex-wrap gap-2">
              <Badge variant="primary">
                {getLocalizedText(
                  company.categoryLabel,
                  locale
                )}
              </Badge>

              <Badge variant="outline">
                {getLocalizedText(
                  company.ownershipLabel,
                  locale
                )}
              </Badge>
            </div>

            <Typography
              as="h1"
              variant="heading1"
              className="mt-6 text-balance"
            >
              {getLocalizedText(
                company.name,
                locale
              )}
            </Typography>

            <Typography
              variant="bodyLarge"
              tone="secondary"
              className="mt-5 max-w-3xl text-pretty"
            >
              {getLocalizedText(
                company.summary,
                locale
              )}
            </Typography>

            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm text-[var(--text-muted)]">
              {headquartersName ? (
                <div className="flex items-center gap-2">
                  <MapPin
                    aria-hidden="true"
                    focusable="false"
                    className="h-4 w-4"
                  />

                  <span>{headquartersName}</span>
                </div>
              ) : null}

              {company.foundedYear ? (
                <div className="flex items-center gap-2">
                  <Building2
                    aria-hidden="true"
                    focusable="false"
                    className="h-4 w-4"
                  />

                  <span>
                    {translations.founded}:{" "}
                    {company.foundedYear}
                  </span>
                </div>
              ) : null}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink
                href="/consultation"
                size="lg"
              >
                {translations.consultationAction}
              </ButtonLink>

              <ButtonLink
               href="/companies"
                variant="outline"
                size="lg"
              >
                {translations.backToCompanies}
              </ButtonLink>

              {company.website ? (
                <a
                  href={company.website}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    "inline-flex min-h-12 items-center justify-center gap-2",
                    "rounded-[var(--radius-md)]",
                    "border border-[var(--border-color)]",
                    "bg-white px-5",
                    "font-semibold text-[var(--text-primary)]",
                    "transition-colors duration-200",
                    "hover:border-[var(--color-primary)]",
                    "hover:text-[var(--color-primary)]",
                    "focus-visible:outline-none",
                    "focus-visible:ring-2",
                    "focus-visible:ring-[var(--color-primary)]",
                    "focus-visible:ring-offset-2"
                  )}
                >
                  <span>
                    {translations.companyWebsite}
                  </span>

                  <ExternalLink
                    aria-hidden="true"
                    focusable="false"
                    className="h-4 w-4"
                  />
                </a>
              ) : null}
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_330px]">
          <div className="space-y-12">
            <section aria-labelledby="company-overview-title">
              <SectionHeading
                id="company-overview-title"
                icon={Compass}
                title={translations.overview}
              />

              <Typography
                tone="secondary"
                className="mt-5 text-lg leading-8"
              >
                {getLocalizedText(
                  company.description,
                  locale
                )}
              </Typography>
            </section>

            <section aria-labelledby="company-career-areas-title">
              <SectionHeading
                id="company-career-areas-title"
                icon={Building2}
                title={translations.careerAreas}
              />

              <div className="mt-6">
                <CompanyCareerAreas
                  locale={locale}
                  areas={company.careerAreas}
                />
              </div>
            </section>

            <section aria-labelledby="company-hiring-title">
              <SectionHeading
                id="company-hiring-title"
                icon={CircleAlert}
                title={
                  translations.hiringConsiderations
                }
              />

              <div className="mt-6">
                <CompanyHiringConsiderations
                  locale={locale}
                  considerations={
                    company.hiringConsiderations
                  }
                />
              </div>
            </section>

            <section aria-labelledby="company-skills-title">
              <SectionHeading
                id="company-skills-title"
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

            <section aria-labelledby="company-candidates-title">
              <SectionHeading
                id="company-candidates-title"
                icon={UserRoundCheck}
                title={
                  translations.candidateProfiles
                }
              />

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {candidateProfiles.map((profile) => (
                  <div
                    key={profile}
                    className="flex items-start gap-3 rounded-[var(--radius-lg)] border border-[var(--border-color)] bg-white p-4"
                  >
                    <CheckCircle2
                      aria-hidden="true"
                      focusable="false"
                      className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary)]"
                    />

                    <span>{profile}</span>
                  </div>
                ))}
              </div>
            </section>

            {relatedCompanies.length > 0 ? (
              <section aria-labelledby="related-companies-title">
                <SectionHeading
                  id="related-companies-title"
                  icon={Building2}
                  title={
                    translations.relatedCompanies
                  }
                />

                <div className="mt-6">
                  <RelatedCompanies
                    locale={locale}
                    companies={relatedCompanies}
                    actionLabel={
                      translations.relatedCompanyAction
                    }
                  />
                </div>
              </section>
            ) : null}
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
                  {
                    translations.consultationDescription
                  }
                </Typography>
              </CardContent>

              <div className="mt-6">
                <ButtonLink
                  href="/consultation"
                  variant="secondary"
                  fullWidth
                >
                  {
                    translations.consultationAction
                  }
                </ButtonLink>
              </div>
            </Card>

            <ButtonLink
              href="/companies"
              variant="outline"
              fullWidth
            >
              {translations.backToCompanies}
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
  icon: LucideIcon;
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