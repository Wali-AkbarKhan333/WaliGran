import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  CheckCircle2,
  CircleAlert,
  Compass,
  ExternalLink,
  GraduationCap,
  MapPin,
  Sparkles,
  Users,
} from "lucide-react";

import { RelatedUniversities } from "@/components/universities/RelatedUniversities";
import { UniversityCareerConsiderations } from "@/components/universities/UniversityCareerConsiderations";
import { UniversityProgramAreas } from "@/components/universities/UniversityProgramAreas";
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
import type { University } from "@/types/university";

interface UniversityDetailTranslations {
  breadcrumbHome: string;
  breadcrumbUniversities: string;

  overview: string;
  programAreas: string;
  careerConsiderations: string;
  developedSkills: string;
  graduateOpportunities: string;
  studentEnvironments: string;
  relatedUniversities: string;

  founded: string;
  universityWebsite: string;

  relatedUniversityAction: string;
  consultationTitle: string;
  consultationDescription: string;
  consultationAction: string;
  backToUniversities: string;
  disclaimer: string;
}

interface UniversityDetailPageProps {
  locale: Locale;
  university: University;
  relatedUniversities: readonly University[];
  cityName?: string;
  translations: UniversityDetailTranslations;
}

export function UniversityDetailPage({
  locale,
  university,
  relatedUniversities,
  cityName,
  translations,
}: Readonly<UniversityDetailPageProps>) {
  const developedSkills = getLocalizedList(
    university.developedSkills,
    locale
  );

  const graduateOpportunities = getLocalizedList(
    university.graduateOpportunities,
    locale
  );

  const studentEnvironments = getLocalizedList(
    university.studentEnvironments,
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
                  href="/universities"
                  className="hover:text-[var(--color-primary)]"
                >
                  {
                    translations.breadcrumbUniversities
                  }
                </Link>
              </li>

              <li aria-hidden="true">/</li>

              <li
                aria-current="page"
                className="text-[var(--text-primary)]"
              >
                {getLocalizedText(
                  university.shortName,
                  locale
                )}
              </li>
            </ol>
          </nav>

          <div className="mt-8 max-w-4xl">
            <div className="flex flex-wrap gap-2">
              <Badge variant="primary">
                {getLocalizedText(
                  university.categoryLabel,
                  locale
                )}
              </Badge>

              <Badge variant="outline">
                {getLocalizedText(
                  university.ownershipLabel,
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
                university.name,
                locale
              )}
            </Typography>

            <Typography
              variant="bodyLarge"
              tone="secondary"
              className="mt-5 max-w-3xl text-pretty"
            >
              {getLocalizedText(
                university.summary,
                locale
              )}
            </Typography>

            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm text-[var(--text-muted)]">
              {cityName ? (
                <div className="flex items-center gap-2">
                  <MapPin
                    aria-hidden="true"
                    focusable="false"
                    className="h-4 w-4"
                  />

                  <span>{cityName}</span>
                </div>
              ) : null}

              {university.foundedYear ? (
                <div className="flex items-center gap-2">
                  <GraduationCap
                    aria-hidden="true"
                    focusable="false"
                    className="h-4 w-4"
                  />

                  <span>
                    {translations.founded}:{" "}
                    {university.foundedYear}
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
                href="/universities"
                variant="outline"
                size="lg"
              >
                {translations.backToUniversities}
              </ButtonLink>

              {university.website ? (
                <a
                  href={university.website}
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
                    {translations.universityWebsite}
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
            <section aria-labelledby="university-overview-title">
              <SectionHeading
                id="university-overview-title"
                icon={Compass}
                title={translations.overview}
              />

              <Typography
                tone="secondary"
                className="mt-5 text-lg leading-8"
              >
                {getLocalizedText(
                  university.description,
                  locale
                )}
              </Typography>
            </section>

            <section aria-labelledby="university-program-areas-title">
              <SectionHeading
                id="university-program-areas-title"
                icon={BookOpen}
                title={translations.programAreas}
              />

              <div className="mt-6">
                <UniversityProgramAreas
                  locale={locale}
                  areas={university.programAreas}
                />
              </div>
            </section>

            <section aria-labelledby="university-career-considerations-title">
              <SectionHeading
                id="university-career-considerations-title"
                icon={CircleAlert}
                title={
                  translations.careerConsiderations
                }
              />

              <div className="mt-6">
                <UniversityCareerConsiderations
                  locale={locale}
                  considerations={
                    university.careerConsiderations
                  }
                />
              </div>
            </section>

            <section aria-labelledby="university-skills-title">
              <SectionHeading
                id="university-skills-title"
                icon={Sparkles}
                title={translations.developedSkills}
              />

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {developedSkills.map((skill) => (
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

            <section aria-labelledby="university-opportunities-title">
              <SectionHeading
                id="university-opportunities-title"
                icon={GraduationCap}
                title={
                  translations.graduateOpportunities
                }
              />

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {graduateOpportunities.map(
                  (opportunity) => (
                    <div
                      key={opportunity}
                      className="flex items-start gap-3 rounded-[var(--radius-lg)] border border-[var(--border-color)] bg-white p-4"
                    >
                      <CheckCircle2
                        aria-hidden="true"
                        focusable="false"
                        className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary)]"
                      />

                      <span>{opportunity}</span>
                    </div>
                  )
                )}
              </div>
            </section>

            {relatedUniversities.length > 0 ? (
              <section aria-labelledby="related-universities-title">
                <SectionHeading
                  id="related-universities-title"
                  icon={GraduationCap}
                  title={
                    translations.relatedUniversities
                  }
                />

                <div className="mt-6">
                  <RelatedUniversities
                    locale={locale}
                    universities={
                      relatedUniversities
                    }
                    actionLabel={
                      translations.relatedUniversityAction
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
                    {
                      translations.studentEnvironments
                    }
                  </Typography>
                </div>
              </CardHeader>

              <CardContent>
                <ul className="space-y-3">
                  {studentEnvironments.map(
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
             href="/universities"
              variant="outline"
              fullWidth
            >
              {translations.backToUniversities}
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