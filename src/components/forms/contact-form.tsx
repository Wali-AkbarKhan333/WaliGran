"use client";

import { useState } from "react";

import {
  ContactFields,
  Field,
  Honeypot,
  SubmitRow,
  SuccessPanel,
  focusField,
  formPanelClass,
  type ContactMethod,
} from "@/components/forms/fields";
import {
  MESSAGE_MIN,
  NAME_MIN,
  isValidEmail,
  isValidPhone,
  normalizePhone,
} from "@/components/forms/validation";
import { Link } from "@/i18n/navigation";
import { trackEvent } from "@/lib/analytics";
import { getWhatsAppHref } from "@/lib/whatsapp";
import type enForms from "@/messages/en/forms.json";

type Copy = (typeof enForms)["ContactForm"];

interface ContactFormProps {
  locale: "en" | "ar";
  copy: Copy;
}

interface Values {
  name: string;
  email: string;
  phone: string;
  personType: string;
  organizationName: string;
  subject: string;
  message: string;
  website: string;
}

type Errors = Partial<Record<keyof Values, string>>;

const errorOrder = ["message", "name", "phone", "email"] as const;

export function ContactForm({ locale, copy }: Readonly<ContactFormProps>) {
  const emptyValues: Values = {
    name: "",
    email: "",
    phone: "",
    personType: "",
    organizationName: "",
    subject: copy.subjects[0],
    message: "",
    website: "",
  };

  const [values, setValues] = useState<Values>(emptyValues);
  const [method, setMethod] = useState<ContactMethod>("whatsapp");
  const [errors, setErrors] = useState<Errors>({});
  const [hasFailed, setHasFailed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sentName, setSentName] = useState<string | null>(null);

  function update(key: keyof Values, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  async function submitForm(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    // Only the chosen contact detail is on screen, so only that one is sent.
    const phone = method === "email" ? "" : normalizePhone(values.phone);
    const email = method === "email" ? values.email.trim() : "";
    const found: Errors = {};

    if (values.name.trim().length < NAME_MIN) {
      found.name = copy.errors.name;
    }

    if (method === "email" && !isValidEmail(email)) {
      found.email = copy.errors.email;
    }

    if (method !== "email" && !isValidPhone(phone)) {
      found.phone = copy.errors.phone;
    }

    if (values.message.trim().length < MESSAGE_MIN) {
      found.message = copy.errors.message;
    }

    const firstError = errorOrder.find((key) => found[key]);

    setErrors(found);
    setHasFailed(false);

    if (firstError) {
      focusField(`contact-${firstError}`);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locale, ...values, phone, email }),
      });

      if (!response.ok) {
        throw new Error(`Status ${response.status}`);
      }

      trackEvent("contact_submitted", { locale });

      setSentName(values.name.trim());
      setValues(emptyValues);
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
                placement: "contact-success",
              }
            : null
        }
        again={copy.success.again}
        locale={locale}
        onAgain={() => setSentName(null)}
      />
    );
  }

  return (
    <form onSubmit={submitForm} noValidate className={formPanelClass}>
      <h2 className="text-2xl font-bold">{copy.title}</h2>

      <div className="mt-6 space-y-6">
        <Field id="contact-subject" label={copy.subject}>
          {(control) => (
            <select
              {...control}
              value={values.subject}
              onChange={(event) => update("subject", event.target.value)}
            >
              {copy.subjects.map((subject) => (
                <option key={subject}>{subject}</option>
              ))}
            </select>
          )}
        </Field>

        <Field id="contact-message" label={copy.message} error={errors.message}>
          {(control) => (
            <textarea
              {...control}
              rows={5}
              maxLength={5000}
              value={values.message}
              onChange={(event) => update("message", event.target.value)}
              placeholder={copy.messagePlaceholder}
            />
          )}
        </Field>

        <Field id="contact-name" label={copy.name} error={errors.name}>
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
          prefix="contact"
          labels={copy.contact}
          method={method}
          phone={values.phone}
          email={values.email}
          phoneError={errors.phone}
          emailError={errors.email}
          onMethodChange={(next) => {
            setMethod(next);
            setErrors((current) => ({
              ...current,
              phone: undefined,
              email: undefined,
            }));
          }}
          onPhoneChange={(value) => update("phone", value)}
          onEmailChange={(value) => update("email", value)}
        />

        <Honeypot
          value={values.website}
          onChange={(value) => update("website", value)}
        />

        <SubmitRow
          label={copy.submit}
          busyLabel={copy.submitting}
          isSubmitting={isSubmitting}
          note={copy.submitNote}
          error={hasFailed ? <p>{copy.errors.request}</p> : null}
        />

        <p className="text-center">
          <Link
            href="/privacy"
            className="inline-flex min-h-11 items-center font-semibold text-[var(--color-primary)] underline underline-offset-4"
          >
            {copy.privacyLink}
          </Link>
        </p>
      </div>
    </form>
  );
}
