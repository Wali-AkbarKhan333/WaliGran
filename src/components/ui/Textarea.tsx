import type { TextareaHTMLAttributes } from "react";

import {
  formControlBaseClasses,
  formControlErrorClasses,
} from "@/lib/forms";
import { cn } from "@/lib/utils";

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}

export function Textarea({
  hasError = false,
  className,
  rows = 5,
  ...props
}: TextareaProps) {
  return (
    <textarea
      rows={rows}
      aria-invalid={hasError || undefined}
      className={cn(
        formControlBaseClasses,
        "min-h-28 resize-y rounded-[var(--radius-md)] px-3 py-2",
        hasError && formControlErrorClasses,
        className
      )}
      {...props}
    />
  );
}