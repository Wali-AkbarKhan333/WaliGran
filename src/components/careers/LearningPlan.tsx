import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/page/SectionHeading";
import type { CareerPathDetails } from "@/content/career-paths/career-path-details";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/common";

const tones = [
  { panel: "bg-[#cfe5f6] text-[#0b2740]", result: "bg-white/70" },
  { panel: "bg-[#ffdc94] text-[#1b1304]", result: "bg-white/60" },
  { panel: "bg-[#c5e8d5] text-[#0c2b1d]", result: "bg-white/70" },
  {
    panel: "bg-[var(--color-primary)] text-white",
    result: "bg-[var(--color-primary-deep)]",
  },
] as const;

/* Each stage starts a little further in, so the plan reads as steps. */
const indents = ["", "lg:ms-12", "lg:ms-24", "lg:ms-36"] as const;

interface LearningPlanProps {
  locale: Locale;
  details: CareerPathDetails;
  labels: { learn: string; build: string; ready: string; apply: string };
}

export function LearningPlan({
  locale,
  details,
  labels,
}: Readonly<LearningPlanProps>) {
  return (
    <Section
      id="plan"
      aria-labelledby="plan-title"
      className="scroll-mt-16 bg-[var(--background-sand)]"
    >
      <SectionHeading
        id="plan-title"
        title={details.planTitle[locale]}
        description={details.planNote[locale]}
      />

      <ol className="mt-10 space-y-4">
        {details.stages.map((stage, index) => {
          const tone = tones[index % tones.length];

          return (
            <li
              key={stage.title.en}
              className={cn(
                "grid gap-6 rounded-[2rem] p-6 sm:p-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12",
                tone.panel,
                indents[index]
              )}
            >
              <div>
                <h3 className="text-balance text-2xl font-bold leading-tight sm:text-[1.75rem]">
                  {stage.title[locale]}
                </h3>
                <p className="mt-3 text-lg leading-8">
                  <strong>{labels.learn}</strong> {stage.learn[locale]}
                </p>
                <p className="mt-3 text-lg leading-8">
                  <strong>{labels.build}</strong> {stage.build[locale]}
                </p>
              </div>
              <div
                className={cn(
                  "self-center rounded-[var(--radius-xl)] p-5",
                  tone.result
                )}
              >
                <p className="font-bold">
                  {index === details.stages.length - 1
                    ? labels.apply
                    : labels.ready}
                </p>
                <p className="mt-1 text-lg leading-8">{stage.ready[locale]}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
