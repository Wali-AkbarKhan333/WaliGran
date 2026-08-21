"use client";

import { useState } from "react";

import {
  CareerMatchAssessment,
  type CareerMatchAssessmentTranslations,
} from "@/components/tools/career-match/CareerMatchAssessment";
import { CareerMatchResults } from "@/components/tools/career-match/CareerMatchResults";
import type {
  CareerMatchAnswers,
  CareerMatchResult,
} from "@/types/career-match";
import type { Locale } from "@/types/common";

interface CareerMatchWorkspaceTranslations {
  assessment:
    CareerMatchAssessmentTranslations;

  results: {
    title: string;
    strongestMatches: string;
    alignment: string;
    whyMatch: string;
    strengths: string;
    recommendations: string;
    cautions: string;
    explorePath: string;
    restart: string;
  };
}

interface CareerMatchWorkspaceProps {
  locale: Locale;

  translations:
    CareerMatchWorkspaceTranslations;
}

export function CareerMatchWorkspace({
  locale,
  translations,
}: Readonly<CareerMatchWorkspaceProps>) {
  const [result, setResult] =
    useState<CareerMatchResult | null>(
      null
    );

  async function analyzeAnswers(
    answers: CareerMatchAnswers
  ) {
    const response = await fetch(
      "/api/tools/career-match",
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
        "Career match request failed."
      );
    }

    const data =
      (await response.json()) as {
        result: CareerMatchResult;
      };

    setResult(data.result);
  }

  return (
    <div
      id="tool-workspace"
      className="rounded-[var(--radius-xl)] border border-[var(--border-color)] bg-[var(--background-card)] p-6 shadow-[var(--shadow-md)] sm:p-8"
    >
      {result ? (
        <CareerMatchResults
          locale={locale}
          result={result}
          translations={
            translations.results
          }
          onRestart={() => setResult(null)}
        />
      ) : (
        <CareerMatchAssessment
          translations={
            translations.assessment
          }
          onComplete={analyzeAnswers}
        />
      )}
    </div>
  );
}