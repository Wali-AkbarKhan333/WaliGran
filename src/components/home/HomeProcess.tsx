import { getTranslations } from "next-intl/server";

import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { Section } from "@/components/layout/Section";

const stepKeys = ["share", "plan", "work"] as const;

export async function HomeProcess() {
  const t = await getTranslations("Home.process");

  return (
    <Section aria-labelledby="process-title" background="muted" spacing="sm">
      <HomeSectionHeader id="process-title" title={t("title")} />

      <div className="relative mt-10">
        <div
          aria-hidden="true"
          className="roadmap-line absolute start-0 top-5 hidden h-0.5 w-[calc(66.667%+1.25rem)] bg-[var(--color-accent)] md:block"
        />

        <ol className="relative grid gap-8 md:grid-cols-3">
          {stepKeys.map((key, index) => (
            <li key={key} className="flex gap-4 md:block">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] font-bold text-white"
              >
                {index + 1}
              </span>

              <div className="md:mt-5 md:pe-6">
                <h3 className="text-xl font-bold text-[var(--text-primary)]">
                  {t(`steps.${key}.title`)}
                </h3>
                <p className="mt-2 leading-7 text-[var(--text-secondary)]">
                  {t(`steps.${key}.description`)}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
