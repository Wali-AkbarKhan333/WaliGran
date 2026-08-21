"use client";

import {
  CheckCircle2,
  CircleAlert,
  RefreshCcw,
  SearchCheck,
  TriangleAlert,
} from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/Card";
import { Typography } from "@/components/ui/Typography";
import { cn } from "@/lib/utils";
import type {
  CvAnalyzerFinding,
  CvAnalyzerResult,
} from "@/types/cv-analyzer";

interface CvAnalyzerResultsTranslations {
  title: string;
  overallScore: string;
  wordCount: string;

  detectedSections: string;
  missingSections: string;

  sectionScores: string;
  strengths: string;
  improvements: string;
  recommendedActions: string;

  matchedKeywords: string;
  missingKeywords: string;
  noKeywords: string;

  restart: string;
}

interface CvAnalyzerResultsProps {
  result: CvAnalyzerResult;
  translations:
    CvAnalyzerResultsTranslations;
  onRestart: () => void;
}

export function CvAnalyzerResults({
  result,
  translations,
  onRestart,
}: Readonly<CvAnalyzerResultsProps>) {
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

        <Typography
          tone="inverse"
          className="mt-4 max-w-3xl text-white/85"
        >
          {result.summary}
        </Typography>

        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          <div className="rounded-[var(--radius-lg)] bg-white/10 p-5">
            <div className="text-sm text-white/75">
              {translations.overallScore}
            </div>

            <div className="mt-2 text-4xl font-bold">
              {result.overallScore}/100
            </div>
          </div>

          <div className="rounded-[var(--radius-lg)] bg-white/10 p-5">
            <div className="text-sm text-white/75">
              {translations.wordCount}
            </div>

            <div className="mt-2 text-4xl font-bold">
              {result.wordCount}
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <StringListCard
          title={translations.detectedSections}
          items={result.detectedSections}
          emptyMessage="-"
          positive
        />

        <StringListCard
          title={translations.missingSections}
          items={result.missingSections}
          emptyMessage="-"
        />
      </div>

      <section>
        <Typography
          as="h3"
          variant="heading3"
        >
          {translations.sectionScores}
        </Typography>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {result.sectionResults.map(
            (section) => (
              <Card
                key={section.id}
                variant="elevated"
              >
                <CardHeader>
                  <div className="flex items-center justify-between gap-4">
                    <Typography
                      as="h4"
                      variant="heading4"
                    >
                      {section.title}
                    </Typography>

                    <Badge variant="outline">
                      {section.score}/100
                    </Badge>
                  </div>

                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-[var(--background-section)]">
                    <div
                      className="h-full rounded-full bg-[var(--color-primary)]"
                      style={{
                        width: `${section.score}%`,
                      }}
                    />
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="space-y-3">
                    {section.findings.map(
                      (finding) => (
                        <FindingRow
                          key={finding.id}
                          finding={finding}
                        />
                      )
                    )}
                  </div>
                </CardContent>
              </Card>
            )
          )}
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <StringListCard
          title={translations.strengths}
          items={result.strengths}
          emptyMessage="-"
          positive
        />

        <StringListCard
          title={translations.improvements}
          items={result.improvements}
          emptyMessage="-"
        />
      </div>

      <StringListCard
        title={translations.recommendedActions}
        items={result.recommendedActions}
        emptyMessage="-"
        numbered
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <KeywordCard
          title={translations.matchedKeywords}
          items={result.matchedKeywords}
          emptyMessage={translations.noKeywords}
        />

        <KeywordCard
          title={translations.missingKeywords}
          items={result.missingKeywords}
          emptyMessage={translations.noKeywords}
        />
      </div>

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
        <RefreshCcw
          aria-hidden="true"
          className="h-4 w-4"
        />

        <span>{translations.restart}</span>
      </button>
    </div>
  );
}

function FindingRow({
  finding,
}: Readonly<{
  finding: CvAnalyzerFinding;
}>) {
  const Icon =
    finding.severity === "good"
      ? CheckCircle2
      : finding.severity === "critical"
        ? CircleAlert
        : TriangleAlert;

  return (
    <div className="flex items-start gap-3 rounded-[var(--radius-md)] bg-[var(--background-section)] p-4">
      <Icon
        aria-hidden="true"
        className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary)]"
      />

      <div>
        <div className="font-semibold">
          {finding.title}
        </div>

        <div className="mt-1 text-sm text-[var(--text-secondary)]">
          {finding.description}
        </div>
      </div>
    </div>
  );
}

function StringListCard({
  title,
  items,
  emptyMessage,
  positive = false,
  numbered = false,
}: Readonly<{
  title: string;
  items: readonly string[];
  emptyMessage: string;
  positive?: boolean;
  numbered?: boolean;
}>) {
  return (
    <Card variant="elevated">
      <CardHeader>
        <Typography
          as="h3"
          variant="heading4"
        >
          {title}
        </Typography>
      </CardHeader>

      <CardContent>
        {items.length > 0 ? (
          <ol className="space-y-3">
            {items.map((item, index) => (
              <li
                key={item}
                className="flex items-start gap-3"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-light)] text-xs font-bold text-[var(--color-primary)]">
                  {numbered
                    ? index + 1
                    : positive
                      ? "✓"
                      : "!"}
                </span>

                <span>{item}</span>
              </li>
            ))}
          </ol>
        ) : (
          <Typography tone="muted">
            {emptyMessage}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}

function KeywordCard({
  title,
  items,
  emptyMessage,
}: Readonly<{
  title: string;
  items: readonly string[];
  emptyMessage: string;
}>) {
  return (
    <Card variant="elevated">
      <CardHeader>
        <div className="flex items-center gap-3">
          <SearchCheck className="h-5 w-5 text-[var(--color-primary)]" />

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
          <div className="flex flex-wrap gap-2">
            {items.map((item) => (
              <Badge
                key={item}
                variant="outline"
              >
                {item}
              </Badge>
            ))}
          </div>
        ) : (
          <Typography tone="muted">
            {emptyMessage}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}