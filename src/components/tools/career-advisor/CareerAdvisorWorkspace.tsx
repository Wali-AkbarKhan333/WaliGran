"use client";

import { useState } from "react";

import {
  CareerAdvisorQuestionnaire,
  type CareerAdvisorQuestionnaireTranslations,
} from "@/components/tools/career-advisor/CareerAdvisorQuestionnaire";
import { CareerAdvisorResults } from "@/components/tools/career-advisor/CareerAdvisorResults";
import type {
  CareerAdvisorAnswers,
  CareerAdvisorResult,
} from "@/types/career-advisor";
import type { Locale } from "@/types/common";

interface CareerAdvisorWorkspaceTranslations {
  questionnaire:
    CareerAdvisorQuestionnaireTranslations;

  results: {
    title: string;
    description: string;
    strongestDirections: string;
    matchLabel: string;
    strengths: string;
    developmentPriorities: string;
    nextSteps: string;
    explorePath: string;
    restart: string;
  };
}

interface CareerAdvisorWorkspaceProps {
  locale: Locale;
  translations:
    CareerAdvisorWorkspaceTranslations;
}

export function CareerAdvisorWorkspace({
  locale,
  translations,
}: Readonly<CareerAdvisorWorkspaceProps>) {
  const [result, setResult] =
    useState<CareerAdvisorResult | null>(
      null
    );

  async function analyzeAnswers(
    answers: CareerAdvisorAnswers
  ) {
    const response = await fetch(
      "/api/tools/career-advisor",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          locale,
          answers,
        }),
      }
    );

    if (!response.ok) {
      throw new Error(
        "Career advisor request failed."
      );
    }

    const data =
      (await response.json()) as {
        result: CareerAdvisorResult;
      };

    setResult(data.result);
  }

  return (
    <div
      id="tool-workspace"
      className="rounded-[var(--radius-xl)] border border-[var(--border-color)] bg-[var(--background-card)] p-6 shadow-[var(--shadow-md)] sm:p-8"
    >
      {result ? (
        <CareerAdvisorResults
          locale={locale}
          result={result}
          translations={
            translations.results
          }
          onRestart={() => setResult(null)}
        />
      ) : (
        <CareerAdvisorQuestionnaire
          translations={
            translations.questionnaire
          }
          onComplete={analyzeAnswers}
        />
      )}
    </div>
  );
}