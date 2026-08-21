import { NextResponse } from "next/server";

import {
  generateCoverLetter,
} from "@/lib/cover-letter";
import type {
  CoverLetterAnswers,
  CoverLetterExperienceLevel,
  CoverLetterTone,
} from "@/types/cover-letter";
import type { Locale } from "@/types/common";

interface RequestBody {
  locale?: unknown;
  answers?: unknown;
}

const experienceLevels:
  readonly CoverLetterExperienceLevel[] = [
    "student",
    "graduate",
    "junior",
    "mid-level",
    "senior",
  ];

const tones:
  readonly CoverLetterTone[] = [
    "professional",
    "confident",
    "concise",
    "enthusiastic",
  ];

export async function POST(
  request: Request
) {
  try {
    const body =
      (await request.json()) as RequestBody;

    const locale: Locale =
      body.locale === "ar"
        ? "ar"
        : "en";

    if (!isValidAnswers(body.answers)) {
      return NextResponse.json(
        {
          error:
            "Invalid cover-letter input.",
        },
        {
          status: 400,
        }
      );
    }

    return NextResponse.json({
      result: generateCoverLetter(
        body.answers,
        locale
      ),
    });
  } catch {
    return NextResponse.json(
      {
        error:
          "Unable to generate the cover letter.",
      },
      {
        status: 500,
      }
    );
  }
}

function isValidAnswers(
  value: unknown
): value is CoverLetterAnswers {
  if (
    typeof value !== "object" ||
    value === null
  ) {
    return false;
  }

  const answers = value as Partial<
    Record<
      keyof CoverLetterAnswers,
      unknown
    >
  >;

  return (
    isRequiredText(
      answers.applicantName,
      2,
      150
    ) &&
    isRequiredText(
      answers.targetRole,
      2,
      200
    ) &&
    isRequiredText(
      answers.companyName,
      2,
      200
    ) &&
    isAllowedValue(
      answers.experienceLevel,
      experienceLevels
    ) &&
    isAllowedValue(
      answers.tone,
      tones
    ) &&
    isRequiredText(
      answers.professionalSummary,
      20,
      3000
    ) &&
    isRequiredText(
      answers.keySkills,
      20,
      3000
    ) &&
    isRequiredText(
      answers.achievements,
      20,
      4000
    ) &&
    isRequiredText(
      answers.motivation,
      20,
      3000
    ) &&
    isOptionalText(
      answers.jobDescription,
      12000
    )
  );
}

function isAllowedValue<T extends string>(
  value: unknown,
  allowedValues: readonly T[]
): value is T {
  return (
    typeof value === "string" &&
    allowedValues.includes(value as T)
  );
}

function isRequiredText(
  value: unknown,
  minimum: number,
  maximum: number
): value is string {
  return (
    typeof value === "string" &&
    value.trim().length >= minimum &&
    value.length <= maximum
  );
}

function isOptionalText(
  value: unknown,
  maximum: number
): value is string {
  return (
    typeof value === "string" &&
    value.length <= maximum
  );
}