"use client";

import { Languages } from "lucide-react";
import { useSearchParams } from "next/navigation";

import {
  Link,
  usePathname,
} from "@/i18n/navigation";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  locale: string;
  label: string;
  className?: string;
}

export function LanguageSwitcher({
  locale,
  label,
  className,
}: Readonly<LanguageSwitcherProps>) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const nextLocale =
    locale === "ar"
      ? "en"
      : "ar";

  const queryString =
    searchParams.toString();

  const href =
    queryString.length > 0
      ? `${pathname}?${queryString}`
      : pathname;

  return (
    <Link
      href={href}
      locale={nextLocale}
      hrefLang={nextLocale}
      aria-label={label}
      className={cn(
        "inline-flex min-h-10 items-center gap-2",
        "rounded-[var(--radius-md)] px-2 sm:px-3",
        "text-sm font-semibold",
        "text-[var(--text-secondary)]",
        "transition-colors duration-200",
        "hover:bg-[var(--gray-100)]",
        "hover:text-[var(--color-primary)]",
        "focus-visible:outline-none",
        "focus-visible:ring-2",
        "focus-visible:ring-[var(--color-primary)]",
        "focus-visible:ring-offset-2",
        className
      )}
    >
      <Languages
        aria-hidden="true"
        className="hidden h-4 w-4 sm:block"
      />

      <span>
        {locale === "ar"
          ? "English"
          : "العربية"}
      </span>
    </Link>
  );
}