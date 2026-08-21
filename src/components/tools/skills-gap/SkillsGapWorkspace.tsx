"use client";

import { useState } from "react";

import {
  SkillsGapAssessment,
  type SkillsGapAssessmentTranslations,
} from "@/components/tools/skills-gap/SkillsGapAssessment";
import { SkillsGapResults } from "@/components/tools/skills-gap/SkillsGapResults";
import type {
  SkillsGapAnswers,
  SkillsGapResult,
} from "@/types/skills-gap";
import type { Locale } from "@/types/common";

interface SkillsGapWorkspaceTranslations {
  assessment:
    SkillsGapAssessmentTranslations;

  results: {
    title: string;
    readiness: string;

    strengths: string;
    developing: string;
    priorityGaps: string;

    noStrengths: string;
    noDevelopingSkills: string;
    noPriorityGaps: string;

    evidenceLevel: string;
    requiredImportance: string;

    recommendations: string;
    developmentPlan: string;
    expectedOutcome: string;
    cautions: string;

    explorePath: string;
    restart: string;
  };
}

interface SkillsGapWorkspaceProps {
  locale: Locale;

  translations:
    SkillsGapWorkspaceTranslations;
}

export function SkillsGapWorkspace({
  locale,
  translations,
}: Readonly<SkillsGapWorkspaceProps>) {
  const [result, setResult] =
    useState<SkillsGapResult | null>(
      null
    );

  async function analyzeAnswers(
    answers: SkillsGapAnswers
  ) {
    const response = await fetch(
      "/api/tools/skills-gap",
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
        "Skills-gap request failed."
      );
    }

    const data =
      (await response.json()) as {
        result: SkillsGapResult;
      };

    setResult(data.result);
  }

  return (
    <div
      id="tool-workspace"
      className="rounded-[var(--radius-xl)] border border-[var(--border-color)] bg-[var(--background-card)] p-6 shadow-[var(--shadow-md)] sm:p-8"
    >
      {result ? (
        <SkillsGapResults
          locale={locale}
          result={result}
          translations={
            translations.results
          }
          onRestart={() => setResult(null)}
        />
      ) : (
        <SkillsGapAssessment
          translations={
            translations.assessment
          }
          onComplete={analyzeAnswers}
        />
      )}
    </div>
  );
}