import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  BookOpen,
  CheckSquare,
  Clock3,
  FileText,
  LayoutTemplate,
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
import type { Locale } from "@/types/common";
import type {
  Resource,
  ResourceFormat,
} from "@/types/resource";

interface ResourceListingCardProps {
  resource: Resource;
  locale: Locale;
  readingTimeLabel: string;
  viewLabel: string;
}

const formatIcons: Record<ResourceFormat, LucideIcon> = {
  article: FileText,
  guide: BookOpen,
  checklist: CheckSquare,
  template: LayoutTemplate,
};

export function ResourceListingCard({
  resource,
  locale,
  readingTimeLabel,
  viewLabel,
}: Readonly<ResourceListingCardProps>) {
  const Icon = formatIcons[resource.format];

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
                resource.categoryLabel,
                locale
              )}
            </Badge>

            <Badge variant="default">
              {getLocalizedText(
                resource.formatLabel,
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
            href={`/resources/${resource.slug}`}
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
              resource.title,
              locale
            )}
          </Link>
        </Typography>
      </CardHeader>

      <CardContent className="flex-1">
        <Typography tone="secondary">
          {getLocalizedText(
            resource.summary,
            locale
          )}
        </Typography>

        <div className="mt-6 flex items-center gap-2 text-sm text-[var(--text-muted)]">
          <Clock3
            aria-hidden="true"
            focusable="false"
            className="h-4 w-4 shrink-0"
          />

          <span>
            {resource.readingTimeMinutes}{" "}
            {readingTimeLabel}
          </span>
        </div>
      </CardContent>

      <CardFooter>
        <Link
          href={`/resources/${resource.slug}`}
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