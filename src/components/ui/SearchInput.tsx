import type { InputHTMLAttributes } from "react";

import { Search } from "lucide-react";

import {
  formControlBaseClasses,
  formControlErrorClasses,
} from "@/lib/forms";
import { cn } from "@/lib/utils";

export interface SearchInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  hasError?: boolean;
}

export function SearchInput({
  hasError = false,
  className,
  ...props
}: SearchInputProps) {
  return (
    <div className="relative">
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute start-3 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--text-muted)]"
      />

      <input
        type="search"
        aria-invalid={hasError || undefined}
        className={cn(
          formControlBaseClasses,
          "min-h-11 rounded-[var(--radius-md)] py-2",
          "ps-10 pe-3",
          hasError && formControlErrorClasses,
          className
        )}
        {...props}
      />
    </div>
  );
}