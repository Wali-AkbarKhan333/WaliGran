import {
  BookOpen,
  BriefcaseBusiness,
  Building2,
  Compass,
  FileUser,
  GraduationCap,
  Map,
  MessageSquareText,
  Rocket,
  School,
  Search,
  SearchCheck,
  Sparkles,
  Target,
} from "lucide-react";
import { getTranslations } from "next-intl/server";

import { AudienceCard } from "@/components/home/AudienceCard";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { SolutionCard } from "@/components/home/SolutionCard";
import { Section } from "@/components/layout/Section";
import { ButtonLink } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/Card";
import { Typography } from "@/components/ui/Typography";
import { HomeStats } from "@/components/home/HomeStats";
import { HomeTrust } from "@/components/home/HomeTrust";
import { FeaturedCareerPaths } from "@/components/home/FeaturedCareerPaths";
import { FeaturedResources } from "@/components/home/FeaturedResources";
import { HomeTestimonials } from "@/components/home/HomeTestimonials";
import { HomeNewsletter } from "@/components/home/HomeNewsletter";
import {
  careerPathRepository,
  resourceRepository,
  solutionRepository,
} from "@/data/repositories";
import { getLocalizedText, normalizeLocale } from "@/lib/localization";
import {
  HomeQuickLinks,
  type HomeQuickLinkKey,
} from "@/components/home/HomeQuickLinks";
import type { SolutionCategory } from "@/types/solution";

interface HomepageProps {
  locale: string;
}

const audienceItems = [
  {
    key: "students",
    icon: GraduationCap,
  },
  {
    key: "graduates",
    icon: Rocket,
  },
  {
    key: "professionals",
    icon: BriefcaseBusiness,
  },
] as const;

const solutionCategoryIcons: Record<SolutionCategory, typeof Compass> = {
  "career-strategy": Compass,
  "professional-branding": FileUser,
  "job-search": SearchCheck,
  "interview-preparation": MessageSquareText,
  "academic-support": GraduationCap,
};
const processItems = [
  {
    key: "discover",
    icon: Search,
  },
  {
    key: "prepare",
    icon: Sparkles,
  },
  {
    key: "grow",
    icon: Rocket,
  },
] as const;

const quickLinkKeys: readonly HomeQuickLinkKey[] = [
  "consultation",
  "cvWriting",
  "coverLetter",
  "linkedinOptimization",
  "jobInternshipSearch",
  "applicationSupport",
  "skillsGap",
  "interviewPreparation",
  "careerMatch",
  "fypGuidance",
];
const platformItems = [
  {
    key: "careerPaths",
    href: "/career-paths",
    icon: Map,
  },
  {
    key: "universities",
    href: "/universities",
    icon: School,
  },
  {
    key: "companies",
    href: "/companies",
    icon: Building2,
  },
  {
    key: "resources",
    href: "/resources",
    icon: BookOpen,
  },
] as const;



