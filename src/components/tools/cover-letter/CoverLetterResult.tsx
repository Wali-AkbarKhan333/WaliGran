"use client";

import {
  Check,
  Clipboard,
  RefreshCcw,
} from "lucide-react";
import { useState } from "react";

import { Badge } from "@/components/ui/Badge";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/Card";
import { Typography } from "@/components/ui/Typography";
import { cn } from "@/lib/utils";
import type { CoverLetterResult as CoverLetterResultType } from "@/types/cover-letter";

interface CoverLetterResultTranslations {
  title: string;
  wordCount: string;

  generatedLetter: string;
  matchedKeywords: string;
  missingKeywords: string;
  recommendations: string;

  noKeywords: string;
  copy: string;
  copied: string;
  restart: string;
}

interface CoverLetterResultProps {
  result: CoverLetterResultType;

  translations:
    CoverLetterResultTranslations;

  onRestart: () => void;
}

export function CoverLetterResult({
  result,
  translations,
  onRestart,
}: Readonly<CoverLetterResultProps>) {
  const [copied, setCopied] =
    useState(false);

  async function copyLetter() {
    await navigator.clipboard.writeText(
      result.completeLetter
    );

    setCopied(true);

    window.setTimeout(() => {
      setCopied(false);
    }, 2000);
  }

  return (
    <div className="space-y-8">
      <div className="rounded-[var(--radius-xl)] bg-[var(--color-primary)] p-6 text-white sm:p-8">
        <Typography
          as="h2"
          variant="heading2"
          tone="inverse"
        >
          {translations.title}
        </Typography>

        <div className="mt-5 text-sm text-white/80">
          {translations.wordCount}:{" "}
          {result.wordCount}
        </div>
      </div>

      <Card variant="elevated">
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Typography
              as="h3"
              variant="heading3"
            >
              {translations.generatedLetter}
            </Typography>

            <button
              type="button"
              onClick={copyLetter}
              className={cn(
                "inline-flex min-h-10 items-center justify-center gap-2",
                "rounded-[var(--radius-md)]",
                "border border-[var(--border-color)]",
                "bg-white px-4",
                "font-semibold",
                "transition-colors",
                "hover:border-[var(--color-primary)]",
                "hover:text-[var(--color-primary)]"
              )}
            >
              {copied ? (
                <Check
                  aria-hidden="true"
                  className="h-4 w-4"
                />
              ) : (
                <Clipboard
                  aria-hidden="true"
                  className="h-4 w-4"
                />
              )}

              <span>
                {copied
                  ? translations.copied
                  : translations.copy}
              </span>
            </button>
          </div>
        </CardHeader>

        <CardContent>
          <div className="whitespace-pre-wrap rounded-[var(--radius-lg)] bg-[var(--background-section)] p-5 leading-8">
            {result.completeLetter}
          </div>
        </CardContent>
      </Card>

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

      <Card variant="elevated">
        <CardHeader>
          <Typography
            as="h3"
            variant="heading4"
          >
            {translations.recommendations}
          </Typography>
        </CardHeader>

        <CardContent>
          <ol className="space-y-3">
            {result.recommendations.map(
              (recommendation, index) => (
                <li
                  key={recommendation}
                  className="flex items-start gap-3"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-light)] text-xs font-bold text-[var(--color-primary)]">
                    {index + 1}
                  </span>

                  <span>{recommendation}</span>
                </li>
              )
            )}
          </ol>
        </CardContent>
      </Card>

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
        <Typography
          as="h3"
          variant="heading4"
        >
          {title}
        </Typography>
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