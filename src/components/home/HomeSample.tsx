import { getTranslations } from "next-intl/server";

import { CvComparison } from "@/components/home/CvComparison";
import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { Section } from "@/components/layout/Section";
import { ButtonLink } from "@/components/ui/Button";

const noteKeys = ["target", "evidence", "skills"] as const;

interface HomeSampleProps {
  locale: string;
}

export async function HomeSample({ locale }: Readonly<HomeSampleProps>) {
  const t = await getTranslations("Home.sample");

  const sample = (key: "beforeCv" | "afterCv") => ({
    role: t(`${key}.role`),
    summary: t(`${key}.summary`),
    experience: t(`${key}.experience`),
    skills: t(`${key}.skills`),
  });

  return (
    <Section
      aria-labelledby="sample-title"
      containerClassName="grid items-center gap-12 lg:grid-cols-2 lg:gap-16"
    >
      <div>
        <HomeSectionHeader
          id="sample-title"
          title={t("title")}
          description={t("description")}
        />

        <dl className="mt-8 space-y-5">
          {noteKeys.map((key) => (
            <div key={key}>
              <dt className="font-bold text-[var(--text-primary)]">
                {t(`notes.${key}.title`)}
              </dt>
              <dd className="m-0 mt-1 text-[var(--text-secondary)]">
                {t(`notes.${key}.description`)}
              </dd>
            </div>
          ))}
        </dl>

        <ButtonLink href="/solutions/cv-writing" className="mt-8">
          {t("action")}
        </ButtonLink>
      </div>

      <div className="min-w-0">
        <CvComparison
          isRtl={locale === "ar"}
          name={t("name")}
          before={sample("beforeCv")}
          after={sample("afterCv")}
          labels={{
            before: t("before"),
            after: t("after"),
            slider: t("sliderLabel"),
            summary: t("labels.summary"),
            experience: t("labels.experience"),
            skills: t("labels.skills"),
          }}
        />
        <p className="text-sm text-[var(--text-muted)]">{t("disclaimer")}</p>
      </div>
    </Section>
  );
}
