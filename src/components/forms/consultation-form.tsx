"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useState } from "react";

import {
  ContactFields,
  EmailField,
  Field,
  FieldError,
  Honeypot,
  PhoneField,
  SubmitRow,
  SuccessPanel,
  focusField,
  formPanelClass,
  type ContactMethod,
} from "@/components/forms/fields";
import {
  MESSAGE_MIN,
  NAME_MIN,
  consultationServices,
  isValidEmail,
  isValidPhone,
  normalizePhone,
} from "@/components/forms/validation";
import { Link } from "@/i18n/navigation";
import { trackEvent } from "@/lib/analytics";
import { getWhatsAppHref } from "@/lib/whatsapp";
import type enForms from "@/messages/en/forms.json";

type Copy = (typeof enForms)["ConsultationForm"];

export interface ServiceOption {
  value: string;
  label: string;
  /** Formatted price, for example "485 SAR". */
  price: string;
  note?: string;
}

export interface ServiceGroup {
  label: string;
  options: readonly ServiceOption[];
}

interface ConsultationFormProps {
  locale: "en" | "ar";
  copy: Copy;
  serviceGroups: readonly ServiceGroup[];
}

interface Values {
  name: string;
  email: string;
  phone: string;
  userType: string;
  organizationName: string;
  service: string;
  targetArea: string;
  preferredLanguage: string;
  preferredContactMethod: ContactMethod;
  background: string;
  goals: string;
  preferredDate: string;
  preferredTime: string;
  consent: boolean;
  website: string;
}

type Errors = Partial<Record<keyof Values, string>>;

/** Order on screen, used to find the first field that needs attention. */
const errorOrder: readonly (keyof Values)[] = [
  "name",
  "phone",
  "email",
  "service",
  "goals",
  "consent",
];

