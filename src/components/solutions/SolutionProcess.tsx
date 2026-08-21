import { ArrowDown } from "lucide-react";

import { Typography } from "@/components/ui/Typography";
import { getLocalizedText } from "@/lib/localization";
import type { Locale } from "@/types/common";
import type { SolutionProcessStep } from "@/types/solution";

interface SolutionProcessProps {
  locale: Locale;
  steps: readonly SolutionProcessStep[];
}

export function SolutionProcess({
  locale,
  steps,
}: Readonly<SolutionProcessProps>) {
  return (
    <ol className="space-y-3">
      {steps.map((step, index) => (
        <li key={step.id}>
          <div className="rounded-[var(--radius-lg)] border border-[var(--border-color)] bg-[var(--background-card)] p-5">
            <div className="flex items-start gap-4">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-light)] text-sm font-bold text-[var(--color-primary)]"
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <div>
                <Typography
                  as="h3"
                  variant="heading4"
                >
                  {getLocalizedText(
                    step.title,
                    locale
                  )}
                </Typography>

                <Typography
                  tone="secondary"
                  className="mt-2"
                >
                  {getLocalizedText(
                    step.description,
                    locale
                  )}
                </Typography>
              </div>
            </div>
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