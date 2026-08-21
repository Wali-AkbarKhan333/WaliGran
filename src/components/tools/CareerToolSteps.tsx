import {
    ArrowDown,
    ListChecks,
  } from "lucide-react";
  
  import { Typography } from "@/components/ui/Typography";
  import { getLocalizedText } from "@/lib/localization";
  import type {
    CareerToolStep,
  } from "@/types/career-tool";
  import type { Locale } from "@/types/common";
  
  interface CareerToolStepsProps {
    locale: Locale;
    steps: readonly CareerToolStep[];
    stepLabel: string;
  }
  
  export function CareerToolSteps({
    locale,
    steps,
    stepLabel,
  }: Readonly<CareerToolStepsProps>) {
    return (
      <ol className="space-y-3">
        {steps.map((step, index) => (
          <li key={step.id}>
            <div className="rounded-[var(--radius-lg)] border border-[var(--border-color)] bg-[var(--background-card)] p-5">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-primary-light)] text-[var(--color-primary)]">
                  <ListChecks
                    aria-hidden="true"
                    focusable="false"
                    className="h-5 w-5"
                  />
                </div>
  
                <div>
                  <Typography
                    variant="label"
                    tone="muted"
                  >
                    {stepLabel} {index + 1}
                  </Typography>
  
                  <Typography
                    as="h3"
                    variant="heading4"
                    className="mt-1"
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