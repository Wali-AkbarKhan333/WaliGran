"use client";

import {
  ArrowRight,
  CheckCircle2,
  LoaderCircle,
  Lightbulb,
} from "lucide-react";
import { useState } from "react";

import { Badge } from "@/components/ui/Badge";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { Typography } from "@/components/ui/Typography";
import { cn } from "@/lib/utils";
import type {
  InterviewCoachAnswerRecord,
  InterviewCoachEvaluation,
  InterviewCoachQuestion,
} from "@/types/interview-coach";

export interface InterviewCoachSessionTranslations {
  question: string;
  of: string;

  purpose: string;
  answerGuidance: string;

  answerLabel: string;
  answerPlaceholder: string;

  submit: string;
  evaluating: string;

  requiredError: string;
  minimumLengthError: string;
  requestError: string;

  feedbackTitle: string;
  overallScore: string;

  relevance: string;
  structure: string;
  evidence: string;
  clarity: string;
  length: string;
  wordCount: string;

  strengths: string;
  improvements: string;
  recommendedStructure: string;
  improvedGuidance: string;

  nextQuestion: string;
  finishSession: string;
}

interface InterviewCoachSessionProps {
  questions: readonly InterviewCoachQuestion[];

  translations: InterviewCoachSessionTranslations;

  onEvaluate: (
    question: InterviewCoachQuestion,
    answer: string
  ) => Promise<InterviewCoachEvaluation>;

  onComplete: (records: InterviewCoachAnswerRecord[]) => Promise<void>;
}

export function InterviewCoachSession({
  questions,
  translations,
  onEvaluate,
  onComplete,
}: Readonly<InterviewCoachSessionProps>) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const [answer, setAnswer] = useState("");

  const [evaluation, setEvaluation] = useState<InterviewCoachEvaluation | null>(
    null
  );

  const [records, setRecords] = useState<InterviewCoachAnswerRecord[]>([]);

  const [error, setError] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [isCompleting, setIsCompleting] = useState(false);

  const currentQuestion = questions[currentIndex];

  const isLastQuestion = currentIndex === questions.length - 1;

  async function submitAnswer() {
    if (!answer.trim()) {
      setError(translations.requiredError);
      return;
    }

    if (answer.trim().length < 120) {
      setError(translations.minimumLengthError);
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      const result = await onEvaluate(currentQuestion, answer);

      setEvaluation(result);
    } catch {
      setError(translations.requestError);
    } finally {
      setIsSubmitting(false);
    }
  }

  async function continueSession() {
    if (!evaluation || isCompleting) {
      return;
    }
  
    const updatedRecords = [
      ...records,
      {
        question: currentQuestion,
        answer,
        evaluation,
      },
    ];
  
    if (isLastQuestion) {
      setError("");
      setIsCompleting(true);
  
      try {
        await onComplete(updatedRecords);
      } catch {
        setError(translations.requestError);
        setIsCompleting(false);
      }
  
      return;
    }
  
    setRecords(updatedRecords);
    setCurrentIndex((current) => current + 1);
    setAnswer("");
    setEvaluation(null);
    setError("");
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Badge variant="primary">
          {translations.question} {currentIndex + 1} {translations.of}{" "}
          {questions.length}
        </Badge>

        <Badge variant="outline">{currentQuestion.type}</Badge>
      </div>

      <div className="mt-5 h-2 overflow-hidden rounded-full bg-[var(--background-section)]">
        <div
          className="h-full rounded-full bg-[var(--color-primary)] transition-[width]"
          style={{
            width: `${((currentIndex + 1) / questions.length) * 100}%`,
          }}
        />
      </div>

      <Typography as="h2" variant="heading3" className="mt-8">
        {currentQuestion.question}
      </Typography>

      <Card variant="elevated" className="mt-6">
        <CardContent className="p-5">
          <Typography variant="label" tone="muted">
            {translations.purpose}
          </Typography>

          <Typography tone="secondary" className="mt-2">
            {currentQuestion.purpose}
          </Typography>
        </CardContent>
      </Card>

      <Card variant="elevated" className="mt-5">
        <CardHeader>
          <div className="flex items-center gap-3">
            <Lightbulb className="h-5 w-5 text-[var(--color-primary)]" />

            <Typography as="h3" variant="heading4">
              {translations.answerGuidance}
            </Typography>
          </div>
        </CardHeader>

        <CardContent>
          <ul className="space-y-3">
            {currentQuestion.guidance.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary)]" />

                <span>{item}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <div className="mt-7">
        <label>
          <span className="mb-2 block text-sm font-semibold">
            {translations.answerLabel}
          </span>

          <textarea
            rows={12}
            value={answer}
            disabled={Boolean(evaluation)}
            onChange={(event) => setAnswer(event.target.value)}
            placeholder={translations.answerPlaceholder}
            className={cn(
              inputClassName,
              "disabled:bg-[var(--background-section)]"
            )}
          />
        </label>
      </div>

      {error ? (
        <p
          role="alert"
          className="mt-5 rounded-[var(--radius-md)] border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
        >
          {error}
        </p>
      ) : null}

      {!evaluation ? (
        <button
          type="button"
          onClick={submitAnswer}
          disabled={isSubmitting}
          className={cn(
            "mt-6 inline-flex min-h-12 items-center justify-center gap-2",
            "rounded-[var(--radius-md)]",
            "bg-[var(--color-primary)] px-6",
            "font-semibold text-white",
            "transition-colors",
            "hover:bg-[var(--color-primary-dark)]",
            "disabled:cursor-wait",
            "disabled:opacity-70"
          )}
        >
          {isSubmitting ? (
            <LoaderCircle className="h-4 w-4 animate-spin" />
          ) : null}

          <span>
            {isSubmitting ? translations.evaluating : translations.submit}
          </span>
        </button>
      ) : (
        <div className="mt-8">
          <EvaluationPanel
            evaluation={evaluation}
            translations={translations}
          />

<button
  type="button"
  onClick={() => {
    void continueSession();
  }}
  disabled={isCompleting}
  className={cn(
    "mt-6 inline-flex min-h-12 items-center justify-center gap-2",
    "rounded-[var(--radius-md)]",
    "bg-[var(--color-primary)] px-6",
    "font-semibold text-white",
    "transition-colors",
    "hover:bg-[var(--color-primary-dark)]",
    "disabled:cursor-wait",
    "disabled:opacity-70"
  )}
>
  {isCompleting ? (
    <LoaderCircle className="h-4 w-4 animate-spin" />
  ) : null}

  <span>
    {isCompleting
      ? translations.evaluating
      : isLastQuestion
        ? translations.finishSession
        : translations.nextQuestion}
  </span>

  {!isCompleting ? (
    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
  ) : null}
</button>
        </div>
      )}
    </div>
  );
}

