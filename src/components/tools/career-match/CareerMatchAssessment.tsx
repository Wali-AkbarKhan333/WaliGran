"use client";

import {
  ArrowLeft,
  ArrowRight,
  LoaderCircle,
} from "lucide-react";
import {
  useMemo,
  useState,
} from "react";

import { Typography } from "@/components/ui/Typography";
import { cn } from "@/lib/utils";
import type {
  CareerMatchAnswers,
  CareerMatchEnvironment,
  CareerMatchPreference,
  CareerMatchSkill,
} from "@/types/career-match";

export interface CareerMatchAssessmentTranslations {
  progress: string;
  step: string;
  of: string;

  previous: string;
  next: string;
  analyze: string;
  analyzing: string;

  selectAtLeastOne: string;
  requiredMessage: string;
  requestError: string;

  steps: {
    interests: {
      title: string;
      description: string;
    };

    skills: {
      title: string;
      description: string;
    };

    environment: {
      title: string;
      description: string;
    };

    reflection: {
      title: string;
      description: string;
    };
  };

  fields: {
    interests: string;
    skills: string;
    environments: string;

    strongestAchievement: string;
    strongestAchievementPlaceholder: string;

    preferredTasks: string;
    preferredTasksPlaceholder: string;

    careerConcern: string;
    careerConcernPlaceholder: string;
  };

  interestOptions: Record<
    CareerMatchPreference,
    string
  >;

  skillOptions: Record<
    CareerMatchSkill,
    string
  >;

  environmentOptions: Record<
    CareerMatchEnvironment,
    string
  >;
}

interface CareerMatchAssessmentProps {
  translations:
    CareerMatchAssessmentTranslations;

  onComplete: (
    answers: CareerMatchAnswers
  ) => Promise<void>;
}

const initialAnswers: CareerMatchAnswers = {
  interests: [],
  skills: [],
  environments: [],

  strongestAchievement: "",
  preferredTasks: "",
  careerConcern: "",
};

const totalSteps = 4;

export function CareerMatchAssessment({
  translations,
  onComplete,
}: Readonly<CareerMatchAssessmentProps>) {
  const [step, setStep] = useState(1);

  const [answers, setAnswers] =
    useState<CareerMatchAnswers>(
      initialAnswers
    );

  const [error, setError] = useState("");

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const progress = useMemo(
    () => Math.round((step / totalSteps) * 100),
    [step]
  );

  const currentStep =
    translations.steps[
      getStepKey(step)
    ];

  function moveNext() {
    const validationError =
      validateStep(
        step,
        answers,
        translations
      );

    if (validationError) {
      setError(validationError);
      return;
    }

    setError("");

    setStep((current) =>
      Math.min(current + 1, totalSteps)
    );
  }

  function movePrevious() {
    setError("");

    setStep((current) =>
      Math.max(current - 1, 1)
    );
  }

  async function submitAssessment() {
    const validationError =
      validateStep(
        step,
        answers,
        translations
      );

    if (validationError) {
      setError(validationError);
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

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center justify-between gap-4 text-sm font-semibold">
          <span>
            {translations.step} {step}{" "}
            {translations.of} {totalSteps}
          </span>

          <span>{progress}%</span>
        </div>

        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          aria-label={translations.progress}
          className="mt-3 h-2 overflow-hidden rounded-full bg-[var(--background-section)]"
        >
          <div
            className="h-full rounded-full bg-[var(--color-primary)] transition-[width] duration-300"
            style={{
              width: `${progress}%`,
            }}
          />
        </div>
      </div>

      <Typography
        as="h2"
        variant="heading3"
      >
        {currentStep.title}
      </Typography>

      <Typography
        tone="secondary"
        className="mt-2"
      >
        {currentStep.description}
      </Typography>

      <div className="mt-8">
        {step === 1 ? (
          <SelectionGrid
            legend={
              translations.fields.interests
            }
            values={answers.interests}
            options={
              translations.interestOptions
            }
            onChange={(interests) =>
              setAnswers((current) => ({
                ...current,
                interests,
              }))
            }
          />
        ) : null}

        {step === 2 ? (
          <SelectionGrid
            legend={
              translations.fields.skills
            }
            values={answers.skills}
            options={
              translations.skillOptions
            }
            onChange={(skills) =>
              setAnswers((current) => ({
                ...current,
                skills,
              }))
            }
          />
        ) : null}

        {step === 3 ? (
          <SelectionGrid
            legend={
              translations.fields.environments
            }
            values={answers.environments}
            options={
              translations.environmentOptions
            }
            onChange={(environments) =>
              setAnswers((current) => ({
                ...current,
                environments,
              }))
            }
          />
        ) : null}

        {step === 4 ? (
          <ReflectionStep
            answers={answers}
            translations={translations}
            onChange={setAnswers}
          />
        ) : null}
      </div>

      {error ? (
        <p
          role="alert"
          className="mt-6 rounded-[var(--radius-md)] border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
        >
          {error}
        </p>
      ) : null}

      <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        <button
          type="button"
          onClick={movePrevious}
          disabled={step === 1 || isSubmitting}
          className={cn(
            "inline-flex min-h-11 items-center justify-center gap-2",
            "rounded-[var(--radius-md)]",
            "border border-[var(--border-color)]",
            "bg-white px-5 font-semibold",
            "transition-colors",
            "hover:border-[var(--color-primary)]",
            "hover:text-[var(--color-primary)]",
            "disabled:cursor-not-allowed",
            "disabled:opacity-50"
          )}
        >
          <ArrowLeft
            aria-hidden="true"
            focusable="false"
            className="h-4 w-4 rtl:rotate-180"
          />

          <span>{translations.previous}</span>
        </button>

        {step < totalSteps ? (
          <button
            type="button"
            onClick={moveNext}
            className={cn(
              "inline-flex min-h-11 items-center justify-center gap-2",
              "rounded-[var(--radius-md)]",
              "bg-[var(--color-primary)]",
              "px-6 font-semibold text-white",
              "transition-colors",
              "hover:bg-[var(--color-primary-dark)]"
            )}
          >
            <span>{translations.next}</span>

            <ArrowRight
              aria-hidden="true"
              focusable="false"
              className="h-4 w-4 rtl:rotate-180"
            />
          </button>
        ) : (
          <button
            type="button"
            onClick={submitAssessment}
            disabled={isSubmitting}
            className={cn(
              "inline-flex min-h-11 items-center justify-center gap-2",
              "rounded-[var(--radius-md)]",
              "bg-[var(--color-primary)]",
              "px-6 font-semibold text-white",
              "transition-colors",
              "hover:bg-[var(--color-primary-dark)]",
              "disabled:cursor-wait",
              "disabled:opacity-70"
            )}
          >
            {isSubmitting ? (
              <LoaderCircle
                aria-hidden="true"
                focusable="false"
                className="h-4 w-4 animate-spin"
              />
            ) : null}

            <span>
              {isSubmitting
                ? translations.analyzing
                : translations.analyze}
            </span>
          </button>
        )}
      </div>
    </div>
  );
}

interface SelectionGridProps<
  Value extends string
> {
  legend: string;
  values: readonly Value[];
  options: Record<Value, string>;
  onChange: (values: Value[]) => void;
}

function SelectionGrid<
  Value extends string
>({
  legend,
  values,
  options,
  onChange,
}: Readonly<SelectionGridProps<Value>>) {
  return (
    <fieldset>
      <legend className="sr-only">
        {legend}
      </legend>

      <div className="grid gap-4 md:grid-cols-2">
        {Object.entries(options).map(
          ([rawValue, rawLabel]) => {
            const value = rawValue as Value;
            const label = rawLabel as string;
            const checked =
              values.includes(value);

            return (
              <label
                key={value}
                className={cn(
                  "flex cursor-pointer items-start gap-3",
                  "rounded-[var(--radius-lg)]",
                  "border p-4",
                  "transition-colors",
                  checked
                    ? [
                        "border-[var(--color-primary)]",
                        "bg-[var(--color-primary-light)]",
                      ]
                    : [
                        "border-[var(--border-color)]",
                        "bg-white",
                        "hover:border-[var(--color-primary)]",
                      ]
                )}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() =>
                    onChange(
                      toggleArrayValue(
                        values,
                        value
                      )
                    )
                  }
                  className="mt-1 h-4 w-4 accent-[var(--color-primary)]"
                />

                <span className="font-medium">
                  {label}
                </span>
              </label>
            );
          }
        )}
      </div>
    </fieldset>
  );
}

