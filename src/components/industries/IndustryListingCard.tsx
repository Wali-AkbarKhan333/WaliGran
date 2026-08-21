import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  Banknote,
  Building2,
  Cpu,
  GraduationCap,
  HeartPulse,
  Hotel,
  Landmark,
  RadioTower,
  Wrench,
  Zap,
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
  Industry,
  IndustryCategory,
} from "@/types/industry";

interface IndustryListingCardProps {
  industry: Industry;
  locale: Locale;
  skillsLabel: string;
  viewLabel: string;
}

const categoryIcons: Record<
  IndustryCategory,
  LucideIcon
> = {
  technology: Cpu,
  energy: Zap,
  finance: Banknote,
  healthcare: HeartPulse,
  construction: Wrench,
  government: Landmark,
  telecommunications: RadioTower,
  education: GraduationCap,
  tourism: Hotel,
};

export function IndustryListingCard({
  industry,
  locale,
  skillsLabel,
  viewLabel,
}: Readonly<IndustryListingCardProps>) {
  const Icon =
    categoryIcons[industry.category] ??
    Building2;

  const displayedSkills = getLocalizedList(
    industry.commonSkills,
    locale
  ).slice(0, 4);

  return (
    <Card
      variant="interactive"
      className="group flex h-full flex-col"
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
              "group-hover:text-white"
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
              industry.categoryLabel,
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
            href={`/industries/${industry.slug}`}
            className={cn(
              "rounded-sm",
              "transition-colors duration-200",
              "hover:text-[var(--color-primary)]",
              "focus-visible:outline-none",
              "focus-visible:ring-2",
              "focus-visible:ring-[var(--color-primary)]",
              "focus-visible:ring-offset-2"
            )}
          >
            {getLocalizedText(
              industry.title,
              locale
            )}
          </Link>
        </Typography>
      </CardHeader>

      <CardContent className="flex-1">
        <Typography tone="secondary">
          {getLocalizedText(
            industry.summary,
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
              <li key={skill}>
                <Badge
                  variant="default"
                  size="sm"
                >
                  {skill}
                </Badge>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>

      <CardFooter>
        <Link
          href={`/industries/${industry.slug}`}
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