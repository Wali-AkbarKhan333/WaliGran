import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface FormFieldProps {
  id: string;
  label: ReactNode;
  children: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  className?: string;
}

export function FormField({
  id,
  label,
  children,
  description,
  error,
  required = false,
  className,
}: Readonly<FormFieldProps>) {
  return (
    <div className={cn("space-y-2", className)}>
      <label
        htmlFor={id}
        className="block text-sm font-medium text-[var(--text-primary)]"
      >
        {label}

        {required ? (
          <>
            <span
              aria-hidden="true"
              className="ms-1 text-[var(--color-danger)]"
            >
              *
            </span>

            <span className="sr-only"> required</span>
          </>
        ) : null}
      </label>

      {children}

      {description && !error ? (
        <p
          id={`${id}-description`}
          className="text-sm text-[var(--text-muted)]"
        >
          {description}
        </p>
      ) : null}

      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="text-sm text-[var(--color-danger)]"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}