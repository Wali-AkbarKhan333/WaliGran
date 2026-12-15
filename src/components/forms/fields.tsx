"use client";

import { CheckCircle2, LoaderCircle } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

import { WhatsAppLink } from "@/components/common/WhatsAppLink";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export type ContactMethod = "whatsapp" | "phone" | "email";

export const formPanelClass =
  "rounded-[2rem] border border-[var(--border-color)] bg-white p-5 text-[var(--text-primary)] shadow-[0_24px_60px_rgba(10,42,72,0.18)] sm:p-8";

const controlClass = [
  "block min-h-12 w-full rounded-[var(--radius-md)] border border-[var(--gray-500)]",
  "bg-white px-3.5 py-2.5 text-base text-[var(--text-primary)]",
  "placeholder:text-[var(--gray-500)]",
  "focus:border-[var(--color-primary)] focus:outline-none",
  "focus:ring-2 focus:ring-[var(--color-primary)]/40",
  "aria-[invalid=true]:border-[var(--color-danger)]",
  "aria-[invalid=true]:bg-[#fff7f7]",
].join(" ");

export interface ControlProps {
  id: string;
  className: string;
  "aria-invalid": boolean | undefined;
  "aria-describedby": string | undefined;
}

interface FieldProps {
  id: string;
  label: string;
  /** Shown after the label when the field can be skipped. */
  optional?: string;
  help?: string;
  error?: string;
  children: (props: ControlProps) => ReactNode;
}

export function Field({
  id,
  label,
  optional,
  help,
  error,
  children,
}: Readonly<FieldProps>) {
  const helpId = `${id}-help`;
  const errorId = `${id}-error`;

  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-semibold">
        {label}
        {optional ? (
          <span className="font-normal text-[var(--text-secondary)]">
            {" "}
            ({optional})
          </span>
        ) : null}
      </label>

      {children({
        id,
        className: controlClass,
        "aria-invalid": error ? true : undefined,
        "aria-describedby":
          [help && helpId, error && errorId].filter(Boolean).join(" ") ||
          undefined,
      })}

      <FieldError id={errorId}>{error}</FieldError>

      {help ? (
        <p id={helpId} className="mt-1.5 text-sm text-[var(--text-secondary)]">
          {help}
        </p>
      ) : null}
    </div>
  );
}

export function FieldError({
  id,
  children,
}: Readonly<{ id: string; children?: string }>) {
  return children ? (
    <p id={id} className="mt-1.5 text-base font-semibold text-[#b42318]">
      {children}
    </p>
  ) : null;
}

interface ContactFieldsProps {
  /** Prefix for element ids, so both forms can share a page. */
  prefix: string;
  labels: {
    replyBy: string;
    whatsappOption: string;
    phoneOption: string;
    emailOption: string;
    whatsapp: string;
    phone: string;
    phonePlaceholder: string;
    phoneHelp: string;
    email: string;
    emailPlaceholder: string;
  };
  method: ContactMethod;
  phone: string;
  email: string;
  phoneError?: string;
  emailError?: string;
  onMethodChange: (method: ContactMethod) => void;
  onPhoneChange: (value: string) => void;
  onEmailChange: (value: string) => void;
}

