"use client";

import { LoaderCircle } from "lucide-react";
import { useState } from "react";

import { Typography } from "@/components/ui/Typography";
import { cn } from "@/lib/utils";
import type {
  CoverLetterAnswers,
  CoverLetterExperienceLevel,
  CoverLetterTone,
} from "@/types/cover-letter";

export interface CoverLetterFormTranslations {
  title: string;
  description: string;

  applicantName: string;
  applicantNamePlaceholder: string;

  targetRole: string;
  targetRolePlaceholder: string;

  companyName: string;
  companyNamePlaceholder: string;

  experienceLevel: string;
  tone: string;

  professionalSummary: string;
  professionalSummaryPlaceholder: string;

  keySkills: string;
  keySkillsPlaceholder: string;

  achievements: string;
  achievementsPlaceholder: string;

  motivation: string;
  motivationPlaceholder: string;

  jobDescription: string;
  jobDescriptionPlaceholder: string;

  generate: string;
  generating: string;

  requiredError: string;
  minimumDetailError: string;
  requestError: string;

  experienceOptions: Record<
    CoverLetterExperienceLevel,
    string
  >;

  toneOptions: Record<
    CoverLetterTone,
    string
  >;
}

interface CoverLetterFormProps {
  translations:
    CoverLetterFormTranslations;

  onComplete: (
    answers: CoverLetterAnswers
  ) => Promise<void>;
}

const initialAnswers: CoverLetterAnswers = {
  applicantName: "",
  targetRole: "",
  companyName: "",

  experienceLevel: "graduate",
  tone: "professional",

  professionalSummary: "",
  keySkills: "",
  achievements: "",
  motivation: "",
  jobDescription: "",
};

export function CoverLetterForm({
  translations,
  onComplete,
}: Readonly<CoverLetterFormProps>) {
  const [answers, setAnswers] =
    useState<CoverLetterAnswers>(
      initialAnswers
    );

  const [error, setError] = useState("");

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  async function submitForm(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (
      !answers.applicantName.trim() ||
      !answers.targetRole.trim() ||
      !answers.companyName.trim() ||
      !answers.professionalSummary.trim() ||
      !answers.keySkills.trim() ||
      !answers.achievements.trim() ||
      !answers.motivation.trim()
    ) {
      setError(translations.requiredError);
      return;
    }

    const detailedFields = [
      answers.professionalSummary,
      answers.keySkills,
      answers.achievements,
      answers.motivation,
    ];

    if (
      detailedFields.some(
        (value) =>
          value.trim().length < 20
      )
    ) {
      setError(
        translations.minimumDetailError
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
            label={
              translations.applicantName
            }
          >
            <input
              type="text"
              value={answers.applicantName}
              onChange={(event) =>
                updateAnswer(
                  "applicantName",
                  event.target.value
                )
              }
              placeholder={
                translations
                  .applicantNamePlaceholder
              }
              className={inputClassName}
            />
          </FormField>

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
                translations.targetRolePlaceholder
              }
              className={inputClassName}
            />
          </FormField>

          <FormField
            label={translations.companyName}
          >
            <input
              type="text"
              value={answers.companyName}
              onChange={(event) =>
                updateAnswer(
                  "companyName",
                  event.target.value
                )
              }
              placeholder={
                translations.companyNamePlaceholder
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
                      .value as CoverLetterExperienceLevel,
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
        </div>

        <FormField
          label={translations.tone}
        >
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {Object.entries(
              translations.toneOptions
            ).map(([value, label]) => {
              const tone =
                value as CoverLetterTone;

              const selected =
                answers.tone === tone;

              return (
                <label
                  key={tone}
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
                    type="radio"
                    name="cover-letter-tone"
                    value={tone}
                    checked={selected}
                    onChange={() =>
                      setAnswers(
                        (current) => ({
                          ...current,
                          tone,
                        })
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
            translations.professionalSummary
          }
        >
          <textarea
            rows={5}
            value={
              answers.professionalSummary
            }
            onChange={(event) =>
              updateAnswer(
                "professionalSummary",
                event.target.value
              )
            }
            placeholder={
              translations
                .professionalSummaryPlaceholder
            }
            className={inputClassName}
          />
        </FormField>

        <FormField
          label={translations.keySkills}
        >
          <textarea
            rows={4}
            value={answers.keySkills}
            onChange={(event) =>
              updateAnswer(
                "keySkills",
                event.target.value
              )
            }
            placeholder={
              translations.keySkillsPlaceholder
            }
            className={inputClassName}
          />
        </FormField>

        <FormField
          label={translations.achievements}
        >
          <textarea
            rows={5}
            value={answers.achievements}
            onChange={(event) =>
              updateAnswer(
                "achievements",
                event.target.value
              )
            }
            placeholder={
              translations
                .achievementsPlaceholder
            }
            className={inputClassName}
          />
        </FormField>

        <FormField
          label={translations.motivation}
        >
          <textarea
            rows={4}
            value={answers.motivation}
            onChange={(event) =>
              updateAnswer(
                "motivation",
                event.target.value
              )
            }
            placeholder={
              translations
                .motivationPlaceholder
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
            rows={10}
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
            ? translations.generating
            : translations.generate}
        </span>
      </button>
    </form>
  );

  function updateAnswer<
    Key extends keyof CoverLetterAnswers
  >(
    key: Key,
    value: CoverLetterAnswers[Key]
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