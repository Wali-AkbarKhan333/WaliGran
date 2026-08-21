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
  SkillsGapAnswers,
  SkillsGapEvidenceLevel,
  SkillsGapSkill,
  SkillsGapSkillRating,
  SkillsGapTargetRole,
  SkillsGapTimeline,
} from "@/types/skills-gap";

export interface SkillsGapAssessmentTranslations {
  progress: string;
  step: string;
  of: string;

  previous: string;
  next: string;
  analyze: string;
  analyzing: string;

  requiredMessage: string;
  selectAtLeastOne: string;
  invalidHours: string;
  requestError: string;

  steps: {
    target: {
      title: string;
      description: string;
    };

    skills: {
      title: string;
      description: string;
    };

    evidence: {
      title: string;
      description: string;
    };

    plan: {
      title: string;
      description: string;
    };
  };

  fields: {
    targetRole: string;
    currentSkills: string;
    additionalSkills: string;
    additionalSkillsPlaceholder: string;

    strongestProject: string;
    strongestProjectPlaceholder: string;

    currentExperience: string;
    currentExperiencePlaceholder: string;

    weeklyHours: string;
    timeline: string;

    developmentGoal: string;
    developmentGoalPlaceholder: string;
  };

  roleOptions: Record<
    SkillsGapTargetRole,
    string
  >;

  skillOptions: Record<
    SkillsGapSkill,
    string
  >;

  evidenceOptions: Record<
    SkillsGapEvidenceLevel,
    string
  >;

  timelineOptions: Record<
    SkillsGapTimeline,
    string
  >;
}

interface SkillsGapAssessmentProps {
  translations:
    SkillsGapAssessmentTranslations;

  onComplete: (
    answers: SkillsGapAnswers
  ) => Promise<void>;
}

const initialAnswers: SkillsGapAnswers = {
  targetRole: "software-engineer",
  currentSkills: [],

  additionalSkills: "",
  strongestProject: "",
  currentExperience: "",

  weeklyHours: 8,
  timeline: "twelve-weeks",
  developmentGoal: "",
};

const totalSteps = 4;

