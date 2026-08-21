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
  AtsScannerFinding,
  AtsScannerResult,
} from "@/types/ats-scanner";

interface AtsScannerResultsTranslations {
  title: string;
  overallScore: string;

  keywordScore: string;
  formattingScore: string;
  evidenceScore: string;
  readabilityScore: string;

  cvWordCount: string;
  jobWordCount: string;

  detailedReview: string;
  strengths: string;
  improvements: string;
  recommendations: string;

  matchedKeywords: string;
  missingKeywords: string;
  keywordImportance: string;
  cvOccurrences: string;
  jobOccurrences: string;
  noKeywords: string;

  restart: string;
}

interface AtsScannerResultsProps {
  result: AtsScannerResult;

  translations:
    AtsScannerResultsTranslations;

  onRestart: () => void;
}

export function AtsScannerResults({
  result,
  translations,
  onRestart,
}: Readonly<AtsScannerResultsProps>) {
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

        <div className="mt-7">
          <div className="text-sm text-white/75">
            {translations.overallScore}
          </div>

          <div className="mt-2 text-5xl font-bold">
            {result.overallScore}/100
          </div>

          <div className="mt-4 h-3 max-w-2xl overflow-hidden rounded-full bg-white/20">
            <div
              className="h-full rounded-full bg-white"
              style={{
                width:
                  `${result.overallScore}%`,
              }}
            />
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <ScoreCard
          label={translations.keywordScore}
          score={result.keywordMatchScore}
        />

        <ScoreCard
          label={translations.formattingScore}
          score={result.formattingScore}
        />

        <ScoreCard
          label={translations.evidenceScore}
          score={result.evidenceScore}
        />

        <ScoreCard
          label={translations.readabilityScore}
          score={result.readabilityScore}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <MetricCard
          label={translations.cvWordCount}
          value={result.cvWordCount}
        />

        <MetricCard
          label={translations.jobWordCount}
          value={result.jobWordCount}
        />
      </div>

      <section>
        <Typography
          as="h3"
          variant="heading3"
        >
          {translations.detailedReview}
        </Typography>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {result.categories.map(
            (category) => (
              <Card
                key={category.id}
                variant="elevated"
              >
                <CardHeader>
                  <div className="flex items-center justify-between gap-4">
                    <Typography
                      as="h4"
                      variant="heading4"
                    >
                      {category.title}
                    </Typography>

                    <Badge variant="outline">
                      {category.score}/100
                    </Badge>
                  </div>

                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-[var(--background-section)]">
                    <div
                      className="h-full rounded-full bg-[var(--color-primary)]"
                      style={{
                        width:
                          `${category.score}%`,
                      }}
                    />
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="space-y-3">
                    {category.findings.map(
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
          positive
        />

        <StringListCard
          title={translations.improvements}
          items={result.improvements}
        />
      </div>

      <StringListCard
        title={translations.recommendations}
        items={result.recommendations}
        numbered
      />

      <div className="grid gap-6 xl:grid-cols-2">
        <KeywordTable
          title={translations.matchedKeywords}
          items={result.matchedKeywords}
          emptyMessage={translations.noKeywords}
          translations={translations}
        />

        <KeywordTable
          title={translations.missingKeywords}
          items={result.missingKeywords}
          emptyMessage={translations.noKeywords}
          translations={translations}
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

function ScoreCard({
  label,
  score,
}: Readonly<{
  label: string;
  score: number;
}>) {
  return (
    <Card variant="elevated">
      <CardContent className="p-5">
        <Typography
          variant="bodySmall"
          tone="muted"
        >
          {label}
        </Typography>

        <div className="mt-2 text-3xl font-bold">
          {score}/100
        </div>
      </CardContent>
    </Card>
  );
}

function MetricCard({
  label,
  value,
}: Readonly<{
  label: string;
  value: number;
}>) {
  return (
    <Card variant="elevated">
      <CardContent className="p-5">
        <Typography
          variant="bodySmall"
          tone="muted"
        >
          {label}
        </Typography>

        <div className="mt-2 text-3xl font-bold">
          {value}
        </div>
      </CardContent>
    </Card>
  );
}

function FindingRow({
  finding,
}: Readonly<{
  finding: AtsScannerFinding;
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
  positive = false,
  numbered = false,
}: Readonly<{
  title: string;
  items: readonly string[];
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
      </CardContent>
    </Card>
  );
}

function KeywordTable({
  title,
  items,
  emptyMessage,
  translations,
}: Readonly<{
  title: string;
  items: AtsScannerResult["matchedKeywords"];
  emptyMessage: string;
  translations: AtsScannerResultsTranslations;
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
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-start text-sm">
              <thead>
                <tr className="border-b border-[var(--border-color)]">
                  <th className="px-3 py-3 text-start">
                    {title}
                  </th>

                  <th className="px-3 py-3 text-start">
                    {
                      translations.keywordImportance
                    }
                  </th>

                  <th className="px-3 py-3 text-start">
                    {translations.cvOccurrences}
                  </th>

                  <th className="px-3 py-3 text-start">
                    {translations.jobOccurrences}
                  </th>
                </tr>
              </thead>

              <tbody>
                {items.map((item) => (
                  <tr
                    key={item.keyword}
                    className="border-b border-[var(--border-color)] last:border-b-0"
                  >
                    <td className="px-3 py-3 font-semibold">
                      {item.keyword}
                    </td>

                    <td className="px-3 py-3">
                      {item.importance}/5
                    </td>

                    <td className="px-3 py-3">
                      {item.cvCount}
                    </td>

                    <td className="px-3 py-3">
                      {item.jobCount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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