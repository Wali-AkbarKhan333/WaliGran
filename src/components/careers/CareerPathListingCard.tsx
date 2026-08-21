import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  BarChart3,
  Code2,
  ShieldCheck,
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
  getLocalizedText,
} from "@/lib/localization";
import { cn } from "@/lib/utils";
import type { CareerPath } from "@/types/career-path";
import type { Locale } from "@/types/common";

interface CareerPathListingCardProps {
  careerPath: CareerPath;
  locale: Locale;
  skillsLabel: string;
  viewLabel: string;
}

const careerIcons: Record<string, LucideIcon> = {
  "software-engineer": Code2,
  "data-analyst": BarChart3,
  "cybersecurity-specialist": ShieldCheck,
};

export function CareerPathListingCard({
  careerPath,
  locale,
  skillsLabel,
  viewLabel,
}: Readonly<CareerPathListingCardProps>) {
  const Icon =
    careerIcons[careerPath.slug] ?? Code2;

  const displayedSkills =
    careerPath.skills.slice(0, 3);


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
    "transition-all duration-300",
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
              careerPath.careerFamily.name,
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
  href={`/career-paths/${careerPath.slug}`}
  className={cn(
    "rounded-sm",
    "hover:text-[var(--color-primary)]",
    "focus-visible:outline-none",
    "focus-visible:ring-2",
    "focus-visible:ring-[var(--color-primary)]",
    "focus-visible:ring-offset-2"
  )}
>
  {getLocalizedText(
    careerPath.title,
    locale
  )}
</Link>
        </Typography>
      </CardHeader>

      <CardContent className="flex-1">
        <Typography tone="secondary">
          {getLocalizedText(
            careerPath.summary,
            locale
          )}
        </Typography>

        <div className="mt-6">
          <Typography
            variant="label"
            tone="muted"
          >
            {skillsLabel}
          </Typography>

          <ul className="mt-3 flex flex-wrap gap-2">
            {displayedSkills.map((skill) => (
              <li key={skill.id}>
                <Badge
                  variant="default"
                  size="sm"
                >
                  {getLocalizedText(
                    skill.name,
                    locale
                  )}
                </Badge>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>

      <CardFooter>
      <Link
  href={`/career-paths/${careerPath.slug}`}
  className={cn(
    "group/action inline-flex min-h-10",
    "items-center gap-2",
    "rounded-[var(--radius-md)] px-3",
    "text-sm font-semibold",
    "text-[var(--color-primary)]",
    "transition-colors duration-200",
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