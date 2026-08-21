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
  CareerAdvisorAnswers,
  CareerAdvisorEducationLevel,
  CareerAdvisorExperienceLevel,
  CareerAdvisorPriority,
  CareerAdvisorWorkPreference,
} from "@/types/career-advisor";

export interface CareerAdvisorQuestionnaireTranslations {
  progress: string;
  step: string;
  of: string;

  previous: string;
  next: string;
  analyze: string;
  analyzing: string;

  requiredMessage: string;
  selectAtLeastOne: string;
  requestError: string;

  steps: {
    background: {
      title: string;
      description: string;
    };
    interests: {
      title: string;
      description: string;
    };
    strengths: {
      title: string;
      description: string;
    };
    preferences: {
      title: string;
      description: string;
    };
    goals: {
      title: string;
      description: string;
    };
  };

  fields: {
    educationLevel: string;
    fieldOfStudy: string;
    fieldOfStudyPlaceholder: string;
    experienceLevel: string;

    interests: string;
    strengths: string;
    priorities: string;

    preferredEnvironment: string;
    preferredEnvironmentPlaceholder: string;

    currentSkills: string;
    currentSkillsPlaceholder: string;

    careerGoal: string;
    careerGoalPlaceholder: string;
  };

  educationOptions: Record<
    CareerAdvisorEducationLevel,
    string
  >;

  experienceOptions: Record<
    CareerAdvisorExperienceLevel,
    string
  >;

  preferenceOptions: Record<
    CareerAdvisorWorkPreference,
    string
  >;

  priorityOptions: Record<
    CareerAdvisorPriority,
    string
  >;
}

interface CareerAdvisorQuestionnaireProps {
  translations:
    CareerAdvisorQuestionnaireTranslations;

  onComplete: (
    answers: CareerAdvisorAnswers
  ) => Promise<void>;
}

const initialAnswers: CareerAdvisorAnswers = {
  educationLevel: "bachelor",
  fieldOfStudy: "",
  experienceLevel: "none",
  interests: [],
  strengths: [],
  priorities: [],
  preferredEnvironment: "",
  currentSkills: "",
  careerGoal: "",
};

const totalSteps = 5;

