import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  Clock3,
} from "lucide-react";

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

interface ResourceCardProps {
  title: string;
  description: string;
  category: string;
  readTime: string;
  action: string;
  href: string;
  icon: LucideIcon;
}

export function ResourceCard({
  title,
  description,
  category,
  readTime,
  action,
  href,
  icon: Icon,
}: Readonly<ResourceCardProps>) {
  return (
    <Card
      variant="interactive"
      className="group flex h-full flex-col"
    >
      <CardHeader>
        <div className="flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-lg)] bg-[var(--color-primary-light)] text-[var(--color-primary)] transition-colors duration-200 motion-reduce:transition-none group-hover:bg-[var(--color-primary)] group-hover:text-white">
          <Icon
  aria-hidden="true"
  focusable="false"
  className="h-6 w-6"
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

        <div className="mt-6 flex items-center gap-2 text-sm text-[var(--text-muted)]">
        <Clock3
  aria-hidden="true"
  focusable="false"
  className="h-4 w-4"
/>
          {readTime}
        </div>
      </CardContent>

      <CardFooter>
        <ButtonLink
          href={href}
          variant="ghost"
          size="sm"
          className="group/action"
          trailingIcon={
            <ArrowRight
              focusable="false"
              className={cn(
                "h-4 w-4 transition-transform",
                "motion-reduce:transition-none",
                "group-hover/action:translate-x-1",
                "rtl:rotate-180",
                "rtl:group-hover/action:-translate-x-1"
              )}
            />
          }
        >
          {action}
        </ButtonLink>
      </CardFooter>
    </Card>
  );
}