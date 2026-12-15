import { getTranslations } from "next-intl/server";

import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/page/SectionHeading";
import type { SolutionBrief } from "@/content/solutions/solutions";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/common";
import type { Solution } from "@/types/solution";

type Owner = SolutionBrief["stepOwners"][number];

const lanes: Record<Owner, string> = {
  you: "bg-[#ffdc94] text-[#1b1304] me-8 lg:me-0 lg:col-span-4 lg:col-start-1",
  both: "bg-white text-[#14283c] mx-4 lg:mx-0 lg:col-span-4 lg:col-start-3",
  us: "bg-[var(--color-primary)] text-white ms-8 lg:ms-0 lg:col-span-4 lg:col-start-5",
};

interface SolutionStepsProps {
  locale: Locale;
  solution: Solution;
  brief: SolutionBrief;
}

/** The process as lanes: client steps at the start, our steps at the end. */
export async function SolutionSteps({
  locale,
  solution,
  brief,
}: Readonly<SolutionStepsProps>) {
  const t = await getTranslations("SolutionDetail");

  return (
    <Section
      background="muted"
      containerClassName="grid gap-12 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-16"
    >
      <div>
        <SectionHeading title={t("process")} description={t("processHelp")} />
        <ol className="mt-8 grid gap-3 lg:grid-cols-8">
          {solution.process.map((step, index) => {
            const owner = brief.stepOwners[index] ?? "us";

            return (
              <li
                key={step.id}
                className={cn("rounded-2xl p-5 sm:p-6", lanes[owner])}
              >
                <p className="font-semibold">{t(`owners.${owner}`)}</p>
                <h3 className="mt-1 text-xl font-bold">
                  {index + 1}. {step.title[locale]}
                </h3>
                <p className="mt-2 leading-7">{step.description[locale]}</p>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="lg:sticky lg:top-28 lg:self-start">
        <SectionHeading title={t("sendUs")} />
        <ul className="mt-6 border-t border-[var(--gray-300)]">
          {brief.sendUs[locale].map((entry) => (
            <li
              key={entry}
              className="border-b border-[var(--gray-300)] py-3.5 text-lg leading-7 text-[var(--gray-700)]"
            >
              {entry}
            </li>
          ))}
        </ul>
        <p className="mt-5 leading-7 text-[var(--gray-700)]">
          {t("privacy")} {t("timing")}
        </p>
      </div>
    </Section>
  );
}
