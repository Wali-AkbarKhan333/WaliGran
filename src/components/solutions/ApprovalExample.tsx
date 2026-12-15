import { getTranslations } from "next-intl/server";

import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/page/SectionHeading";

const bubble =
  "max-w-xl rounded-3xl rounded-ss-none bg-white p-6 text-lg leading-8 text-[#14283c]";

/** The approval step of the application service, shown as a conversation. */
export async function ApprovalExample() {
  const t = await getTranslations("SolutionDetail.approval");

  return (
    <Section
      className="bg-[var(--color-primary-deep)] text-white"
      containerClassName="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16"
    >
      <div>
        <SectionHeading title={t("title")} inverse />
        <p className="mt-5 max-w-[52ch] text-lg leading-8 text-[#d5e5f3]">
          {t("description")}
        </p>
        <p className="mt-4 max-w-[52ch] text-lg leading-8 text-[#d5e5f3]">
          {t("no")}
        </p>
      </div>

      <figure>
        <figcaption className="mb-4 text-[#a9c6e0]">{t("caption")}</figcaption>
        <div className={bubble}>
          <p className="text-xl font-bold">{t("job")}</p>
          <dl className="mt-3 space-y-3">
            {(["fit", "gap", "plan"] as const).map((key) => (
              <div
                key={key}
                className="sm:grid sm:grid-cols-[7.5rem_1fr] sm:gap-4"
              >
                <dt className="font-bold">{t(`${key}Label`)}</dt>
                <dd>{t(key)}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 font-semibold">{t("question")}</p>
        </div>
        <p className="ms-auto mt-4 w-fit max-w-[26rem] rounded-3xl rounded-ee-none bg-[#c5e8d5] px-6 py-4 text-lg leading-8 text-[#0c2b1d]">
          {t("reply")}
        </p>
        <p className={`mt-4 ${bubble}`}>{t("answer")}</p>
      </figure>
    </Section>
  );
}
