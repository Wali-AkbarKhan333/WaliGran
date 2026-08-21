import { ArrowDown } from "lucide-react";

import { Typography } from "@/components/ui/Typography";
import { getLocalizedText } from "@/lib/localization";
import type { CareerProgressionStep } from "@/types/career-path";
import type { Locale } from "@/types/common";

interface CareerProgressionProps {
  locale: Locale;
  steps: readonly CareerProgressionStep[];
}

export function CareerProgression({
  locale,
  steps,
}: Readonly<CareerProgressionProps>) {
  return (
    <ol className="space-y-3">
      {steps.map((step, index) => (
        <li key={step.id}>
          <div className="rounded-[var(--radius-lg)] border border-[var(--border-color)] bg-[var(--background-card)] p-5">
            <Typography
              as="h3"
              variant="heading4"
            >
              {getLocalizedText(step.title, locale)}
            </Typography>

            {step.description ? (
              <Typography
                tone="secondary"
                className="mt-2"
              >
                {getLocalizedText(
                  step.description,
                  locale
                )}
              </Typography>
            ) : null}
          </div>

          {index < steps.length - 1 ? (
            <div
              aria-hidden="true"
              className="flex justify-center py-2 text-[var(--text-muted)]"
            >
              <ArrowDown
                focusable="false"
                className="h-5 w-5"
              />
            </div>
          ) : null}
        </li>
      ))}
    </ol>
  );
}