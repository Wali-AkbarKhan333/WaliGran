"use client";

import {
  CheckCircle2,
  RefreshCcw,
  Target,
  TrendingUp,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/Card";
import { Typography } from "@/components/ui/Typography";
import { cn } from "@/lib/utils";
import type {
  InterviewCoachSessionResult,
} from "@/types/interview-coach";

export interface InterviewCoachSummaryTranslations {
  title: string;
  averageScore: string;
  strongestArea: string;
  developmentPriority: string;

  strengths: string;
  improvements: string;
  nextSteps: string;

  answerReview: string;
  question: string;
  score: string;

  restart: string;
}

interface InterviewCoachSummaryProps {
  result:
    InterviewCoachSessionResult;

  translations:
    InterviewCoachSummaryTranslations;

  onRestart: () => void;
}

export function InterviewCoachSummary({
  result,
  translations,
  onRestart,
}: Readonly<InterviewCoachSummaryProps>) {
  return (
    <div className="space-y-10">
      <div className="rounded-[var(--radius-xl)] bg-[var(--color-primary)] p-6 text-white sm:p-8">
        <Typography
          as="h2"
          variant="heading2"
          tone="inverse"
        >
          {translations.title}
        </Typography>

        <div className="mt-7 grid gap-4 md:grid-cols-3">
          <SummaryMetric
            label={
              translations.averageScore
            }
            value={`${result.averageScore}/100`}
          />

          <SummaryMetric
            label={
              translations.strongestArea
            }
            value={result.strongestArea}
          />

          <SummaryMetric
            label={
              translations
                .developmentPriority
            }
            value={
              result.developmentPriority
            }
          />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ResultList
          icon={CheckCircle2}
          title={translations.strengths}
          items={result.strengths}
        />

        <ResultList
          icon={TrendingUp}
          title={translations.improvements}
          items={result.improvements}
        />
      </div>

      <ResultList
        icon={Target}
        title={translations.nextSteps}
        items={result.nextSteps}
        numbered
      />

      <section>
        <Typography
          as="h3"
          variant="heading3"
        >
          {translations.answerReview}
        </Typography>

        <div className="mt-6 space-y-5">
          {result.completedAnswers.map(
            (record, index) => (
              <Card
                key={record.question.id}
                variant="elevated"
              >
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <Typography
                        variant="label"
                        tone="muted"
                      >
                        {translations.question}{" "}
                        {index + 1}
                      </Typography>

                      <Typography
                        as="h4"
                        variant="heading4"
                        className="mt-2"
                      >
                        {
                          record.question
                            .question
                        }
                      </Typography>
                    </div>

                    <div className="shrink-0 rounded-full bg-[var(--color-primary-light)] px-3 py-1 text-sm font-bold text-[var(--color-primary)]">
                      {
                        record.evaluation
                          .overallScore
                      }
                      /100
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <Typography tone="secondary">
                    {
                      record.evaluation
                        .summary
                    }
                  </Typography>
                </CardContent>
              </Card>
            )
          )}
        </div>
      </section>

      <button
        type="button"
        onClick={onRestart}
        className={cn(
          "inline-flex min-h-11 items-center justify-center gap-2",
          "rounded-[var(--radius-md)]",
          "border border-[var(--border-color)]",
          "bg-white px-5",
          "font-semibold",
          "transition-colors",
          "hover:border-[var(--color-primary)]",
          "hover:text-[var(--color-primary)]"
        )}
      >
        <RefreshCcw className="h-4 w-4" />

        <span>{translations.restart}</span>
      </button>
    </div>
  );
}

function SummaryMetric({
  label,
  value,
}: Readonly<{
  label: string;
  value: string;
}>) {
  return (
    <div className="rounded-[var(--radius-lg)] bg-white/10 p-5">
      <div className="text-sm text-white/75">
        {label}
      </div>

      <div className="mt-2 text-xl font-bold">
        {value}
      </div>
    </div>
  );
}

function ResultList({
  icon: Icon,
  title,
  items,
  numbered = false,
}: Readonly<{
  icon: typeof CheckCircle2;
  title: string;
  items: readonly string[];
  numbered?: boolean;
}>) {
  return (
    <Card variant="elevated">
      <CardHeader>
        <div className="flex items-center gap-3">
          <Icon className="h-5 w-5 text-[var(--color-primary)]" />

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
                {numbered
                  ? index + 1
                  : "✓"}
              </span>

              <span>{item}</span>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  );
}