export async function Homepage({ locale }: Readonly<HomepageProps>) {
  const currentLocale = normalizeLocale(locale);
  const t = await getTranslations("Home");

  const featuredCareerPaths = await careerPathRepository.getFeatured(3);

  const featuredSolutions = await solutionRepository.getFeatured(3);

  const featuredResources = await resourceRepository.getFeatured(3);

  const trustItems = [
    t("hero.trust.bilingual"),
    t("hero.trust.personalized"),
    t("hero.trust.practical"),
  ];
  const featuredCareerPathItems = featuredCareerPaths.map((careerPath) => ({
    id: careerPath.id,
    slug: careerPath.slug,

    title: getLocalizedText(careerPath.title, currentLocale),

    description: getLocalizedText(careerPath.summary, currentLocale),

    category: getLocalizedText(careerPath.careerFamily.name, currentLocale),

    demand: getCareerDemandLabel(careerPath.slug, t),

    skills: careerPath.skills
      .slice(0, 3)
      .map((skill) => getLocalizedText(skill.name, currentLocale)),
  }));

  const featuredSolutionItems = featuredSolutions.map((solution) => ({
    id: solution.id,
    slug: solution.slug,

    title: getLocalizedText(solution.shortTitle, currentLocale),

    description: getLocalizedText(solution.summary, currentLocale),

    category: getLocalizedText(solution.categoryLabel, currentLocale),

    icon: solutionCategoryIcons[solution.category] ?? Compass,
  }));

  const featuredResourceItems = featuredResources.map((resource) => ({
    id: resource.id,
    slug: resource.slug,

    title: getLocalizedText(resource.title, currentLocale),

    description: getLocalizedText(resource.summary, currentLocale),

    category: getLocalizedText(resource.categoryLabel, currentLocale),

    format: resource.format,

    readTime: t("resources.readTime", {
      minutes: resource.readingTimeMinutes,
    }),
  }));

  const quickLinkItems = Object.fromEntries(
    quickLinkKeys.map((key) => [
      key,
      {
        title: t(
          `quickLinks.items.${key}.title`
        ),
        description: t(
          `quickLinks.items.${key}.description`
        ),
      },
    ])
  ) as Record<
    HomeQuickLinkKey,
    {
      title: string;
      description: string;
    }
  >;

  return (
    <main>
<HomeHero
  eyebrow={t("hero.eyebrow")}
  headlines={[
    t("hero.headlines.first"),
    t("hero.headlines.second"),
    t("hero.headlines.third"),
  ]}
  description={t(
    "hero.description"
  )}
  primaryAction={t(
    "hero.primaryAction"
  )}
  secondaryAction={t(
    "hero.secondaryAction"
  )}
  trustItems={trustItems}
/>

<HomeQuickLinks
  eyebrow={t("quickLinks.eyebrow")}
  title={t("quickLinks.title")}
  description={t(
    "quickLinks.description"
  )}
  items={quickLinkItems}
/>

      

      <HomeStats
        title={t("stats.title")}
        description={t("stats.description")}
        items={[
          {
            value: t("stats.items.guidance.value"),
            label: t("stats.items.guidance.label"),
          },
          {
            value: t("stats.items.bilingual.value"),
            label: t("stats.items.bilingual.label"),
          },
          {
            value: t("stats.items.resources.value"),
            label: t("stats.items.resources.label"),
          },
          {
            value: t("stats.items.support.value"),
            label: t("stats.items.support.label"),
          },
        ]}
      />
      <Section aria-labelledby="audience-title" background="muted">
        <HomeSectionHeader
          eyebrow={t("audience.eyebrow")}
          title={t("audience.title")}
          description={t("audience.description")}
          align="center"
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {audienceItems.map((item) => (
            <AudienceCard
              key={item.key}
              icon={item.icon}
              title={t(`audience.items.${item.key}.title`)}
              description={t(`audience.items.${item.key}.description`)}
            />
          ))}
        </div>
      </Section>

      <Section aria-labelledby="solutions-title">
        <HomeSectionHeader
          eyebrow={t("solutions.eyebrow")}
          title={t("solutions.title")}
          description={t("solutions.description")}
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {featuredSolutionItems.map((solution, index) => (
            <SolutionCard
              key={solution.id}
              icon={solution.icon}
              number={index + 1}
              title={solution.title}
              description={solution.description}
              category={solution.category}
              actionLabel={t("solutions.viewAction")}
              href={`/solutions/${solution.slug}`}
            />
          ))}
        </div>

        <div className="mt-8">
          <ButtonLink href="/solutions" variant="outline">
            {t("solutions.allAction")}
          </ButtonLink>
        </div>
      </Section>

      <Section aria-labelledby="process-title" background="dark">
        <HomeSectionHeader
          eyebrow={t("process.eyebrow")}
          title={t("process.title")}
          description={t("process.description")}
          inverse
        />

        <ol className="mt-12 grid gap-8 md:grid-cols-3">
          {processItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <li key={item.key} className={cnProcessItem(index)}>
                <div className="flex items-center justify-between gap-4">
                  <div className={cnProcessIcon()}>
                    <Icon
                      aria-hidden="true"
                      className="h-6 w-6"
                      strokeWidth={1.8}
                    />
                  </div>

                  <span className="text-sm font-bold text-white/50">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <Typography
                  as="h3"
                  variant="heading4"
                  tone="inverse"
                  className="mt-6"
                >
                  {t(`process.steps.${item.key}.title`)}
                </Typography>

                <Typography tone="inverse" className="mt-3 text-white/70">
                  {t(`process.steps.${item.key}.description`)}
                </Typography>
              </li>
            );
          })}
        </ol>
      </Section>

      <Section aria-labelledby="platform-title" background="muted">
        <HomeSectionHeader
          eyebrow={t("platform.eyebrow")}
          title={t("platform.title")}
          description={t("platform.description")}
          align="center"
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {platformItems.map((item) => {
            const Icon = item.icon;

        

            return (
              <Card
                key={item.key}
                variant="interactive"
                className="group flex h-full flex-col"
              >
                <CardHeader>
                  <div className={cnPlatformIcon()}>
                    <Icon
                      aria-hidden="true"
                      className="h-6 w-6"
                      strokeWidth={1.8}
                    />
                  </div>

                  <Typography as="h3" variant="heading4" className="mt-5">
                    {t(`platform.items.${item.key}.title`)}
                  </Typography>
                </CardHeader>

                <CardContent className="flex-1">
                  <Typography tone="secondary">
                    {t(`platform.items.${item.key}.description`)}
                  </Typography>
                </CardContent>

                <CardFooter>
                  <ButtonLink href={item.href} variant="ghost" size="sm">
                    {t("platform.exploreAction")}
                  </ButtonLink>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </Section>
      <FeaturedCareerPaths
        eyebrow={t("featuredPaths.eyebrow")}
        title={t("featuredPaths.title")}
        description={t("featuredPaths.description")}
        demandLabel={t("featuredPaths.labels.demand")}
        skillsLabel={t("featuredPaths.labels.skills")}
        actionLabel={t("featuredPaths.actions.view")}
        allPathsAction={t("featuredPaths.actions.viewAll")}
        items={featuredCareerPathItems}
      />
      <FeaturedResources
        eyebrow={t("resources.eyebrow")}
        title={t("resources.title")}
        description={t("resources.description")}
        action={t("resources.actions.read")}
        viewAll={t("resources.actions.viewAll")}
        resources={featuredResourceItems}
      />

      <HomeTestimonials
        eyebrow={t("testimonials.eyebrow")}
        title={t("testimonials.title")}
        description={t("testimonials.description")}
        ratingLabel={t("testimonials.ratingLabel")}
        testimonials={[
          {
            quote: t("testimonials.items.graduate.quote"),
            name: t("testimonials.items.graduate.name"),
            role: t("testimonials.items.graduate.role"),
            result: t("testimonials.items.graduate.result"),
          },
          {
            quote: t("testimonials.items.professional.quote"),
            name: t("testimonials.items.professional.name"),
            role: t("testimonials.items.professional.role"),
            result: t("testimonials.items.professional.result"),
          },
          {
            quote: t("testimonials.items.careerChanger.quote"),
            name: t("testimonials.items.careerChanger.name"),
            role: t("testimonials.items.careerChanger.role"),
            result: t("testimonials.items.careerChanger.result"),
          },
        ]}
        metrics={[
          {
            value: t("testimonials.metrics.interviews.value"),
            label: t("testimonials.metrics.interviews.label"),
          },
          {
            value: t("testimonials.metrics.learners.value"),
            label: t("testimonials.metrics.learners.label"),
          },
          {
            value: t("testimonials.metrics.confidence.value"),
            label: t("testimonials.metrics.confidence.label"),
          },
        ]}
      />

      <HomeNewsletter
         locale={currentLocale}
         eyebrow={t("newsletter.eyebrow")}
        title={t("newsletter.title")}
        description={t("newsletter.description")}
        emailLabel={t("newsletter.form.emailLabel")}
        emailPlaceholder={t("newsletter.form.emailPlaceholder")}
        submitLabel={t("newsletter.form.submit")}
        submittingLabel={t("newsletter.form.submitting")}
        successTitle={t("newsletter.success.title")}
        successDescription={t("newsletter.success.description")}
        invalidEmailMessage={t("newsletter.validation.invalidEmail")}
        privacyMessage={t("newsletter.privacy")}
      />
      <HomeTrust
        eyebrow={t("trust.eyebrow")}
        title={t("trust.title")}
        description={t("trust.description")}
        items={[
          {
            title: t("trust.items.guidance.title"),
            description: t("trust.items.guidance.description"),
          },
          {
            title: t("trust.items.quality.title"),
            description: t("trust.items.quality.description"),
          },
          {
            title: t("trust.items.bilingual.title"),
            description: t("trust.items.bilingual.description"),
          },
          {
            title: t("trust.items.practical.title"),
            description: t("trust.items.practical.description"),
          },
        ]}
      />

      <Section
        aria-labelledby="final-cta-title"
        background="primary"
        spacing="lg"
      >
        <div className="mx-auto max-w-3xl text-center">
          <div
            aria-hidden="true"
            className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/15"
          >
            <Compass className="h-7 w-7 text-white" />
          </div>

          <Typography
            as="h2"
            id="final-cta-title"
            variant="heading1"
            tone="inverse"
            className="mt-6"
          >
            {t("finalCta.title")}
          </Typography>

          <Typography
            variant="bodyLarge"
            tone="inverse"
            className="mt-5 text-white/85"
          >
            {t("finalCta.description")}
          </Typography>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/consultation" variant="secondary" size="lg">
              {t("finalCta.primaryAction")}
            </ButtonLink>

            <ButtonLink
              href="/career-paths"
              variant="outline"
              size="lg"
              className="border-white/50 text-white hover:bg-white/10"
            >
              {t("finalCta.secondaryAction")}
            </ButtonLink>
          </div>
        </div>
      </Section>
    </main>
  );
}

function cnProcessItem(index: number) {
  return [
    "relative rounded-[var(--radius-lg)]",
    "border border-white/15",
    "bg-white/5 p-6",
    "backdrop-blur-sm",
    "transition-colors duration-200",
    "hover:bg-white/10",
    index < processItems.length - 1
      ? "md:after:absolute md:after:top-1/2 md:after:-end-8 md:after:h-px md:after:w-8 md:after:bg-white/20"
      : "",
  ].join(" ");
}

function cnProcessIcon() {
  return [
    "flex h-12 w-12 items-center justify-center",
    "rounded-[var(--radius-lg)]",
    "bg-white/10 text-white",
  ].join(" ");
}

function cnPlatformIcon() {
  return [
    "flex h-12 w-12 items-center justify-center",
    "rounded-[var(--radius-lg)]",
    "bg-[var(--color-primary-light)]",
    "text-[var(--color-primary)]",
    "transition-colors duration-200",
    "group-hover:bg-[var(--color-primary)]",
    "group-hover:text-white",
  ].join(" ");
}
type HomeTranslator = Awaited<ReturnType<typeof getTranslations>>;

function getCareerDemandLabel(slug: string, t: HomeTranslator): string {
  const demandKeys: Record<
    string,
    | "featuredPaths.demand.strong"
    | "featuredPaths.demand.growing"
    | "featuredPaths.demand.high"
  > = {
    "software-engineer": "featuredPaths.demand.strong",

    "data-analyst": "featuredPaths.demand.growing",

    "cybersecurity-specialist": "featuredPaths.demand.high",
  };

  const key = demandKeys[slug] ?? "featuredPaths.demand.growing";

  return t(key);
}
