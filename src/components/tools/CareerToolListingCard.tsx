import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  BriefcaseBusiness,
  ClipboardCheck,
  FileSearch,
  FileText,
  MessagesSquare,
  Route,
  ScanSearch,
  Sparkles,
  Upload,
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
  CareerTool,
  CareerToolCategory,
} from "@/types/career-tool";
import type { Locale } from "@/types/common";

interface CareerToolListingCardProps {
  tool: CareerTool;
  locale: Locale;
  benefitsLabel: string;
  estimatedTimeLabel: string;
  fileUploadLabel: string;
  viewLabel: string;
}

const categoryIcons: Record<
  CareerToolCategory,
  LucideIcon
> = {
  "career-discovery": Route,
  "application-support": FileText,
  "cv-support": FileSearch,
  "interview-support": MessagesSquare,
  "skills-development": Sparkles,
};

export function CareerToolListingCard({
  tool,
  locale,
  benefitsLabel,
  estimatedTimeLabel,
  fileUploadLabel,
  viewLabel,
}: Readonly<CareerToolListingCardProps>) {
  const Icon =
    categoryIcons[tool.category] ??
    BriefcaseBusiness;

  const benefits = getLocalizedList(
    tool.benefits,
    locale
  ).slice(0, 3);

  const isAvailable =
    tool.availability === "available";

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
                tool.categoryLabel,
                locale
              )}
            </Badge>

            <Badge
              variant={
                isAvailable
                  ? "success"
                  : "default"
              }
            >
              {getLocalizedText(
                tool.availabilityLabel,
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
            href={`/tools/${tool.slug}`}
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
              tool.name,
              locale
            )}
          </Link>
        </Typography>

        <div className="mt-3 flex flex-wrap gap-2">
          <Badge
            variant="default"
            size="sm"
          >
            {getLocalizedText(
              tool.interactionLabel,
              locale
            )}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="flex-1">
        <Typography tone="secondary">
          {getLocalizedText(
            tool.summary,
            locale
          )}
        </Typography>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
            <ClipboardCheck
              aria-hidden="true"
              focusable="false"
              className="h-4 w-4 shrink-0 text-[var(--color-primary)]"
            />

            <span>
              {tool.estimatedMinutes}{" "}
              {estimatedTimeLabel}
            </span>
          </div>

          {tool.acceptsFileUpload ? (
            <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
              <Upload
                aria-hidden="true"
                focusable="false"
                className="h-4 w-4 shrink-0 text-[var(--color-primary)]"
              />

              <span>{fileUploadLabel}</span>
            </div>
          ) : null}
        </div>

        <div className="mt-6">
          <Typography
            variant="label"
            tone="muted"
          >
            {benefitsLabel}
          </Typography>

          <ul className="mt-3 space-y-2">
            {benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-start gap-2 text-sm text-[var(--text-secondary)]"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-primary)]"
                />

                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>

      <CardFooter>
        <Link
          href={`/tools/${tool.slug}`}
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