import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  Compass,
  FileUser,
  GraduationCap,
  MessageSquareText,
  SearchCheck,
} from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/Card";
import { Typography } from "@/components/ui/Typography";
import { Link } from "@/i18n/navigation";
import {
  getLocalizedList,
  getLocalizedText,
} from "@/lib/localization";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/common";
import type {
  Solution,
  SolutionCategory,
} from "@/types/solution";

interface SolutionListingCardProps {
  solution: Solution;
  locale: Locale;
  outcomesLabel: string;
  viewLabel: string;
}

const categoryIcons: Record<SolutionCategory, LucideIcon> = {
  "career-strategy": Compass,
  "professional-branding": FileUser,
  "job-search": SearchCheck,
  "interview-preparation": MessageSquareText,
  "academic-support": GraduationCap,
};

export function SolutionListingCard({
  solution,
  locale,
  outcomesLabel,
  viewLabel,
}: Readonly<SolutionListingCardProps>) {
  const Icon = categoryIcons[solution.category];
  const outcomes = getLocalizedList(
    solution.outcomes,
    locale
  ).slice(0, 3);

  return (
    <Card
  variant="interactive"
  className={cn(
    "group flex h-full flex-col",
    "transition-all duration-300",
    "motion-reduce:transition-none",
    "hover:-translate-y-1.5",
    "hover:shadow-[var(--shadow-lg)]"
  )}
>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div
            className={cn(
              "flex h-12 w-12 shrink-0 items-center justify-center",
              "rounded-[var(--radius-lg)]",
              "bg-[var(--color-primary-light)]",
              "text-[var(--color-primary)]",
              "transition-colors duration-200",
              "motion-reduce:transition-none",
              "group-hover:bg-[var(--color-primary)]",
              "group-hover:text-white",
              "group-hover:scale-110",
"group-hover:rotate-3"


            )}
          >
            <Icon
              aria-hidden="true"
              focusable="false"
              className="h-6 w-6"
              strokeWidth={1.8}
            />
          </div>

          <Badge variant="outline">
            {getLocalizedText(
              solution.categoryLabel,
              locale
            )}
          </Badge>
        </div>

        <Typography
          as="h2"
          variant="heading4"
          className="mt-6"
        >
          <Link
            href={`/solutions/${solution.slug}`}
            className={cn(
              "rounded-sm",
              "transition-colors",
              "hover:text-[var(--color-primary)]",
              "focus-visible:outline-none",
              "focus-visible:ring-2",
              "focus-visible:ring-[var(--color-primary)]",
              "focus-visible:ring-offset-2"
            )}
          >
            {getLocalizedText(
              solution.title,
              locale
            )}
          </Link>
        </Typography>
      </CardHeader>

      <CardContent className="flex-1">
        <Typography tone="secondary">
          {getLocalizedText(
            solution.summary,
            locale
          )}
        </Typography>

        <div className="mt-6">
          <Typography
            variant="label"
            tone="muted"
          >
            {outcomesLabel}
          </Typography>

          <ul className="mt-3 space-y-2">
            {outcomes.map((outcome) => (
              <li
                key={outcome}
                className="flex items-start gap-2 text-sm text-[var(--text-secondary)]"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-success)]"
                />

                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>

      <CardFooter>
        <Link
          href={`/solutions/${solution.slug}`}
          className={cn(
            "group/action inline-flex min-h-10",
            "items-center gap-2",
            "rounded-[var(--radius-md)] px-3",
            "text-sm font-semibold",
            "text-[var(--color-primary)]",
            "transition-all duration-300",
            "motion-reduce:transition-none",
            "hover:bg-[var(--color-primary-light)]",
            "focus-visible:outline-none",
            "focus-visible:ring-2",
            "focus-visible:ring-[var(--color-primary)]",
            "focus-visible:ring-offset-2"
          )}
        >
          <span>{viewLabel}</span>

          <ArrowRight
            aria-hidden="true"
            focusable="false"
            className={cn(
              "h-4 w-4",
              "transition-transform duration-200",
              "motion-reduce:transition-none",
              "group-hover/action:translate-x-1",
              "rtl:rotate-180",
              "rtl:group-hover/action:-translate-x-1"
            )}
          />
        </Link>
      </CardFooter>
    </Card>
  );
}