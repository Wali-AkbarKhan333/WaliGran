"use client";

import { useState } from "react";

import {
  CoverLetterForm,
  type CoverLetterFormTranslations,
} from "@/components/tools/cover-letter/CoverLetterForm";
import { CoverLetterResult } from "@/components/tools/cover-letter/CoverLetterResult";
import type {
  CoverLetterAnswers,
  CoverLetterResult as CoverLetterResultType,
} from "@/types/cover-letter";
import type { Locale } from "@/types/common";

interface CoverLetterWorkspaceProps {
  locale: Locale;

  translations: {
    form: CoverLetterFormTranslations;

    result: {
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
    };
  };
}

export function CoverLetterWorkspace({
  locale,
  translations,
}: Readonly<CoverLetterWorkspaceProps>) {
  const [result, setResult] =
    useState<CoverLetterResultType | null>(
      null
    );

  async function generate(
    answers: CoverLetterAnswers
  ) {
    const response = await fetch(
      "/api/tools/cover-letter",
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
        "Cover letter request failed."
      );
    }

    const data =
      (await response.json()) as {
        result: CoverLetterResultType;
      };

    setResult(data.result);
  }

  return (
    <div
      id="tool-workspace"
      className="rounded-[var(--radius-xl)] border border-[var(--border-color)] bg-[var(--background-card)] p-6 shadow-[var(--shadow-md)] sm:p-8"
    >
      {result ? (
        <CoverLetterResult
          result={result}
          translations={
            translations.result
          }
          onRestart={() => setResult(null)}
        />
      ) : (
        <CoverLetterForm
          translations={translations.form}
          onComplete={generate}
        />
      )}
    </div>
  );
}