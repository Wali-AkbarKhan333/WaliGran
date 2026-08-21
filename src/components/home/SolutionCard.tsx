import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";

import { ButtonLink } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/Card";
import { Typography } from "@/components/ui/Typography";
import { cn } from "@/lib/utils";

interface SolutionCardProps {
  title: string;
  description: string;
  category?: string;
  actionLabel: string;
  href: string;
  icon: LucideIcon;
  number: number;
  className?: string;
}

export function SolutionCard({
  title,
  description,
  category,
  actionLabel,
  href,
  icon: Icon,
  number,
  className,
}: Readonly<SolutionCardProps>) {
  return (
    <Card
      variant="interactive"
      className={cn(
        "group flex h-full flex-col",
        className
      )}
    >
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div
            className={cn(
              "flex h-12 w-12 items-center justify-center",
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

          <span
            aria-hidden="true"
            className="text-sm font-bold text-[var(--text-muted)]"
          >
            {String(number).padStart(2, "0")}
          </span>
        </div>

        {category ? (
          <Typography
            variant="label"
            tone="brand"
            className="mt-5"
          >
            {category}
          </Typography>
        ) : null}

        <Typography
          as="h3"
          variant="heading4"
          className={cn(category ? "mt-2" : "mt-6")}
        >
          {title}
        </Typography>
      </CardHeader>

      <CardContent className="flex-1">
        <Typography tone="secondary">
          {description}
        </Typography>
      </CardContent>

      <CardFooter>
        <ButtonLink
          href={href}
          variant="ghost"
          size="sm"
          className="group/action"
        >
          <span>{actionLabel}</span>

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
        </ButtonLink>
      </CardFooter>
    </Card>
  );
}