import { NextResponse } from "next/server";

import {
  generateInterviewQuestions,
} from "@/lib/interview-coach";
import type {
  InterviewCoachExperienceLevel,
  InterviewCoachQuestionType,
  InterviewCoachSetupAnswers,
} from "@/types/interview-coach";
import type { Locale } from "@/types/common";

interface RequestBody {
  locale?: unknown;
  answers?: unknown;
}

const experienceLevels:
  readonly InterviewCoachExperienceLevel[] = [
    "student",
    "graduate",
    "junior",
    "mid-level",
    "senior",
  ];

const questionTypes:
  readonly InterviewCoachQuestionType[] = [
    "behavioral",
    "technical",
    "situational",
    "motivation",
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

    if (!isValidSetup(body.answers)) {
      return NextResponse.json(
        {
          error:
            "Invalid interview-coach setup.",
        },
        {
          status: 400,
        }
      );
    }

    return NextResponse.json({
      questions:
        generateInterviewQuestions(
          body.answers,
          locale
        ),
    });
  } catch {
    return NextResponse.json(
      {
        error:
          "Unable to create interview questions.",
      },
      {
        status: 500,
      }
    );
  }
}

function isValidSetup(
  value: unknown
): value is InterviewCoachSetupAnswers {
  if (
    typeof value !== "object" ||
    value === null
  ) {
    return false;
  }

  const answers = value as Partial<
    Record<
      keyof InterviewCoachSetupAnswers,
      unknown
    >
  >;

  return (
    isRequiredText(
      answers.targetRole,
      2,
      200
    ) &&
    isOptionalText(
      answers.industry,
      200
    ) &&
    isAllowedValue(
      answers.experienceLevel,
      experienceLevels
    ) &&
    isAllowedArray(
      answers.focusAreas,
      questionTypes
    ) &&
    isOptionalText(
      answers.jobDescription,
      15000
    ) &&
    isRequiredText(
      answers.backgroundSummary,
      30,
      5000
    ) &&
    typeof answers.questionCount ===
      "number" &&
    [3, 5, 7].includes(
      answers.questionCount
    )
  );
}

function isAllowedArray<
  Value extends string
>(
  value: unknown,
  allowed: readonly Value[]
): value is Value[] {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.every((item) =>
      isAllowedValue(item, allowed)
    )
  );
}

function isAllowedValue<
  Value extends string
>(
  value: unknown,
  allowed: readonly Value[]
): value is Value {
  return (
    typeof value === "string" &&
    allowed.includes(value as Value)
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