interface ReflectionStepProps {
  answers: CareerMatchAnswers;

  translations:
    CareerMatchAssessmentTranslations;

  onChange: (
    answers: CareerMatchAnswers
  ) => void;
}

function ReflectionStep({
  answers,
  translations,
  onChange,
}: Readonly<ReflectionStepProps>) {
  return (
    <div className="space-y-6">
      <FormField
        label={
          translations.fields
            .strongestAchievement
        }
      >
        <textarea
          rows={4}
          value={
            answers.strongestAchievement
          }
          onChange={(event) =>
            onChange({
              ...answers,
              strongestAchievement:
                event.target.value,
            })
          }
          placeholder={
            translations.fields
              .strongestAchievementPlaceholder
          }
          className={inputClassName}
        />
      </FormField>

      <FormField
        label={
          translations.fields.preferredTasks
        }
      >
        <textarea
          rows={4}
          value={answers.preferredTasks}
          onChange={(event) =>
            onChange({
              ...answers,
              preferredTasks:
                event.target.value,
            })
          }
          placeholder={
            translations.fields
              .preferredTasksPlaceholder
          }
          className={inputClassName}
        />
      </FormField>

      <FormField
        label={
          translations.fields.careerConcern
        }
      >
        <textarea
          rows={4}
          value={answers.careerConcern}
          onChange={(event) =>
            onChange({
              ...answers,
              careerConcern:
                event.target.value,
            })
          }
          placeholder={
            translations.fields
              .careerConcernPlaceholder
          }
          className={inputClassName}
        />
      </FormField>
    </div>
  );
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
    <label>
      <span className="mb-2 block text-sm font-semibold">
        {label}
      </span>

      {children}
    </label>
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

function toggleArrayValue<T>(
  values: readonly T[],
  value: T
): T[] {
  return values.includes(value)
    ? values.filter((item) => item !== value)
    : [...values, value];
}

function getStepKey(
  step: number
):
  | "interests"
  | "skills"
  | "environment"
  | "reflection" {
  switch (step) {
    case 1:
      return "interests";

    case 2:
      return "skills";

    case 3:
      return "environment";

    default:
      return "reflection";
  }
}

function validateStep(
  step: number,
  answers: CareerMatchAnswers,
  translations:
    CareerMatchAssessmentTranslations
): string {
  if (
    step === 1 &&
    answers.interests.length === 0
  ) {
    return translations.selectAtLeastOne;
  }

  if (
    step === 2 &&
    answers.skills.length === 0
  ) {
    return translations.selectAtLeastOne;
  }

  if (
    step === 3 &&
    answers.environments.length === 0
  ) {
    return translations.selectAtLeastOne;
  }

  if (
    step === 4 &&
    (!answers.strongestAchievement.trim() ||
      !answers.preferredTasks.trim() ||
      !answers.careerConcern.trim())
  ) {
    return translations.requiredMessage;
  }

  return "";
}