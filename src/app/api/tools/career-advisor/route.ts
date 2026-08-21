import { NextResponse } from "next/server";

import {
  analyzeCareerAdvisorAnswers,
} from "@/lib/career-advisor";
import type {
  CareerAdvisorAnswers,
  CareerAdvisorEducationLevel,
  CareerAdvisorExperienceLevel,
  CareerAdvisorPriority,
  CareerAdvisorWorkPreference,
} from "@/types/career-advisor";
import type { Locale } from "@/types/common";

interface CareerAdvisorRequestBody {
  locale?: unknown;
  answers?: unknown;
}

const educationLevels:
  readonly CareerAdvisorEducationLevel[] = [
    "secondary",
    "diploma",
    "bachelor",
    "master",
    "doctorate",
    "other",
  ];

const experienceLevels:
  readonly CareerAdvisorExperienceLevel[] = [
    "none",
    "less-than-one",
    "one-to-three",
    "three-to-five",
    "more-than-five",
  ];

const priorities:
  readonly CareerAdvisorPriority[] = [
    "growth",
    "income",
    "stability",
    "flexibility",
    "leadership",
    "specialization",
  ];

const workPreferences:
  readonly CareerAdvisorWorkPreference[] = [
    "technical-problems",
    "data-and-research",
    "security-and-risk",
    "people-and-leadership",
    "planning-and-coordination",
    "communication-and-creativity",
  ];

export async function POST(
  request: Request
) {
  try {
    const body =
      (await request.json()) as
        CareerAdvisorRequestBody;

    const locale: Locale =
      body.locale === "ar"
        ? "ar"
        : "en";

    if (!isCareerAdvisorAnswers(body.answers)) {
      return NextResponse.json(
        {
          error:
            "Invalid career-advisor answers.",
        },
        {
          status: 400,
        }
      );
    }

    const result =
      analyzeCareerAdvisorAnswers(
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
          "Unable to process the career-advisor request.",
      },
      {
        status: 500,
      }
    );
  }
}

function isCareerAdvisorAnswers(
  value: unknown
): value is CareerAdvisorAnswers {
  if (
    typeof value !== "object" ||
    value === null
  ) {
    return false;
  }

  const answers = value as Partial<
    Record<
      keyof CareerAdvisorAnswers,
      unknown
    >
  >;

  return (
    isAllowedValue(
      answers.educationLevel,
      educationLevels
    ) &&
    typeof answers.fieldOfStudy ===
      "string" &&
    answers.fieldOfStudy.trim().length > 0 &&
    isAllowedValue(
      answers.experienceLevel,
      experienceLevels
    ) &&
    isAllowedArray(
      answers.interests,
      workPreferences
    ) &&
    isAllowedArray(
      answers.strengths,
      workPreferences
    ) &&
    isAllowedArray(
      answers.priorities,
      priorities
    ) &&
    typeof answers.preferredEnvironment ===
      "string" &&
    answers.preferredEnvironment.trim()
      .length > 0 &&
    typeof answers.currentSkills ===
      "string" &&
    answers.currentSkills.trim().length > 0 &&
    typeof answers.careerGoal ===
      "string" &&
    answers.careerGoal.trim().length > 0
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