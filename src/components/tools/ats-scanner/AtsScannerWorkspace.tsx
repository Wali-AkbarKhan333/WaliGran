"use client";

import { useState } from "react";

import {
  AtsScannerForm,
  type AtsScannerFormTranslations,
} from "@/components/tools/ats-scanner/AtsScannerForm";
import { AtsScannerResults } from "@/components/tools/ats-scanner/AtsScannerResults";
import type {
  AtsScannerAnswers,
  AtsScannerResult,
} from "@/types/ats-scanner";
import type { Locale } from "@/types/common";

interface AtsScannerWorkspaceProps {
  locale: Locale;

  translations: {
    form: AtsScannerFormTranslations;

    results: {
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
    };
  };
}

export function AtsScannerWorkspace({
  locale,
  translations,
}: Readonly<AtsScannerWorkspaceProps>) {
  const [result, setResult] =
    useState<AtsScannerResult | null>(
      null
    );

  async function scan(
    answers: AtsScannerAnswers
  ) {
    const response = await fetch(
      "/api/tools/ats-scanner",
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({
          locale,
          answers,
        }),
      }
    );

    if (!response.ok) {
      throw new Error(
        "ATS scanner request failed."
      );
    }

    const data =
      (await response.json()) as {
        result: AtsScannerResult;
      };

    setResult(data.result);
  }

  return (
    <div
      id="tool-workspace"
      className="rounded-[var(--radius-xl)] border border-[var(--border-color)] bg-[var(--background-card)] p-6 shadow-[var(--shadow-md)] sm:p-8"
    >
      {result ? (
        <AtsScannerResults
          result={result}
          translations={
            translations.results
          }
          onRestart={() => setResult(null)}
        />
      ) : (
        <AtsScannerForm
          translations={translations.form}
          onComplete={scan}
        />
      )}
    </div>
  );
}