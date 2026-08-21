import type { LucideIcon } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/Card";
import { Typography } from "@/components/ui/Typography";
import { cn } from "@/lib/utils";

interface AudienceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  className?: string;
}

export function AudienceCard({
  title,
  description,
  icon: Icon,
  className,
}: Readonly<AudienceCardProps>) {
  return (
    <Card
      variant="default"
      className={cn(
        "group relative h-full overflow-hidden",
        "transition-[transform,box-shadow,border-color] duration-200",
        "hover:-translate-y-1",
        "hover:border-[var(--color-primary)]",
        "hover:shadow-[var(--shadow-md)]",
        className
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "absolute -end-12 -top-12",
          "h-32 w-32 rounded-full",
          "bg-[var(--color-primary-light)]",
          "opacity-60",
          "transition-transform duration-300",
          "group-hover:scale-110"
        )}
      />

      <CardHeader className="relative">
        <div
          className={cn(
            "flex h-12 w-12 items-center justify-center",
            "rounded-[var(--radius-lg)]",
            "bg-[var(--color-primary-light)]",
            "text-[var(--color-primary)]"
          )}
        >
          <Icon
            aria-hidden="true"
            className="h-6 w-6"
            strokeWidth={1.8}
          />
        </div>

        <Typography
          as="h3"
          variant="heading4"
          className="mt-5"
        >
          {title}
        </Typography>
      </CardHeader>

      <CardContent className="relative">
        <Typography tone="secondary">
          {description}
        </Typography>
      </CardContent>
    </Card>
  );
}