export function SkillsGapAssessment({
  translations,
  onComplete,
}: Readonly<SkillsGapAssessmentProps>) {
  const [step, setStep] = useState(1);

  const [answers, setAnswers] =
    useState<SkillsGapAnswers>(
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
          <TargetStep
            answers={answers}
            translations={translations}
            onChange={setAnswers}
          />
        ) : null}

        {step === 2 ? (
          <SkillsStep
            answers={answers}
            translations={translations}
            onChange={setAnswers}
          />
        ) : null}

        {step === 3 ? (
          <EvidenceStep
            answers={answers}
            translations={translations}
            onChange={setAnswers}
          />
        ) : null}

        {step === 4 ? (
          <PlanStep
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

interface StepProps {
  answers: SkillsGapAnswers;

  translations:
    SkillsGapAssessmentTranslations;

  onChange: (
    answers: SkillsGapAnswers
  ) => void;
}

function TargetStep({
  answers,
  translations,
  onChange,
}: Readonly<StepProps>) {
  return (
    <FormField
      label={translations.fields.targetRole}
    >
      <select
        value={answers.targetRole}
        onChange={(event) =>
          onChange({
            ...answers,

            targetRole:
              event.target
                .value as SkillsGapTargetRole,
          })
        }
        className={inputClassName}
      >
        {Object.entries(
          translations.roleOptions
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
  );
}

function SkillsStep({
  answers,
  translations,
  onChange,
}: Readonly<StepProps>) {
  const selectedSkills = new Map(
    answers.currentSkills.map((item) => [
      item.skill,
      item.level,
    ])
  );

  function updateSkill(
    skill: SkillsGapSkill,
    checked: boolean
  ) {
    if (checked) {
      onChange({
        ...answers,

        currentSkills: [
          ...answers.currentSkills,
          {
            skill,
            level: "basic",
          },
        ],
      });

      return;
    }

    onChange({
      ...answers,

      currentSkills:
        answers.currentSkills.filter(
          (item) => item.skill !== skill
        ),
    });
  }

  return (
    <div className="space-y-7">
      <fieldset>
        <legend className="sr-only">
          {translations.fields.currentSkills}
        </legend>

        <div className="grid gap-4 md:grid-cols-2">
          {Object.entries(
            translations.skillOptions
          ).map(([value, label]) => {
            const skill =
              value as SkillsGapSkill;

            const checked =
              selectedSkills.has(skill);

            return (
              <label
                key={skill}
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
                  onChange={(event) =>
                    updateSkill(
                      skill,
                      event.target.checked
                    )
                  }
                  className="mt-1 h-4 w-4 accent-[var(--color-primary)]"
                />

                <span className="font-medium">
                  {label}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <FormField
        label={
          translations.fields.additionalSkills
        }
      >
        <textarea
          rows={4}
          value={answers.additionalSkills}
          onChange={(event) =>
            onChange({
              ...answers,

              additionalSkills:
                event.target.value,
            })
          }
          placeholder={
            translations.fields
              .additionalSkillsPlaceholder
          }
          className={inputClassName}
        />
      </FormField>
    </div>
  );
}

function EvidenceStep({
  answers,
  translations,
  onChange,
}: Readonly<StepProps>) {
  function updateLevel(
    skill: SkillsGapSkill,
    level: SkillsGapEvidenceLevel
  ) {
    onChange({
      ...answers,

      currentSkills:
        answers.currentSkills.map(
          (item) =>
            item.skill === skill
              ? {
                  ...item,
                  level,
                }
              : item
        ),
    });
  }

  return (
    <div className="space-y-7">
      <div className="grid gap-4 md:grid-cols-2">
        {answers.currentSkills.map(
          (item) => (
            <FormField
              key={item.skill}
              label={
                translations.skillOptions[
                  item.skill
                ]
              }
            >
              <select
                value={item.level}
                onChange={(event) =>
                  updateLevel(
                    item.skill,

                    event.target
                      .value as SkillsGapEvidenceLevel
                  )
                }
                className={inputClassName}
              >
                {Object.entries(
                  translations.evidenceOptions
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
          )
        )}
      </div>

      <FormField
        label={
          translations.fields
            .strongestProject
        }
      >
        <textarea
          rows={4}
          value={answers.strongestProject}
          onChange={(event) =>
            onChange({
              ...answers,

              strongestProject:
                event.target.value,
            })
          }
          placeholder={
            translations.fields
              .strongestProjectPlaceholder
          }
          className={inputClassName}
        />
      </FormField>

      <FormField
        label={
          translations.fields
            .currentExperience
        }
      >
        <textarea
          rows={4}
          value={answers.currentExperience}
          onChange={(event) =>
            onChange({
              ...answers,

              currentExperience:
                event.target.value,
            })
          }
          placeholder={
            translations.fields
              .currentExperiencePlaceholder
          }
          className={inputClassName}
        />
      </FormField>
    </div>
  );
}

function PlanStep({
  answers,
  translations,
  onChange,
}: Readonly<StepProps>) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <FormField
        label={translations.fields.weeklyHours}
      >
        <input
          type="number"
          min={1}
          max={40}
          value={answers.weeklyHours}
          onChange={(event) =>
            onChange({
              ...answers,

              weeklyHours: Number(
                event.target.value
              ),
            })
          }
          className={inputClassName}
        />
      </FormField>

      <FormField
        label={translations.fields.timeline}
      >
        <select
          value={answers.timeline}
          onChange={(event) =>
            onChange({
              ...answers,

              timeline:
                event.target
                  .value as SkillsGapTimeline,
            })
          }
          className={inputClassName}
        >
          {Object.entries(
            translations.timelineOptions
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
          translations.fields.developmentGoal
        }
        className="md:col-span-2"
      >
        <textarea
          rows={5}
          value={answers.developmentGoal}
          onChange={(event) =>
            onChange({
              ...answers,

              developmentGoal:
                event.target.value,
            })
          }
          placeholder={
            translations.fields
              .developmentGoalPlaceholder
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

function getStepKey(
  step: number
):
  | "target"
  | "skills"
  | "evidence"
  | "plan" {
  switch (step) {
    case 1:
      return "target";

    case 2:
      return "skills";

    case 3:
      return "evidence";

    default:
      return "plan";
  }
}

function validateStep(
  step: number,
  answers: SkillsGapAnswers,
  translations:
    SkillsGapAssessmentTranslations
): string {
  if (!answers.targetRole) {
    return translations.requiredMessage;
  }

  if (
    step === 2 &&
    answers.currentSkills.length === 0
  ) {
    return translations.selectAtLeastOne;
  }

  if (
    step === 3 &&
    (!answers.strongestProject.trim() ||
      !answers.currentExperience.trim())
  ) {
    return translations.requiredMessage;
  }

  if (
    step === 4 &&
    (!Number.isFinite(answers.weeklyHours) ||
      answers.weeklyHours < 1 ||
      answers.weeklyHours > 40)
  ) {
    return translations.invalidHours;
  }

  if (
    step === 4 &&
    !answers.developmentGoal.trim()
  ) {
    return translations.requiredMessage;
  }

  return "";
}