"use client";

import { LoaderCircle } from "lucide-react";
import { useState } from "react";

import { Typography } from "@/components/ui/Typography";
import { cn } from "@/lib/utils";
import type {
  InterviewCoachExperienceLevel,
  InterviewCoachQuestionType,
  InterviewCoachSetupAnswers,
} from "@/types/interview-coach";

export interface InterviewCoachSetupTranslations {
  title: string;
  description: string;

  targetRole: string;
  targetRolePlaceholder: string;

  industry: string;
  industryPlaceholder: string;

  experienceLevel: string;
  focusAreas: string;

  jobDescription: string;
  jobDescriptionPlaceholder: string;

  backgroundSummary: string;
  backgroundSummaryPlaceholder: string;

  questionCount: string;

  start: string;
  starting: string;

  requiredError: string;
  focusError: string;
  backgroundLengthError: string;
  requestError: string;

  experienceOptions: Record<
    InterviewCoachExperienceLevel,
    string
  >;

  focusOptions: Record<
    InterviewCoachQuestionType,
    string
  >;
}

interface InterviewCoachSetupProps {
  translations:
    InterviewCoachSetupTranslations;

  onComplete: (
    answers:
      InterviewCoachSetupAnswers
  ) => Promise<void>;
}

const initialAnswers:
  InterviewCoachSetupAnswers = {
    targetRole: "",
    industry: "",

    experienceLevel: "graduate",

    focusAreas: [
      "behavioral",
      "technical",
    ],

    jobDescription: "",
    backgroundSummary: "",

    questionCount: 5,
  };

export function InterviewCoachSetup({
  translations,
  onComplete,
}: Readonly<InterviewCoachSetupProps>) {
  const [answers, setAnswers] =
    useState<InterviewCoachSetupAnswers>(
      initialAnswers
    );

  const [error, setError] = useState("");

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  async function submitForm(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (!answers.targetRole.trim()) {
      setError(translations.requiredError);
      return;
    }

    if (answers.focusAreas.length === 0) {
      setError(translations.focusError);
      return;
    }

    if (
      answers.backgroundSummary.trim()
        .length < 30
    ) {
      setError(
        translations.backgroundLengthError
      );
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      await onComplete(answers);
    } catch {
      setError(translations.requestError);
      setIsSubmitting(false);
    }
  }

  function toggleFocusArea(
    value: InterviewCoachQuestionType
  ) {
    setAnswers((current) => ({
      ...current,

      focusAreas:
        current.focusAreas.includes(value)
          ? current.focusAreas.filter(
              (item) => item !== value
            )
          : [
              ...current.focusAreas,
              value,
            ],
    }));
  }

  return (
    <form onSubmit={submitForm}>
      <Typography
        as="h2"
        variant="heading3"
      >
        {translations.title}
      </Typography>

      <Typography
        tone="secondary"
        className="mt-2"
      >
        {translations.description}
      </Typography>

      <div className="mt-8 space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          <FormField
            label={translations.targetRole}
          >
            <input
              type="text"
              value={answers.targetRole}
              onChange={(event) =>
                updateAnswer(
                  "targetRole",
                  event.target.value
                )
              }
              placeholder={
                translations
                  .targetRolePlaceholder
              }
              className={inputClassName}
            />
          </FormField>

          <FormField
            label={translations.industry}
          >
            <input
              type="text"
              value={answers.industry}
              onChange={(event) =>
                updateAnswer(
                  "industry",
                  event.target.value
                )
              }
              placeholder={
                translations
                  .industryPlaceholder
              }
              className={inputClassName}
            />
          </FormField>

          <FormField
            label={
              translations.experienceLevel
            }
          >
            <select
              value={answers.experienceLevel}
              onChange={(event) =>
                setAnswers((current) => ({
                  ...current,

                  experienceLevel:
                    event.target
                      .value as InterviewCoachExperienceLevel,
                }))
              }
              className={inputClassName}
            >
              {Object.entries(
                translations.experienceOptions
              ).map(([value, label]) => (
                <option
                  key={value}
                  value={value}
                >
                  {label}
                </option>
              ))}
            </select>
          </FormField>

          <FormField
            label={
              translations.questionCount
            }
          >
            <select
              value={answers.questionCount}
              onChange={(event) =>
                setAnswers((current) => ({
                  ...current,

                  questionCount: Number(
                    event.target.value
                  ),
                }))
              }
              className={inputClassName}
            >
              <option value={3}>3</option>
              <option value={5}>5</option>
              <option value={7}>7</option>
            </select>
          </FormField>
        </div>

        <FormField
          label={translations.focusAreas}
        >
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {Object.entries(
              translations.focusOptions
            ).map(([value, label]) => {
              const typedValue =
                value as InterviewCoachQuestionType;

              const selected =
                answers.focusAreas.includes(
                  typedValue
                );

              return (
                <label
                  key={typedValue}
                  className={cn(
                    "flex cursor-pointer items-center gap-3",
                    "rounded-[var(--radius-md)]",
                    "border p-4",
                    selected
                      ? [
                          "border-[var(--color-primary)]",
                          "bg-[var(--color-primary-light)]",
                        ]
                      : [
                          "border-[var(--border-color)]",
                          "bg-white",
                        ]
                  )}
                >
                  <input
                    type="checkbox"
                    checked={selected}
                    onChange={() =>
                      toggleFocusArea(
                        typedValue
                      )
                    }
                    className="h-4 w-4 accent-[var(--color-primary)]"
                  />

                  <span>{label}</span>
                </label>
              );
            })}
          </div>
        </FormField>

        <FormField
          label={
            translations.backgroundSummary
          }
        >
          <textarea
            rows={6}
            value={
              answers.backgroundSummary
            }
            onChange={(event) =>
              updateAnswer(
                "backgroundSummary",
                event.target.value
              )
            }
            placeholder={
              translations
                .backgroundSummaryPlaceholder
            }
            className={inputClassName}
          />
        </FormField>

        <FormField
          label={
            translations.jobDescription
          }
        >
          <textarea
            rows={9}
            value={answers.jobDescription}
            onChange={(event) =>
              updateAnswer(
                "jobDescription",
                event.target.value
              )
            }
            placeholder={
              translations
                .jobDescriptionPlaceholder
            }
            className={inputClassName}
          />
        </FormField>
      </div>

      {error ? (
        <p
          role="alert"
          className="mt-6 rounded-[var(--radius-md)] border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
        >
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className={cn(
          "mt-8 inline-flex min-h-12 items-center justify-center gap-2",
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
          <LoaderCircle
            aria-hidden="true"
            className="h-4 w-4 animate-spin"
          />
        ) : null}

        <span>
          {isSubmitting
            ? translations.starting
            : translations.start}
        </span>
      </button>
    </form>
  );

  function updateAnswer<
    Key extends keyof InterviewCoachSetupAnswers
  >(
    key: Key,
    value:
      InterviewCoachSetupAnswers[Key]
  ) {
    setAnswers((current) => ({
      ...current,
      [key]: value,
    }));
  }
}

interface FormFieldProps {
  label: string;
  children: React.ReactNode;
}

function FormField({
  label,
  children,
}: Readonly<FormFieldProps>) {
  return (
    <div>
      <div className="mb-2 text-sm font-semibold">
        {label}
      </div>

      {children}
    </div>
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