function EvaluationPanel({
  evaluation,
  translations,
}: Readonly<{
  evaluation: InterviewCoachEvaluation;

  translations: InterviewCoachSessionTranslations;
}>) {
  const scores = [
    {
      label: translations.relevance,
      value: evaluation.relevanceScore,
    },
    {
      label: translations.structure,
      value: evaluation.structureScore,
    },
    {
      label: translations.evidence,
      value: evaluation.evidenceScore,
    },
    {
      label: translations.clarity,
      value: evaluation.clarityScore,
    },
    {
      label: translations.length,
      value: evaluation.lengthScore,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-[var(--radius-xl)] bg-[var(--color-primary)] p-6 text-white">
        <Typography as="h3" variant="heading3" tone="inverse">
          {translations.feedbackTitle}
        </Typography>

        <Typography tone="inverse" className="mt-3 text-white/85">
          {evaluation.summary}
        </Typography>

        <div className="mt-5 text-4xl font-bold">
          {evaluation.overallScore}/100
        </div>

        <div className="mt-2 text-sm text-white/75">
          {translations.wordCount}: {evaluation.wordCount}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {scores.map((score) => (
          <Card key={score.label} variant="elevated">
            <CardContent className="p-4">
              <Typography variant="bodySmall" tone="muted">
                {score.label}
              </Typography>

              <div className="mt-2 text-2xl font-bold">{score.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <FeedbackList
          title={translations.strengths}
          items={evaluation.strengths}
          positive
        />

        <FeedbackList
          title={translations.improvements}
          items={evaluation.improvements}
        />
      </div>

      <FeedbackList
        title={translations.recommendedStructure}
        items={evaluation.recommendedStructure}
        numbered
      />

      <Card variant="elevated">
        <CardHeader>
          <Typography as="h4" variant="heading4">
            {translations.improvedGuidance}
          </Typography>
        </CardHeader>

        <CardContent>
          <Typography tone="secondary">
            {evaluation.improvedAnswerGuidance}
          </Typography>
        </CardContent>
      </Card>
    </div>
  );
}

function FeedbackList({
  title,
  items,
  positive = false,
  numbered = false,
}: Readonly<{
  title: string;
  items: readonly string[];
  positive?: boolean;
  numbered?: boolean;
}>) {
  return (
    <Card variant="elevated">
      <CardHeader>
        <Typography as="h4" variant="heading4">
          {title}
        </Typography>
      </CardHeader>

      <CardContent>
        {items.length > 0 ? (
          <ol className="space-y-3">
            {items.map((item, index) => (
              <li key={item} className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-light)] text-xs font-bold text-[var(--color-primary)]">
                  {numbered ? index + 1 : positive ? "✓" : "!"}
                </span>

                <span>{item}</span>
              </li>
            ))}
          </ol>
        ) : (
          <Typography tone="muted">-</Typography>
        )}
      </CardContent>
    </Card>
  );
}

const inputClassName = cn(
  "min-h-11 w-full",
  "rounded-[var(--radius-md)]",
  "border border-[var(--border-color)]",
  "bg-white px-3 py-2",
  "text-[var(--text-primary)]",
  "placeholder:text-[var(--text-muted)]",
  "focus:border-[var(--color-primary)]",
  "focus:outline-none",
  "focus:ring-2",
  "focus:ring-[var(--color-primary-light)]"
);
