import {
    ArrowRight,
    BookOpenCheck,
    CheckCircle2,
    CircleAlert,
    RefreshCcw,
    Target,
    TrendingUp,
  } from "lucide-react";
  
  import { Badge } from "@/components/ui/Badge";
  import {
    Card,
    CardContent,
    CardHeader,
  } from "@/components/ui/Card";
  import { Typography } from "@/components/ui/Typography";
  import { Link } from "@/i18n/navigation";
  import { cn } from "@/lib/utils";
  import type {
    SkillsGapPlanItem,
    SkillsGapResult,
    SkillsGapSkillResult,
  } from "@/types/skills-gap";
  import type { Locale } from "@/types/common";
  
  interface SkillsGapResultsTranslations {
    title: string;
    readiness: string;
  
    strengths: string;
    developing: string;
    priorityGaps: string;
  
    noStrengths: string;
    noDevelopingSkills: string;
    noPriorityGaps: string;
  
    evidenceLevel: string;
    requiredImportance: string;
  
    recommendations: string;
    developmentPlan: string;
    expectedOutcome: string;
    cautions: string;
  
    explorePath: string;
    restart: string;
  }
  
  interface SkillsGapResultsProps {
    locale: Locale;
    result: SkillsGapResult;
  
    translations:
      SkillsGapResultsTranslations;
  
    onRestart: () => void;
  }
  
  export function SkillsGapResults({
    result,
    translations,
    onRestart,
  }: Readonly<SkillsGapResultsProps>) {
    return (
      <div className="space-y-10">
        <div className="rounded-[var(--radius-xl)] bg-[var(--color-primary)] p-6 text-white sm:p-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-lg)] bg-white/15">
            <Target
              aria-hidden="true"
              focusable="false"
              className="h-6 w-6"
            />
          </div>
  
          <Typography
            as="h2"
            variant="heading2"
            tone="inverse"
            className="mt-5"
          >
            {translations.title}
          </Typography>
  
          <Typography
            tone="inverse"
            className="mt-4 max-w-3xl text-white/85"
          >
            {result.summary}
          </Typography>
  
          <div className="mt-7 max-w-xl">
            <div className="flex items-center justify-between gap-4 text-sm font-semibold">
              <span>
                {translations.readiness}
              </span>
  
              <span>
                {result.readinessPercentage}%
              </span>
            </div>
  
            <div className="mt-3 h-3 overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-white"
                style={{
                  width:
                    `${result.readinessPercentage}%`,
                }}
              />
            </div>
          </div>
  
          {result.relatedPathSlug ? (
            <Link
              href={`/career-paths/${result.relatedPathSlug}`}
              className={cn(
                "group mt-7 inline-flex min-h-11",
                "items-center gap-2",
                "rounded-[var(--radius-md)]",
                "bg-white px-5",
                "font-semibold",
                "text-[var(--color-primary)]",
                "focus-visible:outline-none",
                "focus-visible:ring-2",
                "focus-visible:ring-white",
                "focus-visible:ring-offset-2",
                "focus-visible:ring-offset-[var(--color-primary)]"
              )}
            >
              <span>
                {translations.explorePath}
              </span>
  
              <ArrowRight
                aria-hidden="true"
                focusable="false"
                className={cn(
                  "h-4 w-4",
                  "transition-transform",
                  "group-hover:translate-x-1",
                  "rtl:rotate-180",
                  "rtl:group-hover:-translate-x-1"
                )}
              />
            </Link>
          ) : null}
        </div>
  
        <div className="grid gap-6 lg:grid-cols-3">
          <SkillGroup
            icon={CheckCircle2}
            title={translations.strengths}
            items={result.strengths}
            emptyMessage={
              translations.noStrengths
            }
            translations={translations}
          />
  
          <SkillGroup
            icon={TrendingUp}
            title={translations.developing}
            items={result.developingSkills}
            emptyMessage={
              translations.noDevelopingSkills
            }
            translations={translations}
          />
  
          <SkillGroup
            icon={CircleAlert}
            title={translations.priorityGaps}
            items={result.priorityGaps}
            emptyMessage={
              translations.noPriorityGaps
            }
            translations={translations}
          />
        </div>
  
        <ResultList
          icon={BookOpenCheck}
          title={translations.recommendations}
          items={result.recommendations}
          numbered
        />
  
        <section>
          <Typography
            as="h3"
            variant="heading3"
          >
            {translations.developmentPlan}
          </Typography>
  
          <div className="mt-6 space-y-5">
            {result.developmentPlan.map(
              (item, index) => (
                <PlanCard
                  key={item.weekRange}
                  item={item}
                  number={index + 1}
                  expectedOutcomeLabel={
                    translations.expectedOutcome
                  }
                />
              )
            )}
          </div>
        </section>
  
        <ResultList
          icon={CircleAlert}
          title={translations.cautions}
          items={result.cautions}
        />
  
        <button
          type="button"
          onClick={onRestart}
          className={cn(
            "inline-flex min-h-11 items-center justify-center gap-2",
            "rounded-[var(--radius-md)]",
            "border border-[var(--border-color)]",
            "bg-white px-5",
            "font-semibold text-[var(--text-primary)]",
            "transition-colors",
            "hover:border-[var(--color-primary)]",
            "hover:text-[var(--color-primary)]",
            "focus-visible:outline-none",
            "focus-visible:ring-2",
            "focus-visible:ring-[var(--color-primary)]",
            "focus-visible:ring-offset-2"
          )}
        >
          <RefreshCcw
            aria-hidden="true"
            focusable="false"
            className="h-4 w-4"
          />
  
          <span>{translations.restart}</span>
        </button>
      </div>
    );
  }
  
  interface SkillGroupProps {
    icon: typeof CheckCircle2;
    title: string;
    items: readonly SkillsGapSkillResult[];
    emptyMessage: string;
  
    translations: {
      evidenceLevel: string;
      requiredImportance: string;
    };
  }
  
  function SkillGroup({
    icon: Icon,
    title,
    items,
    emptyMessage,
    translations,
  }: Readonly<SkillGroupProps>) {
    return (
      <Card variant="elevated">
        <CardHeader>
          <div className="flex items-center gap-3">
            <Icon
              aria-hidden="true"
              focusable="false"
              className="h-5 w-5 text-[var(--color-primary)]"
            />
  
            <Typography
              as="h3"
              variant="heading4"
            >
              {title}
            </Typography>
          </div>
        </CardHeader>
  
        <CardContent>
          {items.length > 0 ? (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.skill}
                  className="rounded-[var(--radius-md)] bg-[var(--background-section)] p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-semibold">
                      {item.title}
                    </span>
  
                    <Badge variant="outline">
                      {item.currentScore}/4
                    </Badge>
                  </div>
  
                  <div className="mt-3 text-xs text-[var(--text-muted)]">
                    {translations.evidenceLevel}:{" "}
                    {item.currentScore}/4
                  </div>
  
                  <div className="mt-1 text-xs text-[var(--text-muted)]">
                    {
                      translations.requiredImportance
                    }
                    : {item.requiredWeight}/5
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <Typography
              variant="bodySmall"
              tone="muted"
            >
              {emptyMessage}
            </Typography>
          )}
        </CardContent>
      </Card>
    );
  }
  
  interface ResultListProps {
    icon: typeof CheckCircle2;
    title: string;
    items: readonly string[];
    numbered?: boolean;
  }
  
  function ResultList({
    icon: Icon,
    title,
    items,
    numbered = false,
  }: Readonly<ResultListProps>) {
    return (
      <Card variant="elevated">
        <CardHeader>
          <div className="flex items-center gap-3">
            <Icon
              aria-hidden="true"
              focusable="false"
              className="h-5 w-5 text-[var(--color-primary)]"
            />
  
            <Typography
              as="h3"
              variant="heading4"
            >
              {title}
            </Typography>
          </div>
        </CardHeader>
  
        <CardContent>
          <ol className="space-y-3">
            {items.map((item, index) => (
              <li
                key={item}
                className="flex items-start gap-3"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-light)] text-xs font-bold text-[var(--color-primary)]">
                  {numbered ? index + 1 : "✓"}
                </span>
  
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </CardContent>
      </Card>
    );
  }
  
  interface PlanCardProps {
    item: SkillsGapPlanItem;
    number: number;
    expectedOutcomeLabel: string;
  }
  
  function PlanCard({
    item,
    number,
    expectedOutcomeLabel,
  }: Readonly<PlanCardProps>) {
    return (
      <Card variant="interactive">
        <CardHeader>
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-primary-light)] font-bold text-[var(--color-primary)]">
              {number}
            </div>
  
            <div>
              <Badge variant="outline">
                {item.weekRange}
              </Badge>
  
              <Typography
                as="h4"
                variant="heading4"
                className="mt-3"
              >
                {item.title}
              </Typography>
            </div>
          </div>
        </CardHeader>
  
        <CardContent>
          <ul className="space-y-3">
            {item.activities.map(
              (activity) => (
                <li
                  key={activity}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    focusable="false"
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary)]"
                  />
  
                  <span>{activity}</span>
                </li>
              )
            )}
          </ul>
  
          <div className="mt-5 rounded-[var(--radius-md)] bg-[var(--background-section)] p-4">
            <Typography
              variant="label"
              tone="muted"
            >
              {expectedOutcomeLabel}
            </Typography>
  
            <Typography
              tone="secondary"
              className="mt-2"
            >
              {item.outcome}
            </Typography>
          </div>
        </CardContent>
      </Card>
    );
  }