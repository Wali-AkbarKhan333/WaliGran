"use client";

import { useState } from "react";

import {
  InterviewCoachSession,
  type InterviewCoachSessionTranslations,
} from "@/components/tools/interview-coach/InterviewCoachSession";
import {
  InterviewCoachSetup,
  type InterviewCoachSetupTranslations,
} from "@/components/tools/interview-coach/InterviewCoachSetup";
import {
  InterviewCoachSummary,
  type InterviewCoachSummaryTranslations,
} from "@/components/tools/interview-coach/InterviewCoachSummary";
import type {
  InterviewCoachAnswerRecord,
  InterviewCoachEvaluation,
  InterviewCoachQuestion,
  InterviewCoachSessionResult,
  InterviewCoachSetupAnswers,
} from "@/types/interview-coach";
import type { Locale } from "@/types/common";

interface InterviewCoachWorkspaceProps {
  locale: Locale;

  translations: {
    setup:
      InterviewCoachSetupTranslations;

    session:
      InterviewCoachSessionTranslations;

    summary:
      InterviewCoachSummaryTranslations;
  };
}

export function InterviewCoachWorkspace({
  locale,
  translations,
}: Readonly<InterviewCoachWorkspaceProps>) {
  const [questions, setQuestions] =
    useState<InterviewCoachQuestion[] | null>(
      null
    );

  const [summary, setSummary] =
    useState<InterviewCoachSessionResult | null>(
      null
    );

  async function createQuestions(
    answers:
      InterviewCoachSetupAnswers
  ) {
    const response = await fetch(
      "/api/tools/interview-coach/questions",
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
        "Interview question request failed."
      );
    }

    const data =
      (await response.json()) as {
        questions:
          InterviewCoachQuestion[];
      };

    setQuestions(data.questions);
  }

  async function evaluateAnswer(
    question: InterviewCoachQuestion,
    answer: string
  ): Promise<InterviewCoachEvaluation> {
    const response = await fetch(
      "/api/tools/interview-coach/evaluate",
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({
          locale,
          question,
          answer,
        }),
      }
    );

    if (!response.ok) {
      throw new Error(
        "Interview answer evaluation failed."
      );
    }

    const data =
      (await response.json()) as {
        evaluation:
          InterviewCoachEvaluation;
      };

    return data.evaluation;
  }

  async function completeSession(
    records: InterviewCoachAnswerRecord[]
  ): Promise<void> {
    const response = await fetch(
      "/api/tools/interview-coach/evaluate",
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          locale,
          records,
        }),
      }
    );
  
    const data = (await response.json()) as {
      result?: InterviewCoachSessionResult;
      error?: string;
    };
  
    if (!response.ok || !data.result) {
      throw new Error(
        data.error ||
          "Interview summary request failed."
      );
    }
  
    setSummary(data.result);
  }

  function restart() {
    setQuestions(null);
    setSummary(null);
  }

  return (
    <div
      id="tool-workspace"
      className="rounded-[var(--radius-xl)] border border-[var(--border-color)] bg-[var(--background-card)] p-6 shadow-[var(--shadow-md)] sm:p-8"
    >
      {summary ? (
        <InterviewCoachSummary
          result={summary}
          translations={
            translations.summary
          }
          onRestart={restart}
        />
      ) : questions ? (
        <InterviewCoachSession
          questions={questions}
          translations={
            translations.session
          }
          onEvaluate={evaluateAnswer}
          onComplete={completeSession}
        />
      ) : (
        <InterviewCoachSetup
          translations={
            translations.setup
          }
          onComplete={createQuestions}
        />
      )}
    </div>
  );
}