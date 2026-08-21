import { NextResponse } from "next/server";

import {
  analyzeCareerMatch,
} from "@/lib/career-match";
import type {
  CareerMatchAnswers,
  CareerMatchEnvironment,
  CareerMatchPreference,
  CareerMatchSkill,
} from "@/types/career-match";
import type { Locale } from "@/types/common";

interface CareerMatchRequestBody {
  locale?: unknown;
  answers?: unknown;
}

const preferences:
  readonly CareerMatchPreference[] = [
    "build-technology",
    "analyze-information",
    "protect-systems",
    "organize-delivery",
    "improve-business",
    "communicate-creatively",
  ];

const skills:
  readonly CareerMatchSkill[] = [
    "programming",
    "data-analysis",
    "security-awareness",
    "planning",
    "business-thinking",
    "communication",
  ];

const environments:
  readonly CareerMatchEnvironment[] = [
    "independent-focus",
    "team-collaboration",
    "structured-process",
    "fast-changing",
    "client-facing",
    "research-oriented",
  ];

export async function POST(
  request: Request
) {
  try {
    const body =
      (await request.json()) as
        CareerMatchRequestBody;

    const locale: Locale =
      body.locale === "ar"
        ? "ar"
        : "en";

    if (!isCareerMatchAnswers(body.answers)) {
      return NextResponse.json(
        {
          error:
            "Invalid career-match answers.",
        },
        {
          status: 400,
        }
      );
    }

    const result = analyzeCareerMatch(
      body.answers,
      locale
    );

    return NextResponse.json({
      result,
    });
  } catch {
    return NextResponse.json(
      {
        error:
          "Unable to process the career-match request.",
      },
      {
        status: 500,
      }
    );
  }
}

function isCareerMatchAnswers(
  value: unknown
): value is CareerMatchAnswers {
  if (
    typeof value !== "object" ||
    value === null
  ) {
    return false;
  }

  const answers = value as Partial<
    Record<
      keyof CareerMatchAnswers,
      unknown
    >
  >;

  return (
    isAllowedArray(
      answers.interests,
      preferences
    ) &&
    isAllowedArray(
      answers.skills,
      skills
    ) &&
    isAllowedArray(
      answers.environments,
      environments
    ) &&
    isRequiredText(
      answers.strongestAchievement
    ) &&
    isRequiredText(
      answers.preferredTasks
    ) &&
    isRequiredText(
      answers.careerConcern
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

function isAllowedArray<T extends string>(
  value: unknown,
  allowedValues: readonly T[]
): value is T[] {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.every((item) =>
      isAllowedValue(item, allowedValues)
    )
  );
}

function isRequiredText(
  value: unknown
): value is string {
  return (
    typeof value === "string" &&
    value.trim().length > 0 &&
    value.length <= 3000
  );
}