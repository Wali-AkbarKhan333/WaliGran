"use client";

import { useState } from "react";

import {
  CvAnalyzerForm,
  type CvAnalyzerFormTranslations,
} from "@/components/tools/cv-analyzer/CvAnalyzerForm";
import { CvAnalyzerResults } from "@/components/tools/cv-analyzer/CvAnalyzerResults";
import type {
  CvAnalyzerAnswers,
  CvAnalyzerResult,
} from "@/types/cv-analyzer";
import type { Locale } from "@/types/common";

interface CvAnalyzerWorkspaceProps {
  locale: Locale;

  translations: {
    form: CvAnalyzerFormTranslations;

    results: {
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
    };
  };
}

export function CvAnalyzerWorkspace({
  locale,
  translations,
}: Readonly<CvAnalyzerWorkspaceProps>) {
  const [result, setResult] =
    useState<CvAnalyzerResult | null>(
      null
    );

  async function analyze(
    answers: CvAnalyzerAnswers
  ) {
    const response = await fetch(
      "/api/tools/cv-analyzer",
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
        "CV analyzer request failed."
      );
    }

    const data =
      (await response.json()) as {
        result: CvAnalyzerResult;
      };

    setResult(data.result);
  }

  return (
    <div
      id="tool-workspace"
      className="rounded-[var(--radius-xl)] border border-[var(--border-color)] bg-[var(--background-card)] p-6 shadow-[var(--shadow-md)] sm:p-8"
    >
      {result ? (
        <CvAnalyzerResults
          result={result}
          translations={
            translations.results
          }
          onRestart={() => setResult(null)}
        />
      ) : (
        <CvAnalyzerForm
          translations={translations.form}
          onComplete={analyze}
        />
      )}
    </div>
  );
}