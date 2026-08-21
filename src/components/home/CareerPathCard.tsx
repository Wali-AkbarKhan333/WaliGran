import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/Card";
import { Typography } from "@/components/ui/Typography";
import { cn } from "@/lib/utils";

interface CareerPathCardProps {
  title: string;
  description: string;
  category: string;
  demandLabel: string;
  demandValue: string;
  skillsLabel: string;
  skills: readonly string[];
  actionLabel: string;
  href: string;
  icon: LucideIcon;
  className?: string;
}

export function CareerPathCard({
  title,
  description,
  category,
  demandLabel,
  demandValue,
  skillsLabel,
  skills,
  actionLabel,
  href,
  icon: Icon,
  className,
}: Readonly<CareerPathCardProps>) {
  return (
    <Card
      variant="interactive"
      className={cn(
        "group flex h-full flex-col overflow-hidden",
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

          <Badge variant="outline">
            {category}
          </Badge>
        </div>

        <Typography
          as="h3"
          variant="heading4"
          className="mt-6"
        >
          {title}
        </Typography>
      </CardHeader>

      <CardContent className="flex-1">
        <Typography tone="secondary">
          {description}
        </Typography>

        <dl className="mt-6 space-y-5">
          <div>
            <dt className="text-sm font-medium text-[var(--text-muted)]">
              {demandLabel}
            </dt>

            <dd className="mt-2">
              <Badge variant="success">
                {demandValue}
              </Badge>
            </dd>
          </div>

          <div>
            <dt className="text-sm font-medium text-[var(--text-muted)]">
              {skillsLabel}
            </dt>

            <dd className="mt-3 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <Badge
                  key={skill}
                  variant="default"
                  size="sm"
                >
                  {skill}
                </Badge>
              ))}
            </dd>
          </div>
        </dl>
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