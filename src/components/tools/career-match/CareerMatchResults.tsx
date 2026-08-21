import {
    ArrowRight,
    CircleAlert,
    Compass,
    RefreshCcw,
    SearchCheck,
    Sparkles,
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
  import type { CareerMatchResult } from "@/types/career-match";
  import type { Locale } from "@/types/common";
  
  interface CareerMatchResultsTranslations {
    title: string;
    strongestMatches: string;
    alignment: string;
    whyMatch: string;
    strengths: string;
    recommendations: string;
    cautions: string;
    explorePath: string;
    restart: string;
  }
  
  interface CareerMatchResultsProps {
    locale: Locale;
    result: CareerMatchResult;
    translations:
      CareerMatchResultsTranslations;
    onRestart: () => void;
  }
  
  export function CareerMatchResults({
    locale,
    result,
    translations,
    onRestart,
  }: Readonly<CareerMatchResultsProps>) {
    return (
      <div className="space-y-10">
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
            {result.profileSummary}
          </Typography>
        </div>
  
        <section>
          <Typography
            as="h3"
            variant="heading3"
          >
            {translations.strongestMatches}
          </Typography>
  
          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            {result.matches.map(
              (match, index) => (
                <Card
                  key={match.id}
                  variant="interactive"
                  className="flex h-full flex-col"
                >
                  <CardHeader>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-primary-light)] font-bold text-[var(--color-primary)]">
                        {index + 1}
                      </div>
  
                      <Badge variant="primary">
                        {match.percentage}%{" "}
                        {translations.alignment}
                      </Badge>
                    </div>
  
                    <Typography
                      as="h4"
                      variant="heading4"
                      className="mt-5"
                    >
                      {match.title}
                    </Typography>
                  </CardHeader>
  
                  <CardContent className="flex flex-1 flex-col">
                    <Typography tone="secondary">
                      {match.description}
                    </Typography>
  
                    <div className="mt-5 rounded-[var(--radius-lg)] bg-[var(--background-section)] p-4">
                      <Typography
                        variant="label"
                        tone="muted"
                      >
                        {translations.whyMatch}
                      </Typography>
  
                      <Typography
                        variant="bodySmall"
                        tone="secondary"
                        className="mt-2"
                      >
                        {match.explanation}
                      </Typography>
                    </div>
  
                    <div className="mt-5 h-2 overflow-hidden rounded-full bg-[var(--background-section)]">
                      <div
                        className="h-full rounded-full bg-[var(--color-primary)]"
                        style={{
                          width: `${match.percentage}%`,
                        }}
                      />
                    </div>
  
                    {match.relatedPathSlug ? (
                      <Link
                        href={`/career-paths/${match.relatedPathSlug}`}
                        className={cn(
                          "group mt-5 inline-flex min-h-10",
                          "items-center gap-2",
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
            items={result.commonStrengths}
          />
  
          <ResultList
            icon={SearchCheck}
            title={translations.recommendations}
            items={
              result.explorationRecommendations
            }
            numbered
          />
        </div>
  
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