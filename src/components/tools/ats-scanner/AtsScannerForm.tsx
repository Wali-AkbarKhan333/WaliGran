"use client";

import { LoaderCircle } from "lucide-react";
import { useState } from "react";

import { Typography } from "@/components/ui/Typography";
import { cn } from "@/lib/utils";
import type {
  AtsScannerAnswers,
  AtsScannerExperienceLevel,
} from "@/types/ats-scanner";
import {
  DocumentTextUpload,
  type DocumentTextUploadTranslations,
} from "@/components/tools/document-upload/DocumentTextUpload";

export interface AtsScannerFormTranslations {
  title: string;
  description: string;

  cvText: string;
  cvTextPlaceholder: string;

  targetRole: string;
  targetRolePlaceholder: string;

  jobDescription: string;
  jobDescriptionPlaceholder: string;

  experienceLevel: string;

  scan: string;
  scanning: string;

  requiredError: string;
  cvLengthError: string;
  jobLengthError: string;
  requestError: string;

  documentUpload:
  DocumentTextUploadTranslations;

  experienceOptions: Record<
    AtsScannerExperienceLevel,
    string
  >;
}

interface AtsScannerFormProps {
  translations:
    AtsScannerFormTranslations;

  onComplete: (
    answers: AtsScannerAnswers
  ) => Promise<void>;
}

const initialAnswers: AtsScannerAnswers = {
  cvText: "",
  jobDescription: "",
  targetRole: "",
  experienceLevel: "graduate",
};

export function AtsScannerForm({
  translations,
  onComplete,
}: Readonly<AtsScannerFormProps>) {
  const [answers, setAnswers] =
    useState<AtsScannerAnswers>(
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
      !answers.cvText.trim() ||
      !answers.jobDescription.trim() ||
      !answers.targetRole.trim()
    ) {
      setError(translations.requiredError);
      return;
    }

    if (
      answers.cvText.trim().length < 250
    ) {
      setError(translations.cvLengthError);
      return;
    }

    if (
      answers.jobDescription.trim().length <
      150
    ) {
      setError(
        translations.jobLengthError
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
        <FormField
          label={translations.cvText}
        >
          <DocumentTextUpload
  translations={
    translations.documentUpload
  }
  onTextExtracted={(text) => {
    setAnswers((current) => ({
      ...current,
      cvText: text,
    }));

    setError("");
  }}
/>

<div className="flex items-center gap-4">
  <div className="h-px flex-1 bg-[var(--border-color)]" />

  <span className="text-sm font-semibold text-[var(--text-muted)]">
    OR
  </span>

  <div className="h-px flex-1 bg-[var(--border-color)]" />
</div>
          <textarea
            rows={16}
            value={answers.cvText}
            onChange={(event) =>
              setAnswers((current) => ({
                ...current,
                cvText: event.target.value,
              }))
            }
            placeholder={
              translations.cvTextPlaceholder
            }
            className={inputClassName}
          />
        </FormField>

        <div className="grid gap-6 md:grid-cols-2">
          <FormField
            label={translations.targetRole}
          >
            <input
              type="text"
              value={answers.targetRole}
              onChange={(event) =>
                setAnswers((current) => ({
                  ...current,
                  targetRole:
                    event.target.value,
                }))
              }
              placeholder={
                translations.targetRolePlaceholder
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
                      .value as AtsScannerExperienceLevel,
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
          label={translations.jobDescription}
        >
          <textarea
            rows={12}
            value={answers.jobDescription}
            onChange={(event) =>
              setAnswers((current) => ({
                ...current,
                jobDescription:
                  event.target.value,
              }))
            }
            placeholder={
              translations.jobDescriptionPlaceholder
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
            ? translations.scanning
            : translations.scan}
        </span>
      </button>
    </form>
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