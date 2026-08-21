import {
    ArrowRight,
    CheckCircle2,
    Compass,
    RefreshCcw,
    Sparkles,
    Target,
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
  import type { CareerAdvisorResult } from "@/types/career-advisor";
  import type { Locale } from "@/types/common";
  
  interface CareerAdvisorResultsTranslations {
    title: string;
    description: string;
    strongestDirections: string;
    matchLabel: string;
    strengths: string;
    developmentPriorities: string;
    nextSteps: string;
    explorePath: string;
    restart: string;
  }
  
  interface CareerAdvisorResultsProps {
    locale: Locale;
    result: CareerAdvisorResult;
    translations:
      CareerAdvisorResultsTranslations;
    onRestart: () => void;
  }
  
  export function CareerAdvisorResults({
    locale,
    result,
    translations,
    onRestart,
  }: Readonly<CareerAdvisorResultsProps>) {
    return (
      <div className="space-y-8">
        <div className="rounded-[var(--radius-xl)] bg-[var(--color-primary)] p-6 text-white sm:p-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-lg)] bg-white/15">
            <Compass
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
        </div>
  
        <section>
          <Typography
            as="h3"
            variant="heading3"
          >
            {translations.strongestDirections}
          </Typography>
  
          <div className="mt-5 grid gap-5 lg:grid-cols-3">
            {result.directions.map(
              (direction, index) => (
                <Card
                  key={direction.id}
                  variant="interactive"
                  className="flex h-full flex-col"
                >
                  <CardHeader>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-primary-light)] font-bold text-[var(--color-primary)]">
                        {index + 1}
                      </div>
  
                      <Badge variant="primary">
                        {direction.percentage}%{" "}
                        {translations.matchLabel}
                      </Badge>
                    </div>
  
                    <Typography
                      as="h4"
                      variant="heading4"
                      className="mt-5"
                    >
                      {direction.title}
                    </Typography>
                  </CardHeader>
  
                  <CardContent className="flex flex-1 flex-col">
                    <Typography
                      tone="secondary"
                      className="flex-1"
                    >
                      {direction.description}
                    </Typography>
  
                    <div className="mt-5 h-2 overflow-hidden rounded-full bg-[var(--background-section)]">
                      <div
                        className="h-full rounded-full bg-[var(--color-primary)]"
                        style={{
                          width: `${direction.percentage}%`,
                        }}
                      />
                    </div>
  
                    {direction.relatedPathSlug ? (
                      <Link
                        href={`/career-paths/${direction.relatedPathSlug}`}
                        className={cn(
                          "group mt-5 inline-flex min-h-10",
                          "items-center gap-2",
                          "rounded-[var(--radius-md)]",
                          "font-semibold",
                          "text-[var(--color-primary)]",
                          "focus-visible:outline-none",
                          "focus-visible:ring-2",
                          "focus-visible:ring-[var(--color-primary)]",
                          "focus-visible:ring-offset-2"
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
                  </CardContent>
                </Card>
              )
            )}
          </div>
        </section>
  
        <div className="grid gap-6 lg:grid-cols-2">
          <ResultList
            icon={Sparkles}
            title={translations.strengths}
            items={result.strengths}
          />
  
          <ResultList
            icon={Target}
            title={
              translations.developmentPriorities
            }
            items={
              result.developmentPriorities
            }
          />
        </div>
  
        <ResultList
          icon={CheckCircle2}
          title={translations.nextSteps}
          items={result.nextSteps}
          numbered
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
  
  interface ResultListProps {
    icon: typeof Sparkles;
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