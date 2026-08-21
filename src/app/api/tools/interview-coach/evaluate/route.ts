import { NextResponse } from "next/server";

import {
  createInterviewSessionResult,
  evaluateInterviewAnswer,
} from "@/lib/interview-coach";
import type {
  InterviewCoachAnswerRecord,
  InterviewCoachEvaluation,
  InterviewCoachQuestion,
  InterviewCoachQuestionType,
} from "@/types/interview-coach";
import type { Locale } from "@/types/common";

interface EvaluationRequestBody {
  locale?: unknown;
  question?: unknown;
  answer?: unknown;
}

interface SummaryRequestBody {
  locale?: unknown;
  records?: unknown;
}

const questionTypes: readonly InterviewCoachQuestionType[] = [
  "behavioral",
  "technical",
  "situational",
  "motivation",
];

export async function POST(request: Request) {
  try {
    const body =
      (await request.json()) as EvaluationRequestBody;

    const locale: Locale =
      body.locale === "ar" ? "ar" : "en";

    if (
      !isInterviewQuestion(body.question) ||
      !isRequiredText(body.answer, 120, 12000)
    ) {
      return NextResponse.json(
        {
          error: "Invalid interview answer.",
        },
        {
          status: 400,
        }
      );
    }

    const evaluation = evaluateInterviewAnswer(
      body.question,
      body.answer,
      locale
    );

    return NextResponse.json({
      evaluation,
    });
  } catch {
    return NextResponse.json(
      {
        error: "Unable to evaluate the interview answer.",
      },
      {
        status: 500,
      }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const body =
      (await request.json()) as SummaryRequestBody;

    const locale: Locale =
      body.locale === "ar" ? "ar" : "en";

    if (!isAnswerRecordArray(body.records)) {
      return NextResponse.json(
        {
          error: "Invalid interview session.",
        },
        {
          status: 400,
        }
      );
    }

    const result = createInterviewSessionResult(
      body.records,
      locale
    );

    return NextResponse.json({
      result,
    });
  } catch {
    return NextResponse.json(
      {
        error: "Unable to create the interview summary.",
      },
      {
        status: 500,
      }
    );
  }
}

function isAnswerRecordArray(
  value: unknown
): value is InterviewCoachAnswerRecord[] {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.length <= 10 &&
    value.every(isAnswerRecord)
  );
}

function isAnswerRecord(
  value: unknown
): value is InterviewCoachAnswerRecord {
  if (
    typeof value !== "object" ||
    value === null
  ) {
    return false;
  }

  const record = value as {
    question?: unknown;
    answer?: unknown;
    evaluation?: unknown;
  };

  return (
    isInterviewQuestion(record.question) &&
    isRequiredText(record.answer, 120, 12000) &&
    isEvaluation(record.evaluation)
  );
}

function isInterviewQuestion(
  value: unknown
): value is InterviewCoachQuestion {
  if (
    typeof value !== "object" ||
    value === null
  ) {
    return false;
  }

  const question = value as {
    id?: unknown;
    type?: unknown;
    question?: unknown;
    purpose?: unknown;
    guidance?: unknown;
  };

  return (
    isRequiredText(question.id, 1, 200) &&
    isAllowedQuestionType(question.type) &&
    isRequiredText(question.question, 5, 2000) &&
    isRequiredText(question.purpose, 5, 2000) &&
    Array.isArray(question.guidance) &&
    question.guidance.length > 0 &&
    question.guidance.length <= 10 &&
    question.guidance.every((item) =>
      isRequiredText(item, 2, 1000)
    )
  );
}

function isEvaluation(
  value: unknown
): value is InterviewCoachEvaluation {
  if (
    typeof value !== "object" ||
    value === null
  ) {
    return false;
  }

  const evaluation = value as {
    overallScore?: unknown;
    relevanceScore?: unknown;
    structureScore?: unknown;
    evidenceScore?: unknown;
    clarityScore?: unknown;
    lengthScore?: unknown;
    strengths?: unknown;
    improvements?: unknown;
    recommendedStructure?: unknown;
    improvedAnswerGuidance?: unknown;
    wordCount?: unknown;
    summary?: unknown;
  };

  return (
    isScore(evaluation.overallScore) &&
    isScore(evaluation.relevanceScore) &&
    isScore(evaluation.structureScore) &&
    isScore(evaluation.evidenceScore) &&
    isScore(evaluation.clarityScore) &&
    isScore(evaluation.lengthScore) &&
    isStringArray(evaluation.strengths) &&
    isStringArray(evaluation.improvements) &&
    isStringArray(evaluation.recommendedStructure) &&
    isRequiredText(
      evaluation.improvedAnswerGuidance,
      5,
      5000
    ) &&
    typeof evaluation.wordCount === "number" &&
    Number.isInteger(evaluation.wordCount) &&
    evaluation.wordCount >= 0 &&
    evaluation.wordCount <= 5000 &&
    isRequiredText(evaluation.summary, 5, 5000)
  );
}

function isScore(value: unknown): value is number {
  return (
    typeof value === "number" &&
    Number.isFinite(value) &&
    value >= 0 &&
    value <= 100
  );
}

function isStringArray(
  value: unknown
): value is string[] {
  return (
    Array.isArray(value) &&
    value.length <= 20 &&
    value.every((item) =>
      isRequiredText(item, 1, 2000)
    )
  );
}

function isAllowedQuestionType(
  value: unknown
): value is InterviewCoachQuestionType {
  return (
    typeof value === "string" &&
    questionTypes.includes(
      value as InterviewCoachQuestionType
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