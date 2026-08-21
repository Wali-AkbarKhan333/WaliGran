import { ArrowRight } from "lucide-react";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/Card";
import { Typography } from "@/components/ui/Typography";
import { Link } from "@/i18n/navigation";
import { getLocalizedText } from "@/lib/localization";
import { cn } from "@/lib/utils";
import type { CareerPath } from "@/types/career-path";
import type { Locale } from "@/types/common";

interface RelatedCareerPathsProps {
  locale: Locale;
  careerPaths: readonly CareerPath[];
  actionLabel: string;
}

export function RelatedCareerPaths({
  locale,
  careerPaths,
  actionLabel,
}: Readonly<RelatedCareerPathsProps>) {
  if (careerPaths.length === 0) {
    return null;
  }

  return (
    <div className="grid gap-5 md:grid-cols-2">
      {careerPaths.map((careerPath) => (
        <Card
          key={careerPath.id}
          variant="interactive"
          className="flex h-full flex-col"
        >
          <CardHeader>
            <Typography
              as="h3"
              variant="heading4"
            >
              {getLocalizedText(
                careerPath.title,
                locale
              )}
            </Typography>
          </CardHeader>

          <CardContent className="flex-1">
            <Typography tone="secondary">
              {getLocalizedText(
                careerPath.summary,
                locale
              )}
            </Typography>
          </CardContent>

          <CardFooter>
            <Link
              href={`/career-paths/${careerPath.slug}`}
              className={cn(
                "group inline-flex min-h-10",
                "items-center gap-2",
                "rounded-[var(--radius-md)] px-3",
                "text-sm font-semibold",
                "text-[var(--color-primary)]",
                "hover:bg-[var(--color-primary-light)]",
                "focus-visible:outline-none",
                "focus-visible:ring-2",
                "focus-visible:ring-[var(--color-primary)]"
              )}
            >
              <span>{actionLabel}</span>

              <ArrowRight
                aria-hidden="true"
                focusable="false"
                className={cn(
                  "h-4 w-4",
                  "transition-transform",
                  "group-hover:translate-x-1",
                  "rtl:rotate-180",
                  "rtl:group-hover:-translate-x-1"
                )}
              />
            </Link>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}