/** Pick one way to be reached, then fill in only that one. */
export function ContactFields({
  prefix,
  labels,
  method,
  phone,
  email,
  phoneError,
  emailError,
  onMethodChange,
  onPhoneChange,
  onEmailChange,
}: Readonly<ContactFieldsProps>) {
  const methods: readonly (readonly [ContactMethod, string])[] = [
    ["whatsapp", labels.whatsappOption],
    ["phone", labels.phoneOption],
    ["email", labels.emailOption],
  ];

  return (
    <>
      <fieldset>
        <legend className="mb-2 font-semibold">{labels.replyBy}</legend>
        <div className="grid grid-cols-3 rounded-[var(--radius-md)] bg-[var(--color-primary-light)] p-1">
          {methods.map(([value, label]) => (
            <label
              key={value}
              className="flex min-h-11 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] px-1 text-center font-semibold leading-5 text-[var(--color-primary-deep)] has-[:checked]:bg-[var(--color-primary)] has-[:checked]:text-white has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[var(--color-primary)] has-[:focus-visible]:ring-offset-2"
            >
              <input
                type="radio"
                name={`${prefix}-reply`}
                value={value}
                checked={method === value}
                onChange={() => onMethodChange(value)}
                className="sr-only"
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      {method === "email" ? (
        <EmailField
          id={`${prefix}-email`}
          label={labels.email}
          placeholder={labels.emailPlaceholder}
          value={email}
          error={emailError}
          onChange={onEmailChange}
        />
      ) : (
        <PhoneField
          id={`${prefix}-phone`}
          label={method === "whatsapp" ? labels.whatsapp : labels.phone}
          placeholder={labels.phonePlaceholder}
          help={labels.phoneHelp}
          value={phone}
          error={phoneError}
          onChange={onPhoneChange}
        />
      )}
    </>
  );
}

interface TextFieldProps {
  id: string;
  label: string;
  optional?: string;
  placeholder: string;
  help?: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}

export function EmailField({
  placeholder,
  value,
  onChange,
  ...field
}: Readonly<TextFieldProps>) {
  return (
    <Field {...field}>
      {(control) => (
        <input
          {...control}
          type="email"
          dir="ltr"
          autoComplete="email"
          maxLength={254}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className={cn(control.className, "rtl:text-right")}
        />
      )}
    </Field>
  );
}

export function PhoneField({
  placeholder,
  value,
  onChange,
  ...field
}: Readonly<TextFieldProps>) {
  return (
    <Field {...field}>
      {(control) => (
        <input
          {...control}
          type="tel"
          dir="ltr"
          autoComplete="tel"
          maxLength={30}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className={cn(control.className, "rtl:text-right")}
        />
      )}
    </Field>
  );
}

/** Hidden trap for bots. People never see it or reach it with the keyboard. */
export function Honeypot({
  value,
  onChange,
}: Readonly<{ value: string; onChange: (value: string) => void }>) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute h-px w-px overflow-hidden opacity-0"
    >
      <label>
        Website
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      </label>
    </div>
  );
}

export function SubmitRow({
  label,
  busyLabel,
  isSubmitting,
  note,
  error,
}: Readonly<{
  label: string;
  busyLabel: string;
  isSubmitting: boolean;
  note: string;
  error?: ReactNode;
}>) {
  return (
    <div>
      {error ? (
        <div
          role="alert"
          className="mb-4 rounded-[var(--radius-md)] bg-[#fdecea] p-4 text-[#7a1710]"
        >
          {error}
        </div>
      ) : null}

      <Button
        type="submit"
        size="lg"
        fullWidth
        disabled={isSubmitting}
        leadingIcon={
          isSubmitting ? (
            <LoaderCircle className="h-5 w-5 animate-spin motion-reduce:animate-none" />
          ) : undefined
        }
      >
        {isSubmitting ? busyLabel : label}
      </Button>

      <p className="mt-3 text-center text-[var(--text-secondary)]">{note}</p>
    </div>
  );
}

interface SuccessPanelProps {
  title: string;
  description: string;
  nextTitle: string;
  next: readonly string[];
  whatsapp: { href: string; label: string; placement: string } | null;
  again: string;
  locale: string;
  onAgain: () => void;
}

/** Replaces the form once the request is stored, and takes the focus. */
export function SuccessPanel({
  title,
  description,
  nextTitle,
  next,
  whatsapp,
  again,
  locale,
  onAgain,
}: Readonly<SuccessPanelProps>) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div className={formPanelClass}>
      <CheckCircle2
        aria-hidden="true"
        className="h-12 w-12 text-[var(--color-secondary)]"
      />
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="mt-4 text-balance text-2xl font-bold leading-tight focus:outline-none sm:text-3xl"
      >
        {title}
      </h2>
      <p className="mt-3 text-lg leading-8 text-[var(--gray-700)]">
        {description}
      </p>

      <h3 className="mt-7 text-lg font-bold">{nextTitle}</h3>
      <ul className="mt-2 list-disc space-y-2 ps-5 leading-7 text-[var(--gray-700)] marker:text-[var(--color-accent)]">
        {next.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div className="mt-7 flex flex-col gap-3">
        {whatsapp ? (
          <WhatsAppLink
            href={whatsapp.href}
            label={whatsapp.label}
            locale={locale}
            placement={whatsapp.placement}
          />
        ) : null}
        <Button variant="ghost" onClick={onAgain}>
          {again}
        </Button>
      </div>
    </div>
  );
}

/** Moves the visitor to the first field that needs attention. */
export function focusField(id: string) {
  // Wait for React to show the message (and open the optional section).
  window.setTimeout(() => {
    const field = document.getElementById(id);

    field?.focus({ preventScroll: true });
    field?.scrollIntoView({ block: "center" });
  }, 0);
}
