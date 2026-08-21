import { NextResponse } from "next/server";

import {
  analyzeSkillsGap,
} from "@/lib/skills-gap";
import type {
  SkillsGapAnswers,
  SkillsGapEvidenceLevel,
  SkillsGapSkill,
  SkillsGapTargetRole,
  SkillsGapTimeline,
} from "@/types/skills-gap";
import type { Locale } from "@/types/common";

interface SkillsGapRequestBody {
  locale?: unknown;
  answers?: unknown;
}

const roles:
  readonly SkillsGapTargetRole[] = [
    "software-engineer",
    "data-analyst",
    "cybersecurity-specialist",
    "project-coordinator",
    "business-analyst",
    "digital-marketing-specialist",
  ];

const skills:
  readonly SkillsGapSkill[] = [
    "programming",
    "web-development",
    "databases",
    "data-analysis",
    "statistics",
    "data-visualization",
    "networking",
    "cybersecurity",
    "risk-management",
    "project-planning",
    "requirements-analysis",
    "business-processes",
    "digital-marketing",
    "content-creation",
    "communication",
    "english",
    "teamwork",
    "problem-solving",
  ];

const evidenceLevels:
  readonly SkillsGapEvidenceLevel[] = [
    "none",
    "basic",
    "academic",
    "project",
    "professional",
  ];

const timelines:
  readonly SkillsGapTimeline[] = [
    "four-weeks",
    "eight-weeks",
    "twelve-weeks",
    "six-months",
  ];

export async function POST(
  request: Request
) {
  try {
    const body =
      (await request.json()) as
        SkillsGapRequestBody;

    const locale: Locale =
      body.locale === "ar"
        ? "ar"
        : "en";

    if (!isSkillsGapAnswers(body.answers)) {
      return NextResponse.json(
        {
          error:
            "Invalid skills-gap answers.",
        },
        {
          status: 400,
        }
      );
    }

    const result = analyzeSkillsGap(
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
          "Unable to process the skills-gap request.",
      },
      {
        status: 500,
      }
    );
  }
}

function isSkillsGapAnswers(
  value: unknown
): value is SkillsGapAnswers {
  if (
    typeof value !== "object" ||
    value === null
  ) {
    return false;
  }

  const answers = value as Partial<
    Record<
      keyof SkillsGapAnswers,
      unknown
    >
  >;

  return (
    isAllowedValue(
      answers.targetRole,
      roles
    ) &&
    isSkillRatings(
      answers.currentSkills
    ) &&
    isOptionalText(
      answers.additionalSkills
    ) &&
    isRequiredText(
      answers.strongestProject
    ) &&
    isRequiredText(
      answers.currentExperience
    ) &&
    typeof answers.weeklyHours ===
      "number" &&
    Number.isFinite(answers.weeklyHours) &&
    answers.weeklyHours >= 1 &&
    answers.weeklyHours <= 40 &&
    isAllowedValue(
      answers.timeline,
      timelines
    ) &&
    isRequiredText(
      answers.developmentGoal
    )
  );
}

function isSkillRatings(
  value: unknown
): value is SkillsGapAnswers["currentSkills"] {
  if (
    !Array.isArray(value) ||
    value.length === 0
  ) {
    return false;
  }

  const seenSkills = new Set<string>();

  return value.every((item) => {
    if (
      typeof item !== "object" ||
      item === null
    ) {
      return false;
    }

    const rating = item as {
      skill?: unknown;
      level?: unknown;
    };

    if (
      !isAllowedValue(
        rating.skill,
        skills
      ) ||
      !isAllowedValue(
        rating.level,
        evidenceLevels
      )
    ) {
      return false;
    }

    if (seenSkills.has(rating.skill)) {
      return false;
    }

    seenSkills.add(rating.skill);

    return true;
  });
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
  value: unknown
): value is string {
  return (
    typeof value === "string" &&
    value.trim().length > 0 &&
    value.length <= 4000
  );
}

function isOptionalText(
  value: unknown
): value is string {
  return (
    typeof value === "string" &&
    value.length <= 4000
  );
}