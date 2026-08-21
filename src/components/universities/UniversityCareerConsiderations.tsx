import {
    ArrowDown,
    CircleAlert,
  } from "lucide-react";
  
  import { Typography } from "@/components/ui/Typography";
  import { getLocalizedText } from "@/lib/localization";
  import type { Locale } from "@/types/common";
  import type {
    UniversityCareerConsideration,
  } from "@/types/university";
  
  interface UniversityCareerConsiderationsProps {
    locale: Locale;
    considerations:
      readonly UniversityCareerConsideration[];
  }
  
  export function UniversityCareerConsiderations({
    locale,
    considerations,
  }: Readonly<UniversityCareerConsiderationsProps>) {
    return (
      <ol className="space-y-3">
        {considerations.map(
          (consideration, index) => (
            <li key={consideration.id}>
              <div className="rounded-[var(--radius-lg)] border border-[var(--border-color)] bg-[var(--background-card)] p-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-primary-light)] text-[var(--color-primary)]">
                    <CircleAlert
                      aria-hidden="true"
                      focusable="false"
                      className="h-5 w-5"
                    />
                  </div>
  
                  <div>
                    <Typography
                      as="h3"
                      variant="heading4"
                    >
                      {getLocalizedText(
                        consideration.title,
                        locale
                      )}
                    </Typography>
  
                    <Typography
                      tone="secondary"
                      className="mt-2"
                    >
                      {getLocalizedText(
                        consideration.description,
                        locale
                      )}
                    </Typography>
                  </div>
                </div>
              </div>
  
              {index <
              considerations.length - 1 ? (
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
          )
        )}
      </ol>
    );
  }