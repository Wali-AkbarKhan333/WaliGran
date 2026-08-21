import type { InputHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: ReactNode;
  description?: ReactNode;
  hasError?: boolean;
}

export function Checkbox({
  id,
  label,
  description,
  hasError = false,
  className,
  ...props
}: CheckboxProps) {
  const descriptionId =
    id && description ? `${id}-description` : undefined;

  return (
    <div className={cn("flex items-start gap-3", className)}>
      <input
        id={id}
        type="checkbox"
        aria-invalid={hasError || undefined}
        aria-describedby={descriptionId}
        className={cn(
          "mt-1 h-4 w-4 shrink-0",
          "rounded-[var(--radius-xs)]",
          "border-[var(--border-color)]",
          "accent-[var(--color-primary)]",
          "focus-visible:outline-none",
          "focus-visible:ring-2",
          "focus-visible:ring-[var(--color-primary-light)]",
          hasError && "outline outline-1 outline-[var(--color-danger)]"
        )}
        {...props}
      />

      <div className="min-w-0">
        <label
          htmlFor={id}
          className="cursor-pointer text-sm font-medium text-[var(--text-primary)]"
        >
          {label}
        </label>

        {description ? (
          <p
            id={descriptionId}
            className="mt-1 text-sm text-[var(--text-muted)]"
          >
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}