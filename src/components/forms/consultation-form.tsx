"use client";

import {
  CheckCircle2,
  LoaderCircle,
  Send,
} from "lucide-react";
import {
  useEffect,
  useState,
} from "react";

import { trackEvent } from "@/lib/analytics";

import { useSearchParams } from "next/navigation";

type ConsultationUserType =
  | "student"
  | "employee"
  | "graduate"
  | "other"
  | "";

type ConsultationService =
  | "careerConsultation"
  | "careerRoadmap"
  | "courseSelection"
  | "cvWriting"
  | "cvCustomization"
  | "coverLetterWriting"
  | "linkedinCreation"
  | "linkedinReview"
  | "jobSearchStrategy"
  | "applications5"
  | "applications10"
  | "applications20"
  | "mockInterview"
  | "fypDirection"
  | "fypEndToEnd"
  | "portfolioReview"
  | "other"
  | "";

type PreferredLanguage =
  | "en"
  | "ar"
  | "";

type PreferredContactMethod =
  | "whatsapp"
  | "phone"
  | "email"
  | "";

interface ConsultationFormValues {
  name: string;
  email: string;
  phone: string;

  userType: ConsultationUserType;
  organizationName: string;

  service: ConsultationService;
  targetArea: string;

  preferredLanguage: PreferredLanguage;
  preferredContactMethod:
    PreferredContactMethod;

  background: string;
  goals: string;

  preferredDate: string;
  preferredTime: string;

  consent: boolean;
  website: string;
}

export interface ConsultationFormTranslations {
  name: string;
  namePlaceholder: string;

  email: string;
  emailPlaceholder: string;

  phone: string;
  phonePlaceholder: string;
  phoneHelp: string;

  userType: string;
  userTypePlaceholder: string;
  studentOption: string;
  employeeOption: string;
  graduateOption: string;
  otherOption: string;

  universityName: string;
  universityNamePlaceholder: string;

  companyName: string;
  companyNamePlaceholder: string;

  otherOrganization: string;
  otherOrganizationPlaceholder: string;

  optional: string;

  service: string;
  servicePlaceholder: string;

  careerConsultationOption: string;
  careerRoadmapOption: string;
  courseSelectionOption: string;
  cvWritingOption: string;
  cvCustomizationOption: string;
  coverLetterWritingOption: string;
  linkedinCreationOption: string;
  linkedinReviewOption: string;
  jobSearchStrategyOption: string;
  applications5Option: string;
  applications10Option: string;
  applications20Option: string;
  mockInterviewOption: string;
  fypDirectionOption: string;
  fypEndToEndOption: string;
  portfolioReviewOption: string;
  otherServiceOption: string;

  selectedPrice: string;

  targetArea: string;
  targetAreaPlaceholder: string;

  preferredLanguage: string;
  preferredLanguagePlaceholder: string;
  englishOption: string;
  arabicOption: string;

  preferredContactMethod: string;
  preferredContactMethodPlaceholder: string;
  whatsappOption: string;
  phoneOption: string;
  emailOption: string;

  background: string;
  backgroundPlaceholder: string;

  goals: string;
  goalsPlaceholder: string;

  preferredDate: string;
  preferredTime: string;

  consentLabel: string;

  submit: string;
  submitting: string;

  requiredError: string;
  emailError: string;
  phoneError: string;
  backgroundLengthError: string;
  goalsLengthError: string;
  consentError: string;
  requestError: string;

  successTitle: string;
  successDescription: string;
  sendAnother: string;
}

interface ConsultationFormProps {
  locale: "en" | "ar";
  translations:
    ConsultationFormTranslations;
}

const servicePrices: Record<
  Exclude<
    ConsultationService,
    "" | "other"
  >,
  string
> = {
  careerConsultation: "500",
  careerRoadmap: "300",
  courseSelection: "200",
  cvWriting: "250",
  cvCustomization: "250",
  coverLetterWriting: "100",
  linkedinCreation: "400",
  linkedinReview: "150",
  jobSearchStrategy: "200",
  applications5: "250",
  applications10: "485",
  applications20: "900",
  mockInterview: "300",
  fypDirection: "400",
  fypEndToEnd: "1500–3000",
  portfolioReview: "200",
};

const initialValues:
  ConsultationFormValues = {
    name: "",
    email: "",
    phone: "",

    userType: "",
    organizationName: "",

    service: "",
    targetArea: "",

    preferredLanguage: "",
    preferredContactMethod: "",

    background: "",
    goals: "",

    preferredDate: "",
    preferredTime: "",

    consent: false,
    website: "",
  };

