"use client";

import {
  CheckCircle2,
  LoaderCircle,
  Send,
} from "lucide-react";
import { useState } from "react";

import { trackEvent } from "@/lib/analytics";

type ContactPersonType =
  | "student"
  | "employee"
  | "other"
  | "";

interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  personType: ContactPersonType;
  organizationName: string;
  subject: string;
  message: string;
  website: string;
}

export interface ContactFormTranslations {
  name: string;
  namePlaceholder: string;

  email: string;
  emailPlaceholder: string;

  phone: string;
  phonePlaceholder: string;
  phoneHelp: string;

  personType: string;
  personTypePlaceholder: string;
  studentOption: string;
  employeeOption: string;
  otherOption: string;

  universityName: string;
  universityNamePlaceholder: string;

  companyName: string;
  companyNamePlaceholder: string;

  otherOrganization: string;
  otherOrganizationPlaceholder: string;

  optional: string;

  subject: string;
  subjectPlaceholder: string;

  message: string;
  messagePlaceholder: string;

  submit: string;
  submitting: string;

  requiredError: string;
  emailError: string;
  phoneError: string;
  personTypeError: string;
  messageLengthError: string;
  requestError: string;

  successTitle: string;
  successDescription: string;
  sendAnother: string;
}

interface ContactFormProps {
  locale: "en" | "ar";
  translations: ContactFormTranslations;
}

const initialValues: ContactFormValues = {
  name: "",
  email: "",
  phone: "",
  personType: "",
  organizationName: "",
  subject: "",
  message: "",
  website: "",
};

export function ContactForm({
  locale,
  translations,
}: Readonly<ContactFormProps>) {
  const [values, setValues] =
    useState<ContactFormValues>(initialValues);

  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] =
    useState(false);
  const [isSubmitted, setIsSubmitted] =
    useState(false);

  async function submitForm(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (
      !values.name.trim() ||
      !values.email.trim() ||
      !values.phone.trim() ||
      !values.personType ||
      !values.subject.trim() ||
      !values.message.trim()
    ) {
      setError(translations.requiredError);
      return;
    }

    if (!isValidEmail(values.email)) {
      setError(translations.emailError);
      return;
    }

    if (!isValidPhone(values.phone)) {
      setError(translations.phoneError);
      return;
    }

    if (!isValidPersonType(values.personType)) {
      setError(translations.personTypeError);
      return;
    }

    if (values.message.trim().length < 30) {
      setError(
        translations.messageLengthError
      );
      return;
    }

    if (isSubmitting) {
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch(
        "/api/contact",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            locale,
            ...values,
          }),
        }
      );

      const data =
        (await response.json()) as {
          success?: boolean;
          error?: string;
        };

      if (!response.ok || !data.success) {
        throw new Error(
          data.error ||
            translations.requestError
        );
      }

      trackEvent("contact_submitted", {
        locale,
      });

      setIsSubmitted(true);
      setValues(initialValues);
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : translations.requestError
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function updateValue(
    key: keyof ContactFormValues,
    value: string
  ) {
    setValues((current) => ({
      ...current,
      [key]: value,
    }));
  }

  function updatePersonType(
    value: ContactPersonType
  ) {
    setValues((current) => ({
      ...current,
      personType: value,
      organizationName: "",
    }));
  }

  if (isSubmitted) {
    return (
      <div
        role="status"
        className="rounded-[var(--radius-xl)] border border-[var(--border-color)] bg-[var(--background-card)] p-8 text-center shadow-[var(--shadow-md)]"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-primary-light)] text-[var(--color-primary)]">
          <CheckCircle2 className="h-7 w-7" />
        </div>

        <h2 className="mt-5 text-2xl font-bold text-[var(--text-primary)]">
          {translations.successTitle}
        </h2>

        <p className="mx-auto mt-3 max-w-xl leading-7 text-[var(--text-secondary)]">
          {translations.successDescription}
        </p>

        <button
          type="button"
          onClick={() =>
            setIsSubmitted(false)
          }
          className="mt-6 inline-flex min-h-11 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-color)] bg-white px-5 font-semibold transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
        >
          {translations.sendAnother}
        </button>
      </div>
    );
  }

  const organizationField =
    getOrganizationField(
      values.personType,
      translations
    );

  return (
    <form
      onSubmit={submitForm}
      className="rounded-[var(--radius-xl)] border border-[var(--border-color)] bg-[var(--background-card)] p-6 shadow-[var(--shadow-md)] sm:p-8"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <FormField
          label={translations.name}
        >
          <input
            type="text"
            autoComplete="name"
            maxLength={150}
            value={values.name}
            onChange={(event) =>
              updateValue(
                "name",
                event.target.value
              )
            }
            placeholder={
              translations.namePlaceholder
            }
            className={inputClassName}
          />
        </FormField>

        <FormField
          label={translations.email}
        >
          <input
            type="email"
            autoComplete="email"
            maxLength={254}
            value={values.email}
            onChange={(event) =>
              updateValue(
                "email",
                event.target.value
              )
            }
            placeholder={
              translations.emailPlaceholder
            }
            className={inputClassName}
          />
        </FormField>

        <FormField
          label={translations.phone}
          helpText={
            translations.phoneHelp
          }
        >
          <input
            type="tel"
            autoComplete="tel"
            maxLength={30}
            value={values.phone}
            onChange={(event) =>
              updateValue(
                "phone",
                event.target.value
              )
            }
            placeholder={
              translations.phonePlaceholder
            }
            className={inputClassName}
          />
        </FormField>

        <FormField
          label={translations.personType}
        >
          <select
            value={values.personType}
            onChange={(event) =>
              updatePersonType(
                event.target
                  .value as ContactPersonType
              )
            }
            className={inputClassName}
          >
            <option value="">
              {
                translations.personTypePlaceholder
              }
            </option>

            <option value="student">
              {translations.studentOption}
            </option>

            <option value="employee">
              {translations.employeeOption}
            </option>

            <option value="other">
              {translations.otherOption}
            </option>
          </select>
        </FormField>
      </div>

      {organizationField ? (
        <div className="mt-6">
          <FormField
            label={`${organizationField.label} (${translations.optional})`}
          >
            <input
              type="text"
              maxLength={200}
              value={
                values.organizationName
              }
              onChange={(event) =>
                updateValue(
                  "organizationName",
                  event.target.value
                )
              }
              placeholder={
                organizationField.placeholder
              }
              className={inputClassName}
            />
          </FormField>
        </div>
      ) : null}

      <div className="mt-6">
        <FormField
          label={translations.subject}
        >
          <input
            type="text"
            maxLength={200}
            value={values.subject}
            onChange={(event) =>
              updateValue(
                "subject",
                event.target.value
              )
            }
            placeholder={
              translations.subjectPlaceholder
            }
            className={inputClassName}
          />
        </FormField>
      </div>

      <div className="mt-6">
        <FormField
          label={translations.message}
        >
          <textarea
            rows={9}
            maxLength={5000}
            value={values.message}
            onChange={(event) =>
              updateValue(
                "message",
                event.target.value
              )
            }
            placeholder={
              translations.messagePlaceholder
            }
            className={inputClassName}
          />

          <div className="mt-2 text-end text-xs text-[var(--text-muted)]">
            {values.message.length}/5000
          </div>
        </FormField>
      </div>

      <div
        aria-hidden="true"
        className="absolute -start-[9999px]"
      >
        <label>
          Website
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(event) =>
              updateValue(
                "website",
                event.target.value
              )
            }
          />
        </label>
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
        className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-primary)] px-6 font-semibold text-white transition-colors hover:bg-[var(--color-primary-dark)] disabled:cursor-wait disabled:opacity-70"
      >
        {isSubmitting ? (
          <LoaderCircle className="h-4 w-4 animate-spin" />
        ) : (
          <Send className="h-4 w-4 rtl:rotate-180" />
        )}

        <span>
          {isSubmitting
            ? translations.submitting
            : translations.submit}
        </span>
      </button>
    </form>
  );
}