export function ConsultationForm({
  locale,
  copy,
  serviceGroups,
}: Readonly<ConsultationFormProps>) {
  const emptyValues: Values = {
    name: "",
    email: "",
    phone: "",
    userType: "",
    organizationName: "",
    service: "",
    targetArea: "",
    preferredLanguage: locale,
    preferredContactMethod: "whatsapp",
    background: "",
    goals: "",
    preferredDate: "",
    preferredTime: "",
    consent: false,
    website: "",
  };

  const [values, setValues] = useState<Values>(emptyValues);
  const [errors, setErrors] = useState<Errors>({});
  const [showMore, setShowMore] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sentName, setSentName] = useState<string | null>(null);

  const selectService = useCallback((service: string) => {
    setValues((current) => ({ ...current, service }));
    setErrors((current) => ({ ...current, service: undefined }));
  }, []);

  function update<Key extends keyof Values>(key: Key, value: Values[Key]) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function validate(phone: string): Errors {
    const byEmail = values.preferredContactMethod === "email";
    const found: Errors = {};

    if (values.name.trim().length < NAME_MIN) {
      found.name = copy.errors.name;
    }

    // The chosen contact detail is required. The other one only has to be
    // valid if it was filled in.
    if (byEmail ? !isValidEmail(values.email) : values.email.trim() && !isValidEmail(values.email)) {
      found.email = copy.errors.email;
    }

    if (byEmail ? phone && !isValidPhone(phone) : !isValidPhone(phone)) {
      found.phone = copy.errors.phone;
    }

    if (!values.service) {
      found.service = copy.errors.service;
    }

    if (values.goals.trim().length < MESSAGE_MIN) {
      found.goals = copy.errors.goals;
    }

    if (!values.consent) {
      found.consent = copy.errors.consent;
    }

    return found;
  }

  async function submitForm(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    const phone = normalizePhone(values.phone);
    const found = validate(phone);
    const firstError = errorOrder.find((key) => found[key]);

    setErrors(found);
    setHasFailed(false);

    if (firstError) {
      if (
        firstError ===
        (values.preferredContactMethod === "email" ? "phone" : "email")
      ) {
        setShowMore(true);
      }

      focusField(`consult-${firstError}`);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locale, ...values, phone }),
      });

      if (!response.ok) {
        throw new Error(`Status ${response.status}`);
      }

      trackEvent("consultation_submitted", {
        service: values.service,
        locale,
      });

      setSentName(values.name.trim());
      setValues(emptyValues);
      setShowMore(false);
    } catch {
      setHasFailed(true);
    } finally {
      setIsSubmitting(false);
    }
  }

  if (sentName !== null) {
    const href = getWhatsAppHref(
      copy.success.whatsappMessage.replace("{name}", sentName)
    );

    return (
      <SuccessPanel
        title={copy.success.title.replace("{name}", sentName)}
        description={copy.success.description}
        nextTitle={copy.success.nextTitle}
        next={copy.success.next}
        whatsapp={
          href
            ? {
                href,
                label: copy.success.whatsapp,
                placement: "consultation-success",
              }
            : null
        }
        again={copy.success.again}
        locale={locale}
        onAgain={() => setSentName(null)}
      />
    );
  }

  const selectedService = serviceGroups
    .flatMap((group) => group.options)
    .find((option) => option.value === values.service);

  const failureHref = getWhatsAppHref(values.goals || copy.title);

  return (
    <form onSubmit={submitForm} noValidate className={formPanelClass}>
      <Suspense fallback={null}>
        <ServiceFromUrl onSelect={selectService} />
      </Suspense>

      <h2 className="text-2xl font-bold">{copy.title}</h2>
      <p className="mt-1 text-[var(--text-secondary)]">{copy.intro}</p>

      <div className="mt-6 space-y-6">
        <Field id="consult-name" label={copy.name} error={errors.name}>
          {(control) => (
            <input
              {...control}
              type="text"
              autoComplete="name"
              maxLength={150}
              value={values.name}
              onChange={(event) => update("name", event.target.value)}
            />
          )}
        </Field>

        <ContactFields
          prefix="consult"
          labels={copy.contact}
          method={values.preferredContactMethod}
          phone={values.phone}
          email={values.email}
          phoneError={errors.phone}
          emailError={errors.email}
          onMethodChange={(method) => {
            update("preferredContactMethod", method);
            setErrors((current) => ({
              ...current,
              phone: undefined,
              email: undefined,
            }));
          }}
          onPhoneChange={(value) => update("phone", value)}
          onEmailChange={(value) => update("email", value)}
        />

        <div>
          <Field
            id="consult-service"
            label={copy.service}
            error={errors.service}
          >
            {(control) => (
              <select
                {...control}
                value={values.service}
                onChange={(event) => update("service", event.target.value)}
              >
                <option value="">{copy.servicePlaceholder}</option>
                <option value="other">{copy.serviceUnsure}</option>
                {serviceGroups.map((group) => (
                  <optgroup key={group.label} label={group.label}>
                    {group.options.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label} ({option.price})
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            )}
          </Field>

          <div aria-live="polite">
            {selectedService ? (
              <p className="mt-3 rounded-[var(--radius-md)] bg-[#ffdc94] px-4 py-3 leading-7 text-[#1b1304]">
                <strong>{selectedService.price}</strong>
                {selectedService.note ? ` · ${selectedService.note}` : null}
              </p>
            ) : null}
          </div>
        </div>

        <Field
          id="consult-goals"
          label={copy.goals}
          help={copy.goalsHelp}
          error={errors.goals}
        >
          {(control) => (
            <textarea
              {...control}
              rows={3}
              maxLength={5000}
              value={values.goals}
              onChange={(event) => update("goals", event.target.value)}
              placeholder={copy.goalsPlaceholder}
            />
          )}
        </Field>

        <details
          open={showMore}
          onToggle={(event) => setShowMore(event.currentTarget.open)}
          className="group border-y border-[var(--border-color)]"
        >
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] [&::-webkit-details-marker]:hidden">
            {copy.more}
            <span
              aria-hidden="true"
              className="text-2xl leading-none transition-transform group-open:rotate-45 motion-reduce:transition-none"
            >
              +
            </span>
          </summary>

          <div className="space-y-6 pb-6 pt-1">
            <Field id="consult-targetArea" label={copy.targetArea}>
              {(control) => (
                <input
                  {...control}
                  type="text"
                  maxLength={200}
                  value={values.targetArea}
                  onChange={(event) => update("targetArea", event.target.value)}
                  placeholder={copy.targetAreaPlaceholder}
                />
              )}
            </Field>

            <Field id="consult-background" label={copy.background}>
              {(control) => (
                <textarea
                  {...control}
                  rows={4}
                  maxLength={5000}
                  value={values.background}
                  onChange={(event) => update("background", event.target.value)}
                  placeholder={copy.backgroundPlaceholder}
                />
              )}
            </Field>

            <div className="grid gap-6 sm:grid-cols-2">
              <Field id="consult-userType" label={copy.userType}>
                {(control) => (
                  <select
                    {...control}
                    value={values.userType}
                    onChange={(event) => update("userType", event.target.value)}
                  >
                    <option value="">{copy.choose}</option>
                    <option value="student">{copy.userTypes.student}</option>
                    <option value="graduate">{copy.userTypes.graduate}</option>
                    <option value="employee">{copy.userTypes.employee}</option>
                    <option value="other">{copy.userTypes.other}</option>
                  </select>
                )}
              </Field>

              <Field id="consult-organization" label={copy.organization}>
                {(control) => (
                  <input
                    {...control}
                    type="text"
                    autoComplete="organization"
                    maxLength={200}
                    value={values.organizationName}
                    onChange={(event) =>
                      update("organizationName", event.target.value)
                    }
                  />
                )}
              </Field>
            </div>

            {values.preferredContactMethod === "email" ? (
              <PhoneField
                id="consult-phone"
                label={copy.contact.phone}
                placeholder={copy.contact.phonePlaceholder}
                value={values.phone}
                error={errors.phone}
                onChange={(value) => update("phone", value)}
              />
            ) : (
              <EmailField
                id="consult-email"
                label={copy.contact.email}
                placeholder={copy.contact.emailPlaceholder}
                value={values.email}
                error={errors.email}
                onChange={(value) => update("email", value)}
              />
            )}

            <Field id="consult-language" label={copy.language}>
              {(control) => (
                <select
                  {...control}
                  value={values.preferredLanguage}
                  onChange={(event) =>
                    update("preferredLanguage", event.target.value)
                  }
                >
                  <option value="ar">العربية</option>
                  <option value="en">English</option>
                </select>
              )}
            </Field>

            <div className="grid gap-6 sm:grid-cols-2">
              <Field id="consult-date" label={copy.date}>
                {(control) => (
                  <input
                    {...control}
                    type="date"
                    value={values.preferredDate}
                    onChange={(event) =>
                      update("preferredDate", event.target.value)
                    }
                  />
                )}
              </Field>

              <Field id="consult-time" label={copy.time}>
                {(control) => (
                  <input
                    {...control}
                    type="time"
                    value={values.preferredTime}
                    onChange={(event) =>
                      update("preferredTime", event.target.value)
                    }
                  />
                )}
              </Field>
            </div>
            <p className="text-sm text-[var(--text-secondary)]">
              {copy.timeHelp}
            </p>
          </div>
        </details>

        <div>
          <div className="flex items-start gap-3">
            <input
              id="consult-consent"
              type="checkbox"
              checked={values.consent}
              onChange={(event) => update("consent", event.target.checked)}
              aria-invalid={errors.consent ? true : undefined}
              aria-describedby={
                errors.consent ? "consult-consent-error" : undefined
              }
              className="mt-1 h-6 w-6 shrink-0 accent-[var(--color-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
            />
            <div className="leading-7">
              <label htmlFor="consult-consent">{copy.consent}</label>{" "}
              <Link
                href="/privacy"
                className="font-semibold text-[var(--color-primary)] underline underline-offset-4"
              >
                {copy.privacyLink}
              </Link>
            </div>
          </div>
          <FieldError id="consult-consent-error">{errors.consent}</FieldError>
        </div>

        <Honeypot
          value={values.website}
          onChange={(value) => update("website", value)}
        />

        <SubmitRow
          label={copy.submit}
          busyLabel={copy.submitting}
          isSubmitting={isSubmitting}
          note={copy.submitNote}
          error={
            hasFailed ? (
              <>
                <p>{copy.errors.request}</p>
                {failureHref ? (
                  <a
                    href={failureHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
                  >
                    {copy.errors.requestWhatsapp}
                  </a>
                ) : null}
              </>
            ) : null
          }
        />
      </div>
    </form>
  );
}

/**
 * Selects the service from ?service=. Kept apart so that reading the URL does
 * not stop the form itself from being part of the static HTML.
 */
function ServiceFromUrl({
  onSelect,
}: Readonly<{ onSelect: (service: string) => void }>) {
  const service = useSearchParams().get("service");

  useEffect(() => {
    if (service && consultationServices.includes(service)) {
      onSelect(service);
    }
  }, [service, onSelect]);

  return null;
}