export function ConsultationForm({
  locale,
  translations,
}: Readonly<ConsultationFormProps>) {
  const [values, setValues] =
    useState<ConsultationFormValues>(
      initialValues
    );
    

  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] =
    useState(false);
  const [isSubmitted, setIsSubmitted] =
    useState(false);

    const searchParams =
    useSearchParams();

  useEffect(() => {
    const service =
      searchParams.get("service");

    if (
      service &&
      isConsultationService(service)
    ) {
      setValues((current) => ({
        ...current,
        service,
      }));
    }
  }, [searchParams]);

  async function submitForm(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (
      !values.name.trim() ||
      !values.email.trim() ||
      !values.phone.trim() ||
      !values.userType ||
      !values.service ||
      !values.targetArea.trim() ||
      !values.preferredLanguage ||
      !values.preferredContactMethod ||
      !values.background.trim() ||
      !values.goals.trim()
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

    if (
      values.background.trim().length < 40
    ) {
      setError(
        translations.backgroundLengthError
      );
      return;
    }

    if (
      values.goals.trim().length < 30
    ) {
      setError(
        translations.goalsLengthError
      );
      return;
    }

    if (!values.consent) {
      setError(
        translations.consentError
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
        "/api/consultation",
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

      trackEvent("consultation_submitted", {
        service: values.service,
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

  function updateValue<
    Key extends keyof ConsultationFormValues
  >(
    key: Key,
    value: ConsultationFormValues[Key]
  ) {
    setValues((current) => ({
      ...current,
      [key]: value,
    }));
  }

  function updateUserType(
    value: ConsultationUserType
  ) {
    setValues((current) => ({
      ...current,
      userType: value,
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
          {
            translations.successDescription
          }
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
      values.userType,
      translations
    );

  const selectedPrice =
    values.service &&
    values.service !== "other"
      ? servicePrices[values.service]
      : null;

  return (
    <form
      onSubmit={submitForm}
      className="rounded-[var(--radius-xl)] border border-[var(--border-color)] bg-[var(--background-card)] p-6 shadow-[var(--shadow-md)] sm:p-8"
    >
      <div className="grid gap-6 md:grid-cols-2">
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
          label={translations.userType}
        >
          <select
            value={values.userType}
            onChange={(event) =>
              updateUserType(
                event.target
                  .value as ConsultationUserType
              )
            }
            className={inputClassName}
          >
            <option value="">
              {
                translations.userTypePlaceholder
              }
            </option>

            <option value="student">
              {translations.studentOption}
            </option>

            <option value="employee">
              {translations.employeeOption}
            </option>

            <option value="graduate">
              {translations.graduateOption}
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
          label={translations.service}
        >
          <select
            value={values.service}
            onChange={(event) =>
              updateValue(
                "service",
                event.target
                  .value as ConsultationService
              )
            }
            className={inputClassName}
          >
            <option value="">
              {
                translations.servicePlaceholder
              }
            </option>

            <option value="careerConsultation">
              {
                translations.careerConsultationOption
              }
            </option>

            <option value="careerRoadmap">
              {
                translations.careerRoadmapOption
              }
            </option>

            <option value="courseSelection">
              {
                translations.courseSelectionOption
              }
            </option>

            <option value="cvWriting">
              {
                translations.cvWritingOption
              }
            </option>

            <option value="cvCustomization">
              {
                translations.cvCustomizationOption
              }
            </option>

            <option value="coverLetterWriting">
              {
                translations.coverLetterWritingOption
              }
            </option>

            <option value="linkedinCreation">
              {
                translations.linkedinCreationOption
              }
            </option>

            <option value="linkedinReview">
              {
                translations.linkedinReviewOption
              }
            </option>

            <option value="jobSearchStrategy">
              {
                translations.jobSearchStrategyOption
              }
            </option>

            <option value="applications5">
              {
                translations.applications5Option
              }
            </option>

            <option value="applications10">
              {
                translations.applications10Option
              }
            </option>

            <option value="applications20">
              {
                translations.applications20Option
              }
            </option>

            <option value="mockInterview">
              {
                translations.mockInterviewOption
              }
            </option>

            <option value="fypDirection">
              {
                translations.fypDirectionOption
              }
            </option>

            <option value="fypEndToEnd">
              {
                translations.fypEndToEndOption
              }
            </option>

            <option value="portfolioReview">
              {
                translations.portfolioReviewOption
              }
            </option>

            <option value="other">
              {
                translations.otherServiceOption
              }
            </option>
          </select>
        </FormField>

        {selectedPrice ? (
          <div className="mt-3 rounded-[var(--radius-md)] border border-[var(--color-primary)] bg-[var(--color-primary-light)] px-4 py-3 text-sm font-semibold text-[var(--color-primary)]">
            {translations.selectedPrice}:{" "}
            {selectedPrice}{" "}
            {locale === "ar"
              ? "ر.س"
              : "SAR"}
          </div>
        ) : null}
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <FormField
          label={translations.targetArea}
        >
          <input
            type="text"
            maxLength={200}
            value={values.targetArea}
            onChange={(event) =>
              updateValue(
                "targetArea",
                event.target.value
              )
            }
            placeholder={
              translations.targetAreaPlaceholder
            }
            className={inputClassName}
          />
        </FormField>

        <FormField
          label={
            translations.preferredLanguage
          }
        >
          <select
            value={
              values.preferredLanguage
            }
            onChange={(event) =>
              updateValue(
                "preferredLanguage",
                event.target
                  .value as PreferredLanguage
              )
            }
            className={inputClassName}
          >
            <option value="">
              {
                translations.preferredLanguagePlaceholder
              }
            </option>

            <option value="en">
              {translations.englishOption}
            </option>

            <option value="ar">
              {translations.arabicOption}
            </option>
          </select>
        </FormField>

        <FormField
          label={
            translations.preferredContactMethod
          }
        >
          <select
            value={
              values.preferredContactMethod
            }
            onChange={(event) =>
              updateValue(
                "preferredContactMethod",
                event.target
                  .value as PreferredContactMethod
              )
            }
            className={inputClassName}
          >
            <option value="">
              {
                translations.preferredContactMethodPlaceholder
              }
            </option>

            <option value="whatsapp">
              {
                translations.whatsappOption
              }
            </option>

            <option value="phone">
              {translations.phoneOption}
            </option>

            <option value="email">
              {translations.emailOption}
            </option>
          </select>
        </FormField>
      </div>

      <div className="mt-6">
        <FormField
          label={translations.background}
        >
          <textarea
            rows={6}
            maxLength={5000}
            value={values.background}
            onChange={(event) =>
              updateValue(
                "background",
                event.target.value
              )
            }
            placeholder={
              translations.backgroundPlaceholder
            }
            className={inputClassName}
          />
        </FormField>
      </div>

      <div className="mt-6">
        <FormField
          label={translations.goals}
        >
          <textarea
            rows={6}
            maxLength={5000}
            value={values.goals}
            onChange={(event) =>
              updateValue(
                "goals",
                event.target.value
              )
            }
            placeholder={
              translations.goalsPlaceholder
            }
            className={inputClassName}
          />
        </FormField>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <FormField
          label={`${translations.preferredDate} (${translations.optional})`}
        >
          <input
            type="date"
            value={values.preferredDate}
            onChange={(event) =>
              updateValue(
                "preferredDate",
                event.target.value
              )
            }
            className={inputClassName}
          />
        </FormField>

        <FormField
          label={`${translations.preferredTime} (${translations.optional})`}
        >
          <input
            type="time"
            value={values.preferredTime}
            onChange={(event) =>
              updateValue(
                "preferredTime",
                event.target.value
              )
            }
            className={inputClassName}
          />
        </FormField>
      </div>

      <label className="mt-7 flex items-start gap-3">
        <input
          type="checkbox"
          checked={values.consent}
          onChange={(event) =>
            updateValue(
              "consent",
              event.target.checked
            )
          }
          className="mt-1 h-4 w-4 accent-[var(--color-primary)]"
        />

        <span className="text-sm leading-6 text-[var(--text-secondary)]">
          {translations.consentLabel}
        </span>
      </label>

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
  userType: ConsultationUserType,
  translations:
    ConsultationFormTranslations
) {
  if (userType === "student") {
    return {
      label: translations.universityName,
      placeholder:
        translations.universityNamePlaceholder,
    };
  }

  if (userType === "employee") {
    return {
      label: translations.companyName,
      placeholder:
        translations.companyNamePlaceholder,
    };
  }

  if (
    userType === "graduate" ||
    userType === "other"
  ) {
    return {
      label:
        translations.otherOrganization,
      placeholder:
        translations.otherOrganizationPlaceholder,
    };
  }

  return null;
}

function isConsultationService(
  value: string
): value is Exclude<
  ConsultationService,
  ""
> {
  return [
    "careerConsultation",
    "careerRoadmap",
    "courseSelection",
    "cvWriting",
    "cvCustomization",
    "coverLetterWriting",
    "linkedinCreation",
    "linkedinReview",
    "jobSearchStrategy",
    "applications5",
    "applications10",
    "applications20",
    "mockInterview",
    "fypDirection",
    "fypEndToEnd",
    "portfolioReview",
    "other",
  ].includes(value);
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
