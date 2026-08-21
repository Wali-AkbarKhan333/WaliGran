import { NextResponse } from "next/server";

import { analyzeCv } from "@/lib/cv-analyzer";
import type {
  CvAnalyzerAnswers,
  CvAnalyzerExperienceLevel,
} from "@/types/cv-analyzer";
import type { Locale } from "@/types/common";

interface RequestBody {
  locale?: unknown;
  answers?: unknown;
}

const experienceLevels:
  readonly CvAnalyzerExperienceLevel[] = [
    "student",
    "graduate",
    "junior",
    "mid-level",
    "senior",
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
            "Invalid CV analyzer input.",
        },
        {
          status: 400,
        }
      );
    }

    return NextResponse.json({
      result: analyzeCv(
        body.answers,
        locale
      ),
    });
  } catch {
    return NextResponse.json(
      {
        error:
          "Unable to process the CV analysis.",
      },
      {
        status: 500,
      }
    );
  }
}

function isValidAnswers(
  value: unknown
): value is CvAnalyzerAnswers {
  if (
    typeof value !== "object" ||
    value === null
  ) {
    return false;
  }

  const answers = value as Partial<
    Record<
      keyof CvAnalyzerAnswers,
      unknown
    >
  >;

  return (
    isRequiredText(
      answers.cvText,
      250,
      30000
    ) &&
    isRequiredText(
      answers.targetRole,
      2,
      200
    ) &&
    isOptionalText(
      answers.jobDescription,
      10000
    ) &&
    typeof answers.experienceLevel ===
      "string" &&
    experienceLevels.includes(
      answers.experienceLevel as CvAnalyzerExperienceLevel
    )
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