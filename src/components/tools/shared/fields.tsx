"use client";

import type { ReactNode } from "react";

import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { TextInput } from "@/components/ui/TextInput";
import { cn } from "@/lib/utils";

interface FieldProps {
  id: string;
  label: ReactNode;
  hint?: ReactNode;
  error?: string;
}

const controlClass = "border-[#8a94a3] text-base";

function describedBy(id: string, hint: ReactNode, error?: string) {
  return (
    [hint ? `${id}-hint` : "", error ? `${id}-error` : ""]
      .filter(Boolean)
      .join(" ") || undefined
  );
}

export function FieldError({
  id,
  children,
}: Readonly<{ id: string; children?: string }>) {
  return children ? (
    <p id={`${id}-error`} className="mt-1.5 font-medium text-red-700">
      {children}
    </p>
  ) : null;
}

function FieldShell({
  id,
  label,
  hint,
  error,
  children,
}: Readonly<FieldProps & { children: ReactNode }>) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block font-semibold text-[var(--text-primary)]"
      >
        {label}
      </label>
      {children}
      {hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-[var(--text-secondary)]">
          {hint}
        </p>
      ) : null}
      <FieldError id={id}>{error}</FieldError>
    </div>
  );
}

interface TextFieldProps extends FieldProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
  maxLength?: number;
  autoComplete?: string;
  inputMode?: "numeric";
}

/** One line by default, a text area when rows is set. */
export function TextField({
  value,
  onChange,
  placeholder,
  rows,
  maxLength,
  autoComplete,
  inputMode,
  ...field
}: Readonly<TextFieldProps>) {
  const control = {
    id: field.id,
    value,
    placeholder,
    maxLength,
    autoComplete,
    inputMode,
    dir: "auto",
    hasError: Boolean(field.error),
    "aria-describedby": describedBy(field.id, field.hint, field.error),
    className: controlClass,
  };

  return (
    <FieldShell {...field}>
      {rows ? (
        <Textarea
          {...control}
          rows={rows}
          className={cn(controlClass, "block min-h-20")}
          onChange={(event) => onChange(event.target.value)}
        />
      ) : (
        <TextInput
          {...control}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
    </FieldShell>
  );
}

interface SelectFieldProps<Value extends string> extends FieldProps {
  value: Value;
  onChange: (value: Value) => void;
  options: Readonly<Record<Value, string>>;
}

export function SelectField<Value extends string>({
  value,
  onChange,
  options,
  ...field
}: Readonly<SelectFieldProps<Value>>) {
  return (
    <FieldShell {...field}>
      <Select
        id={field.id}
        value={value}
        hasError={Boolean(field.error)}
        aria-describedby={describedBy(field.id, field.hint, field.error)}
        className={controlClass}
        onChange={(event) => onChange(event.target.value as Value)}
      >
        {(Object.entries(options) as [Value, string][]).map(([key, label]) => (
          <option key={key} value={key}>
            {label}
          </option>
        ))}
      </Select>
    </FieldShell>
  );
}

interface ChoiceFieldProps<Value extends string> extends FieldProps {
  type: "checkbox" | "radio";
  values: readonly Value[];
  onChange: (values: Value[]) => void;
  options: Readonly<Record<Value, string>>;
  /** Hide the legend when the step heading already asks the question. */
  hideLabel?: boolean;
  className?: string;
}

/** Large tappable checkboxes or radios. Always reports the full selection. */
export function ChoiceField<Value extends string>({
  type,
  values,
  onChange,
  options,
  hideLabel = false,
  className,
  id,
  label,
  hint,
  error,
}: Readonly<ChoiceFieldProps<Value>>) {
  function toggle(key: Value, checked: boolean) {
    if (type === "radio") {
      onChange([key]);
      return;
    }

    onChange(
      checked ? [...values, key] : values.filter((value) => value !== key)
    );
  }

  return (
    <fieldset
      id={id}
      tabIndex={-1}
      aria-describedby={describedBy(id, hint, error)}
      className="min-w-0 focus:outline-none"
    >
      <legend
        className={
          hideLabel
            ? "sr-only"
            : "mb-1.5 font-semibold text-[var(--text-primary)]"
        }
      >
        {label}
      </legend>
      <div className={cn("grid gap-2", className)}>
        {(Object.entries(options) as [Value, string][]).map(([key, text]) => (
          <label
            key={key}
            className="flex min-h-12 cursor-pointer items-center gap-3 rounded-[var(--radius-md)] border border-[#8a94a3] px-4 py-2 leading-snug text-[var(--text-primary)] transition-colors hover:bg-[var(--gray-50)] has-[:checked]:border-[var(--color-primary)] has-[:checked]:bg-[var(--color-primary-light)] has-[:checked]:font-semibold has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[var(--color-primary)] has-[:focus-visible]:ring-offset-2 motion-reduce:transition-none"
          >
            <input
              type={type}
              name={id}
              checked={values.includes(key)}
              onChange={(event) => toggle(key, event.target.checked)}
              className="h-5 w-5 shrink-0 accent-[var(--color-primary)] focus:outline-none"
            />
            {text}
          </label>
        ))}
      </div>
      {hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-[var(--text-secondary)]">
          {hint}
        </p>
      ) : null}
      <FieldError id={id}>{error}</FieldError>
    </fieldset>
  );
}
