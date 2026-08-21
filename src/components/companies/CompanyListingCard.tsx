import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  Banknote,
  Building2,
  Cpu,
  Factory,
  HeartPulse,
  Landmark,
  RadioTower,
  Stethoscope,
  Users,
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
import type {
  Company,
  CompanyCategory,
} from "@/types/company";
import type { Locale } from "@/types/common";

interface CompanyListingCardProps {
  company: Company;
  locale: Locale;
  careerAreasLabel: string;
  skillsLabel: string;
  viewLabel: string;
}

const categoryIcons: Record<
  CompanyCategory,
  LucideIcon
> = {
  energy: Zap,
  technology: Cpu,
  telecommunications: RadioTower,
  industrial: Factory,
  "financial-services": Banknote,
  consulting: Users,
  healthcare: HeartPulse,
  "government-related": Landmark,
};

export function CompanyListingCard({
  company,
  locale,
  careerAreasLabel,
  skillsLabel,
  viewLabel,
}: Readonly<CompanyListingCardProps>) {
  const Icon =
    categoryIcons[company.category] ??
    Building2;

  const careerAreas =
    company.careerAreas.slice(0, 3);

  const skills = getLocalizedList(
    company.commonSkills,
    locale
  ).slice(0, 3);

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

          <div className="flex flex-wrap justify-end gap-2">
            <Badge variant="outline">
              {getLocalizedText(
                company.categoryLabel,
                locale
              )}
            </Badge>

            <Badge variant="default">
              {getLocalizedText(
                company.ownershipLabel,
                locale
              )}
            </Badge>
          </div>
        </div>

        <Typography
          as="h2"
          variant="heading4"
          className="mt-6"
        >
          <Link
            href={`/companies/${company.slug}`}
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
              company.name,
              locale
            )}
          </Link>
        </Typography>
      </CardHeader>

      <CardContent className="flex-1">
        <Typography tone="secondary">
          {getLocalizedText(
            company.summary,
            locale
          )}
        </Typography>

        <div className="mt-6">
          <Typography
            variant="label"
            tone="muted"
          >
            {careerAreasLabel}
          </Typography>

          <ul className="mt-3 space-y-2">
            {careerAreas.map((area) => (
              <li
                key={area.id}
                className="flex items-start gap-2 text-sm text-[var(--text-secondary)]"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-primary)]"
                />

                <span>
                  {getLocalizedText(
                    area.title,
                    locale
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6">
          <Typography
            variant="label"
            tone="muted"
          >
            {skillsLabel}
          </Typography>

          <ul className="mt-3 flex flex-wrap gap-2">
            {skills.map((skill) => (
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
          href={`/companies/${company.slug}`}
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