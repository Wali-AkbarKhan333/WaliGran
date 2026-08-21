import {
    Award,
    BookOpenCheck,
    BriefcaseBusiness,
    Building2,
    CheckCircle2,
    MapPin,
    Route,
    Sparkles,
  } from "lucide-react";
  import { Link } from "@/i18n/navigation";
  import { CareerProgression } from "@/components/careers/CareerProgression";
  import { RelatedCareerPaths } from "@/components/careers/RelatedCareerPaths";
  import { Container } from "@/components/layout/Container";
  import { Section } from "@/components/layout/Section";
  import { Badge } from "@/components/ui/Badge";
  import { ButtonLink } from "@/components/ui/Button";
  import { CareerPathHeroVisual } from "@/components/careers/CareerPathHeroVisual";
  import { RevealOnScroll } from "@/components/common/RevealOnScroll";
  import {
    Card,
    CardContent,
    CardHeader,
  } from "@/components/ui/Card";
  import { Typography } from "@/components/ui/Typography";
  import {
    getLocalizedList,
    getLocalizedText,
  } from "@/lib/localization";
  import { cn } from "@/lib/utils";
  import type { CareerPath } from "@/types/career-path";
  import type { Locale } from "@/types/common";
  
  interface CareerPathDetailTranslations {
    breadcrumbHome: string;
    breadcrumbCareers: string;
    overview: string;
    responsibilities: string;
    skills: string;
    technicalSkills: string;
    professionalSkills: string;
    qualifications: string;
    required: string;
    useful: string;
    certifications: string;
    workEnvironment: string;
    progression: string;
    relatedCareers: string;
    relatedCareerAction: string;
    consultationTitle: string;
    consultationDescription: string;
    consultationAction: string;
    disclaimer: string;
  }
  
  interface CareerPathDetailPageProps {
    locale: Locale;
    careerPath: CareerPath;
    relatedCareerPaths: readonly CareerPath[];
    translations: CareerPathDetailTranslations;
  }
  
  export function CareerPathDetailPage({
    locale,
    careerPath,
    relatedCareerPaths,
    translations,
  }: Readonly<CareerPathDetailPageProps>) {
    const technicalSkills =
      careerPath.skills.filter(
        (skill) => skill.type === "technical"
      );
  
    const professionalSkills =
      careerPath.skills.filter(
        (skill) => skill.type === "professional"
      );
  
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
                  <a
                    href="/"
                    className="hover:text-[var(--color-primary)]"
                  >
                    {translations.breadcrumbHome}
                  </a>
                </li>
  
                <li aria-hidden="true">/</li>
  
                <li>
                  <a
                    href="/career-paths"
                    className="hover:text-[var(--color-primary)]"
                  >
                    {translations.breadcrumbCareers}
                  </a>
                </li>
  
                <li aria-hidden="true">/</li>
  
                <li
                  aria-current="page"
                  className="text-[var(--text-primary)]"
                >
                  {getLocalizedText(
                    careerPath.title,
                    locale
                  )}
                </li>
              </ol>
            </nav>
  
            <div className="mt-6 grid items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(420px,1.1fr)]">
  <div className="max-w-4xl">
    <div className="flex flex-wrap gap-2">
      <Badge variant="primary">
        {getLocalizedText(
          careerPath.careerFamily.name,
          locale
        )}
      </Badge>

      <Badge variant="outline">
        {getLocalizedText(
          careerPath.occupationGroup.name,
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
        careerPath.title,
        locale
      )}
    </Typography>

    <Typography
      variant="bodyLarge"
      tone="secondary"
      className="mt-5 max-w-3xl text-pretty"
    >
      {getLocalizedText(
        careerPath.summary,
        locale
      )}
    </Typography>

    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
      <ButtonLink
        href="/consultation"
        size="lg"
      >
        {
          translations.consultationAction
        }
      </ButtonLink>

      <ButtonLink
        href="/career-paths"
        variant="outline"
        size="lg"
      >
        {
          translations.breadcrumbCareers
        }
      </ButtonLink>
    </div>
  </div>

  <CareerPathHeroVisual
    locale={locale}
  />
</div>
          </Container>
        </section>
  
        <Section>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
            <div className="space-y-12">
           
            <RevealOnScroll>
              <section aria-labelledby="career-overview-title">
                <SectionHeading
                  id="career-overview-title"
                  icon={BookOpenCheck}
                  title={translations.overview}
                />
  
                <Typography
                  tone="secondary"
                  className="mt-5 text-lg leading-8"
                >
                  {getLocalizedText(
                    careerPath.description,
                    locale
                  )}
                </Typography>
              </section>
              </RevealOnScroll>
  
              <RevealOnScroll delay={80}>
              <section aria-labelledby="career-responsibilities-title">
                <SectionHeading
                  id="career-responsibilities-title"
                  icon={CheckCircle2}
                  title={translations.responsibilities}
                />
  
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {getLocalizedList(
                    careerPath.responsibilities,
                    locale
                  ).map((responsibility) => (
                    <li
                      key={responsibility}
                      className="flex items-start gap-3 rounded-[var(--radius-lg)] border border-[var(--border-color)] bg-white p-4"
                    >
                      <CheckCircle2
                        aria-hidden="true"
                        focusable="false"
                        className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-success)]"
                      />
  
                      <span>{responsibility}</span>
                    </li>
                  ))}
                </ul>
              </section>
              </RevealOnScroll>


              <RevealOnScroll delay={120}>
              <section aria-labelledby="career-skills-title">
                <SectionHeading
                  id="career-skills-title"
                  icon={Sparkles}
                  title={translations.skills}
                />
  
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  <SkillGroup
                    title={translations.technicalSkills}
                    skills={technicalSkills.map((skill) =>
                      getLocalizedText(
                        skill.name,
                        locale
                      )
                    )}
                  />
  
                  <SkillGroup
                    title={translations.professionalSkills}
                    skills={professionalSkills.map((skill) =>
                      getLocalizedText(
                        skill.name,
                        locale
                      )
                    )}
                  />
                </div>
              </section>
              </RevealOnScroll>
  
              <RevealOnScroll delay={160}>
              <section aria-labelledby="career-qualifications-title">
                <SectionHeading
                  id="career-qualifications-title"
                  icon={Award}
                  title={translations.qualifications}
                />
  
                <div className="mt-6 space-y-4">
                  {careerPath.qualifications.map(
                    (qualification) => (
                      <Card
                        key={qualification.id}
                        variant="outlined"
                      >
                        <CardHeader>
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <Typography
                              as="h3"
                              variant="heading4"
                            >
                              {getLocalizedText(
                                qualification.name,
                                locale
                              )}
                            </Typography>
  
                            <Badge
                              variant={
                                qualification.required
                                  ? "warning"
                                  : "outline"
                              }
                            >
                              {qualification.required
                                ? translations.required
                                : translations.useful}
                            </Badge>
                          </div>
                        </CardHeader>
  
                        {qualification.description ? (
                          <CardContent>
                            <Typography tone="secondary">
                              {getLocalizedText(
                                qualification.description,
                                locale
                              )}
                            </Typography>
                          </CardContent>
                        ) : null}
                      </Card>
                    )
                  )}
                </div>
              </section>
              </RevealOnScroll>
  
              {careerPath.certifications.length > 0 ? (
                <RevealOnScroll delay={200}>
                <section aria-labelledby="career-certifications-title">
                  <SectionHeading
                    id="career-certifications-title"
                    icon={Award}
                    title={translations.certifications}
                  />
  
                  <div className="mt-6 grid gap-4 md:grid-cols-2">
                    {careerPath.certifications.map(
                      (certification) => (
                        <Card
                          key={certification.id}
                          variant="outlined"
                        >
                          <CardHeader>
                            <Typography
                              as="h3"
                              variant="heading4"
                            >
                              {getLocalizedText(
                                certification.name,
                                locale
                              )}
                            </Typography>
                          </CardHeader>
  
                          {certification.provider ? (
                            <CardContent>
                              <Typography tone="secondary">
                                {getLocalizedText(
                                  certification.provider,
                                  locale
                                )}
                              </Typography>
                            </CardContent>
                          ) : null}
                        </Card>
                      )
                    )}
                  </div>
                </section>
                </RevealOnScroll>
              ) : null}
  
  <RevealOnScroll delay={240}>
              <section aria-labelledby="career-progression-title">
                <SectionHeading
                  id="career-progression-title"
                  icon={Route}
                  title={translations.progression}
                />
  
                <div className="mt-6">
                  <CareerProgression
                    locale={locale}
                    steps={careerPath.progression}
                  />
                </div>
              </section>
              </RevealOnScroll>
  
              <RevealOnScroll delay={280}>
              <section aria-labelledby="related-careers-title">
                <SectionHeading
                  id="related-careers-title"
                  icon={BriefcaseBusiness}
                  title={translations.relatedCareers}
                />
  
                <div className="mt-6">
                  <RelatedCareerPaths
                    locale={locale}
                    careerPaths={relatedCareerPaths}
                    actionLabel={
                      translations.relatedCareerAction
                    }
                  />
                </div>
              </section>
              </RevealOnScroll>
            </div>
  
            <RevealOnScroll delay={120}>
            <aside className="space-y-6">
              <Card variant="elevated">
                <CardHeader>
                  <SectionHeading
                    icon={Building2}
                    title={translations.workEnvironment}
                    headingLevel="h2"
                  />
                </CardHeader>
  
                <CardContent>
                  <ul className="space-y-3">
                    {getLocalizedList(
                      careerPath.workEnvironments,
                      locale
                    ).map((environment) => (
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
                    ))}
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
  
              <Typography
                variant="bodySmall"
                tone="muted"
                className="leading-6"
              >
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
    id?: string;
    title: string;
    icon: typeof Sparkles;
    headingLevel?: "h2" | "h3";
  }
  
  function SectionHeading({
    id,
    title,
    icon: Icon,
    headingLevel = "h2",
  }: Readonly<SectionHeadingProps>) {
    return (
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-primary-light)] text-[var(--color-primary)]">
          <Icon
            aria-hidden="true"
            focusable="false"
            className="h-5 w-5"
          />
        </div>
  
        <Typography
          id={id}
          as={headingLevel}
          variant="heading3"
        >
          {title}
        </Typography>
      </div>
    );
  }
  
  interface SkillGroupProps {
    title: string;
    skills: readonly string[];
  }
  
  function SkillGroup({
    title,
    skills,
  }: Readonly<SkillGroupProps>) {
    return (
      <Card variant="outlined">
        <CardHeader>
          <Typography
            as="h3"
            variant="heading4"
          >
            {title}
          </Typography>
        </CardHeader>
  
        <CardContent>
          <ul className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <li key={skill}>
                <Badge variant="default">
                  {skill}
                </Badge>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    );
  }