import { getTranslations } from "next-intl/server";

import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { Section } from "@/components/layout/Section";
import { ButtonLink } from "@/components/ui/Button";

export async function HomeAbout() {
  const t = await getTranslations("Home.about");

  return (
    <Section
      aria-labelledby="about-title"
      className="bg-[var(--background-sand)]"
      containerClassName="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16"
    >
      <HomeSectionHeader id="about-title" title={t("title")} />

      <div className="max-w-[65ch]">
        <p className="text-lg leading-8 text-[var(--text-secondary)]">
          {t("description")}
        </p>
        <p className="mt-5 text-lg font-semibold leading-8 text-[var(--text-primary)]">
          {t("promise")}
        </p>
        <ButtonLink href="/about" variant="outline" className="mt-7 bg-white">
          {t("action")}
        </ButtonLink>
      </div>
    </Section>
  );
}