function FormField({
  label,
  helpText,
  children,
}: Readonly<{
  label: string;
  helpText?: string;
  children: React.ReactNode;
}>) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-[var(--text-primary)]">
        {label}
      </span>

      {children}

      {helpText ? (
        <span className="mt-2 block text-xs leading-5 text-[var(--text-muted)]">
          {helpText}
        </span>
      ) : null}
    </label>
  );
}

function getOrganizationField(
  personType: ContactPersonType,
  translations: ContactFormTranslations
) {
  if (personType === "student") {
    return {
      label: translations.universityName,
      placeholder:
        translations.universityNamePlaceholder,
    };
  }

  if (personType === "employee") {
    return {
      label: translations.companyName,
      placeholder:
        translations.companyNamePlaceholder,
    };
  }

  if (personType === "other") {
    return {
      label:
        translations.otherOrganization,
      placeholder:
        translations.otherOrganizationPlaceholder,
    };
  }

  return null;
}

function isValidEmail(
  value: string
): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
    value.trim()
  );
}

function isValidPhone(
  value: string
): boolean {
  const normalized = value.replace(
    /[\s()-]/g,
    ""
  );

  return /^\+?\d{7,15}$/.test(
    normalized
  );
}

function isValidPersonType(
  value: string
): value is Exclude<
  ContactPersonType,
  ""
> {
  return [
    "student",
    "employee",
    "other",
  ].includes(value);
}

const inputClassName = [
  "min-h-11 w-full",
  "rounded-[var(--radius-md)]",
  "border border-[var(--border-color)]",
  "bg-white px-3 py-2",
  "text-[var(--text-primary)]",
  "placeholder:text-[var(--text-muted)]",
  "focus:border-[var(--color-primary)]",
  "focus:outline-none",
  "focus:ring-2",
  "focus:ring-[var(--color-primary-light)]",
].join(" ");
