import type { LucideIcon } from "lucide-react";
import {
  CheckCircle2,
  CircleAlert,
  Compass,
  MapPin,
  Sparkles,
  Users,
} from "lucide-react";

import { CityCareerAreas } from "@/components/cities/CityCareerAreas";
import { CityConsiderations } from "@/components/cities/CityConsiderations";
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
import type { City } from "@/types/city";
import type { Locale } from "@/types/common";

interface CityDetailTranslations {
  breadcrumbHome: string;
  breadcrumbCities: string;
  overview: string;
  careerAreas: string;
  considerations: string;
  commonSkills: string;
  workEnvironments: string;
  consultationTitle: string;
  consultationDescription: string;
  consultationAction: string;
  backToCities: string;
  disclaimer: string;
}

interface CityDetailPageProps {
  locale: Locale;
  city: City;
  translations: CityDetailTranslations;
}

export function CityDetailPage({
  locale,
  city,
  translations,
}: Readonly<CityDetailPageProps>) {
  const commonSkills = getLocalizedList(
    city.commonSkills,
    locale
  );

  const workEnvironments = getLocalizedList(
    city.workEnvironments,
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
                  href="/cities"
                  className="hover:text-[var(--color-primary)]"
                >
                  {translations.breadcrumbCities}
                </Link>
              </li>

              <li aria-hidden="true">/</li>

              <li
                aria-current="page"
                className="text-[var(--text-primary)]"
              >
                {getLocalizedText(
                  city.shortTitle,
                  locale
                )}
              </li>
            </ol>
          </nav>

          <div className="mt-8 max-w-4xl">
            <div className="flex flex-wrap gap-2">
              <Badge variant="primary">
                {getLocalizedText(
                  city.regionLabel,
                  locale
                )}
              </Badge>

              <Badge variant="outline">
                {getLocalizedText(
                  city.shortTitle,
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
                city.title,
                locale
              )}
            </Typography>

            <Typography
              variant="bodyLarge"
              tone="secondary"
              className="mt-5 max-w-3xl text-pretty"
            >
              {getLocalizedText(
                city.summary,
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
                href="/cities"
                variant="outline"
                size="lg"
              >
                {translations.backToCities}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_330px]">
          <div className="space-y-12">
            <section aria-labelledby="city-overview-title">
              <SectionHeading
                id="city-overview-title"
                icon={Compass}
                title={translations.overview}
              />

              <Typography
                tone="secondary"
                className="mt-5 text-lg leading-8"
              >
                {getLocalizedText(
                  city.description,
                  locale
                )}
              </Typography>
            </section>

            <section aria-labelledby="city-career-areas-title">
              <SectionHeading
                id="city-career-areas-title"
                icon={MapPin}
                title={translations.careerAreas}
              />

              <div className="mt-6">
                <CityCareerAreas
                  locale={locale}
                  areas={city.careerAreas}
                />
              </div>
            </section>

            <section aria-labelledby="city-considerations-title">
              <SectionHeading
                id="city-considerations-title"
                icon={CircleAlert}
                title={
                  translations.considerations
                }
              />

              <div className="mt-6">
                <CityConsiderations
                  locale={locale}
                  considerations={
                    city.considerations
                  }
                />
              </div>
            </section>

            <section aria-labelledby="city-skills-title">
              <SectionHeading
                id="city-skills-title"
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
                    {
                      translations.workEnvironments
                    }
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
              href="/cities"
              variant="outline"
              fullWidth
            >
              {translations.backToCities}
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