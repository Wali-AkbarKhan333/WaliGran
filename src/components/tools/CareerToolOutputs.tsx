import {
    FileCheck2,
    Sparkles,
  } from "lucide-react";
  
  import {
    Card,
    CardContent,
    CardHeader,
  } from "@/components/ui/Card";
  import { Typography } from "@/components/ui/Typography";
  import { getLocalizedText } from "@/lib/localization";
  import type {
    CareerToolOutput,
  } from "@/types/career-tool";
  import type { Locale } from "@/types/common";
  
  interface CareerToolOutputsProps {
    locale: Locale;
    outputs: readonly CareerToolOutput[];
  }
  
  export function CareerToolOutputs({
    locale,
    outputs,
  }: Readonly<CareerToolOutputsProps>) {
    return (
      <div className="grid gap-5 md:grid-cols-2">
        {outputs.map((output, index) => {
          const Icon =
            index % 2 === 0
              ? FileCheck2
              : Sparkles;
  
          return (
            <Card
              key={output.id}
              variant="interactive"
              className="h-full"
            >
              <CardHeader>
                <div className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-lg)] bg-[var(--color-primary-light)] text-[var(--color-primary)]">
                  <Icon
                    aria-hidden="true"
                    focusable="false"
                    className="h-5 w-5"
                  />
                </div>
  
                <Typography
                  as="h3"
                  variant="heading4"
                  className="mt-5"
                >
                  {getLocalizedText(
                    output.title,
                    locale
                  )}
                </Typography>
              </CardHeader>
  
              <CardContent>
                <Typography tone="secondary">
                  {getLocalizedText(
                    output.description,
                    locale
                  )}
                </Typography>
              </CardContent>
            </Card>
          );
        })}
      </div>
    );
  }