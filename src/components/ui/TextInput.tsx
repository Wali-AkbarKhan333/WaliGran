import type { InputHTMLAttributes } from "react";

import {
  formControlBaseClasses,
  formControlErrorClasses,
} from "@/lib/forms";
import { cn } from "@/lib/utils";

export interface TextInputProps
  extends InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export function TextInput({
  hasError = false,
  className,
  type = "text",
  ...props
}: TextInputProps) {
  return (
    <input
      type={type}
      aria-invalid={hasError || undefined}
      className={cn(
        formControlBaseClasses,
        "min-h-11 rounded-[var(--radius-md)] px-3 py-2",
        hasError && formControlErrorClasses,
        className
      )}
      {...props}
    />
  );
}