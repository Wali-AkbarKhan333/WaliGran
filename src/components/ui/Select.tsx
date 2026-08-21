import type { SelectHTMLAttributes } from "react";

import { ChevronDown } from "lucide-react";

import {
  formControlBaseClasses,
  formControlErrorClasses,
} from "@/lib/forms";
import { cn } from "@/lib/utils";

export interface SelectProps
  extends SelectHTMLAttributes<HTMLSelectElement> {
  hasError?: boolean;
}

export function Select({
  hasError = false,
  className,
  children,
  ...props
}: SelectProps) {
  return (
    <div className="relative">
      <select
        aria-invalid={hasError || undefined}
        className={cn(
          formControlBaseClasses,
          "min-h-11 appearance-none rounded-[var(--radius-md)] py-2",
          "ps-3 pe-10",
          hasError && formControlErrorClasses,
          className
        )}
        {...props}
      >
        {children}
      </select>

      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute end-3 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--text-muted)]"
      />
    </div>
  );
}