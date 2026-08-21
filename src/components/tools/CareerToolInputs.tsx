import {
    CheckCircle2,
    Circle,
  } from "lucide-react";
  
  import {
    Card,
    CardContent,
    CardHeader,
  } from "@/components/ui/Card";
  import { Typography } from "@/components/ui/Typography";
  import { getLocalizedText } from "@/lib/localization";
  import type {
    CareerToolInput,
  } from "@/types/career-tool";
  import type { Locale } from "@/types/common";
  
  interface CareerToolInputsProps {
    locale: Locale;
    inputs: readonly CareerToolInput[];
    requiredLabel: string;
    optionalLabel: string;
  }
  
  export function CareerToolInputs({
    locale,
    inputs,
    requiredLabel,
    optionalLabel,
  }: Readonly<CareerToolInputsProps>) {
    return (
      <div className="grid gap-5 md:grid-cols-2">
        {inputs.map((input) => (
          <Card
            key={input.id}
            variant="interactive"
            className="h-full"
          >
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-lg)] bg-[var(--color-primary-light)] text-[var(--color-primary)]">
                  {input.required ? (
                    <CheckCircle2
                      aria-hidden="true"
                      focusable="false"
                      className="h-5 w-5"
                    />
                  ) : (
                    <Circle
                      aria-hidden="true"
                      focusable="false"
                      className="h-5 w-5"
                    />
                  )}
                </div>
  
                <span className="rounded-full bg-[var(--background-section)] px-3 py-1 text-xs font-semibold text-[var(--text-secondary)]">
                  {input.required
                    ? requiredLabel
                    : optionalLabel}
                </span>
              </div>
  
              <Typography
                as="h3"
                variant="heading4"
                className="mt-5"
              >
                {getLocalizedText(
                  input.label,
                  locale
                )}
              </Typography>
            </CardHeader>
  
            <CardContent>
              <Typography tone="secondary">
                {getLocalizedText(
                  input.description,
                  locale
                )}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }