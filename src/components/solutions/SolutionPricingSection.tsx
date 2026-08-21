import { CheckCircle2 } from "lucide-react";

import { ButtonLink } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/Card";
import { Typography } from "@/components/ui/Typography";

export interface SolutionPricingItem {
  key: string;
  title: string;
  price: string;
  description: string;
  featured?: boolean;
}

interface SolutionPricingSectionProps {
  title: string;
  description: string;
  items: readonly SolutionPricingItem[];
  note?: string;
  includedLabel?: string;
  actionLabel: string;
  
}

export function SolutionPricingSection({
  
  title,
  description,
  items,
  note,
  includedLabel,
  actionLabel,
}: Readonly<SolutionPricingSectionProps>) {
  return (
    <section aria-labelledby="solution-pricing-title">
      <div className="max-w-3xl">
        <Typography
          as="h2"
          id="solution-pricing-title"
          variant="heading3"
        >
          {title}
        </Typography>

        <Typography
          tone="secondary"
          className="mt-4"
        >
          {description}
        </Typography>
      </div>

      <div className="mt-7 grid gap-5 md:grid-cols-2">
        {items.map((item) => (
          <Card
            key={item.title}
            variant="elevated"
            className={
              item.featured
                ? "relative border-[var(--color-primary)]"
                : ""
            }
          >
            <CardHeader>
              <Typography
                as="h3"
                variant="heading4"
              >
                {item.title}
              </Typography>

              <div className="mt-4 text-3xl font-bold text-[var(--color-primary)]">
                {item.price}
              </div>
            </CardHeader>

            <CardContent>
              <Typography tone="secondary">
                {item.description}
              </Typography>

              {includedLabel ? (
  <ul className="mt-5 space-y-2 text-sm text-[var(--text-secondary)]">
    <li className="flex items-start gap-2">
      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-success)]" />
      <span>{includedLabel}</span>
    </li>
  </ul>
) : null}

              <div className="mt-6">
              <ButtonLink
 href={`/consultation?service=${item.key}`}
                  variant={
                    item.featured
                      ? "primary"
                      : "outline"
                  }
                  size="sm"
                >
                  {actionLabel}
                </ButtonLink>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {note ? (
        <div className="mt-6 rounded-[var(--radius-lg)] border border-[var(--border-color)] bg-[var(--background-section)] p-5">
          <Typography
            variant="bodySmall"
            tone="secondary"
            className="leading-6"
          >
            {note}
          </Typography>
        </div>
      ) : null}
    </section>
  );
}