export function CareerAdvisorQuestionnaire({
  translations,
  onComplete,
}: Readonly<CareerAdvisorQuestionnaireProps>) {
  const [step, setStep] = useState(1);

  const [answers, setAnswers] =
    useState<CareerAdvisorAnswers>(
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
      validateStep(step, answers, translations);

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

  async function submitQuestionnaire() {
    const validationError =
      validateStep(step, answers, translations);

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

      <div>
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
      </div>

      <div className="mt-8">
        {step === 1 ? (
          <BackgroundStep
            answers={answers}
            translations={translations}
            onChange={setAnswers}
          />
        ) : null}

        {step === 2 ? (
          <PreferenceSelectionStep
            label={translations.fields.interests}
            values={answers.interests}
            options={
              translations.preferenceOptions
            }
            onChange={(interests) =>
              setAnswers((current) => ({
                ...current,
                interests,
              }))
            }
          />
        ) : null}

        {step === 3 ? (
          <PreferenceSelectionStep
            label={translations.fields.strengths}
            values={answers.strengths}
            options={
              translations.preferenceOptions
            }
            onChange={(strengths) =>
              setAnswers((current) => ({
                ...current,
                strengths,
              }))
            }
          />
        ) : null}

        {step === 4 ? (
          <PreferencesStep
            answers={answers}
            translations={translations}
            onChange={setAnswers}
          />
        ) : null}

        {step === 5 ? (
          <GoalsStep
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
            onClick={submitQuestionnaire}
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

interface BackgroundStepProps {
  answers: CareerAdvisorAnswers;
  translations:
    CareerAdvisorQuestionnaireTranslations;
  onChange: (
    answers: CareerAdvisorAnswers
  ) => void;
}

function BackgroundStep({
  answers,
  translations,
  onChange,
}: Readonly<BackgroundStepProps>) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <FormField
        label={
          translations.fields.educationLevel
        }
      >
        <select
          value={answers.educationLevel}
          onChange={(event) =>
            onChange({
              ...answers,
              educationLevel:
                event.target
                  .value as CareerAdvisorEducationLevel,
            })
          }
          className={inputClassName}
        >
          {Object.entries(
            translations.educationOptions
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
          translations.fields.experienceLevel
        }
      >
        <select
          value={answers.experienceLevel}
          onChange={(event) =>
            onChange({
              ...answers,
              experienceLevel:
                event.target
                  .value as CareerAdvisorExperienceLevel,
            })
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
        label={translations.fields.fieldOfStudy}
        className="md:col-span-2"
      >
        <input
          type="text"
          value={answers.fieldOfStudy}
          onChange={(event) =>
            onChange({
              ...answers,
              fieldOfStudy: event.target.value,
            })
          }
          placeholder={
            translations.fields
              .fieldOfStudyPlaceholder
          }
          className={inputClassName}
        />
      </FormField>
    </div>
  );
}

interface PreferenceSelectionStepProps {
  label: string;
  values:
    readonly CareerAdvisorWorkPreference[];
  options: Record<
    CareerAdvisorWorkPreference,
    string
  >;
  onChange: (
    values: CareerAdvisorWorkPreference[]
  ) => void;
}

function PreferenceSelectionStep({
  label,
  values,
  options,
  onChange,
}: Readonly<PreferenceSelectionStepProps>) {
  return (
    <fieldset>
      <legend className="sr-only">
        {label}
      </legend>

      <div className="grid gap-4 md:grid-cols-2">
        {Object.entries(options).map(
          ([value, optionLabel]) => {
            const typedValue =
              value as CareerAdvisorWorkPreference;

            const checked =
              values.includes(typedValue);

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
                        typedValue
                      )
                    )
                  }
                  className="mt-1 h-4 w-4 accent-[var(--color-primary)]"
                />

                <span className="font-medium">
                  {optionLabel}
                </span>
              </label>
            );
          }
        )}
      </div>
    </fieldset>
  );
}

interface PreferencesStepProps {
  answers: CareerAdvisorAnswers;
  translations:
    CareerAdvisorQuestionnaireTranslations;
  onChange: (
    answers: CareerAdvisorAnswers
  ) => void;
}

function PreferencesStep({
  answers,
  translations,
  onChange,
}: Readonly<PreferencesStepProps>) {
  return (
    <div className="space-y-7">
      <fieldset>
        <legend className="font-semibold">
          {translations.fields.priorities}
        </legend>

        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(
            translations.priorityOptions
          ).map(([value, label]) => {
            const typedValue =
              value as CareerAdvisorPriority;

            const checked =
              answers.priorities.includes(
                typedValue
              );

            return (
              <label
                key={value}
                className={cn(
                  "flex cursor-pointer items-center gap-3",
                  "rounded-[var(--radius-md)]",
                  "border p-4",
                  checked
                    ? [
                        "border-[var(--color-primary)]",
                        "bg-[var(--color-primary-light)]",
                      ]
                    : "border-[var(--border-color)]"
                )}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() =>
                    onChange({
                      ...answers,
                      priorities:
                        toggleArrayValue(
                          answers.priorities,
                          typedValue
                        ),
                    })
                  }
                  className="h-4 w-4 accent-[var(--color-primary)]"
                />

                <span>{label}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <FormField
        label={
          translations.fields.preferredEnvironment
        }
      >
        <textarea
          rows={4}
          value={answers.preferredEnvironment}
          onChange={(event) =>
            onChange({
              ...answers,
              preferredEnvironment:
                event.target.value,
            })
          }
          placeholder={
            translations.fields
              .preferredEnvironmentPlaceholder
          }
          className={inputClassName}
        />
      </FormField>
    </div>
  );
}

interface GoalsStepProps {
  answers: CareerAdvisorAnswers;
  translations:
    CareerAdvisorQuestionnaireTranslations;
  onChange: (
    answers: CareerAdvisorAnswers
  ) => void;
}

function GoalsStep({
  answers,
  translations,
  onChange,
}: Readonly<GoalsStepProps>) {
  return (
    <div className="space-y-6">
      <FormField
        label={translations.fields.currentSkills}
      >
        <textarea
          rows={5}
          value={answers.currentSkills}
          onChange={(event) =>
            onChange({
              ...answers,
              currentSkills: event.target.value,
            })
          }
          placeholder={
            translations.fields
              .currentSkillsPlaceholder
          }
          className={inputClassName}
        />
      </FormField>

      <FormField
        label={translations.fields.careerGoal}
      >
        <textarea
          rows={5}
          value={answers.careerGoal}
          onChange={(event) =>
            onChange({
              ...answers,
              careerGoal: event.target.value,
            })
          }
          placeholder={
            translations.fields
              .careerGoalPlaceholder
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
  className?: string;
}

function FormField({
  label,
  children,
  className,
}: Readonly<FormFieldProps>) {
  return (
    <label className={className}>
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
  | "background"
  | "interests"
  | "strengths"
  | "preferences"
  | "goals" {
  switch (step) {
    case 1:
      return "background";
    case 2:
      return "interests";
    case 3:
      return "strengths";
    case 4:
      return "preferences";
    default:
      return "goals";
  }
}

function validateStep(
  step: number,
  answers: CareerAdvisorAnswers,
  translations:
    CareerAdvisorQuestionnaireTranslations
): string {
  if (
    step === 1 &&
    !answers.fieldOfStudy.trim()
  ) {
    return translations.requiredMessage;
  }

  if (
    step === 2 &&
    answers.interests.length === 0
  ) {
    return translations.selectAtLeastOne;
  }

  if (
    step === 3 &&
    answers.strengths.length === 0
  ) {
    return translations.selectAtLeastOne;
  }

  if (
    step === 4 &&
    (answers.priorities.length === 0 ||
      !answers.preferredEnvironment.trim())
  ) {
    return translations.requiredMessage;
  }

  if (
    step === 5 &&
    (!answers.currentSkills.trim() ||
      !answers.careerGoal.trim())
  ) {
    return translations.requiredMessage;
  }

  return "";
}