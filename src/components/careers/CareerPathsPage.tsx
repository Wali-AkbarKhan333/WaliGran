import { getTranslations } from "next-intl/server";

import { Section } from "@/components/layout/Section";
import { CtaBand } from "@/components/page/CtaBand";
import { FaqSection } from "@/components/page/FaqSection";
import { LinkRows } from "@/components/page/LinkRows";
import { PageHero } from "@/components/page/PageHero";
import { SectionHeading } from "@/components/page/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import {
  careerComparisons,
  careerPathsFaqs,
  comparisonRows,
} from "@/content/career-paths/comparison";
import { careerPathRepository } from "@/data/repositories";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/common";

const tones = [
  "bg-[#cfe5f6] text-[#0b2740]",
  "bg-[#ffdc94] text-[#1b1304]",
  "bg-[#c5e8d5] text-[#0c2b1d]",
] as const;

export async function CareerPathsPage({
  locale,
}: Readonly<{ locale: Locale }>) {
  const t = await getTranslations("CareerPaths");
  const published = await careerPathRepository.getAll();
  const paths = careerComparisons.flatMap((comparison) => {
    const careerPath = published.find((item) => item.slug === comparison.slug);

    return careerPath
      ? [{ ...comparison, title: careerPath.title[locale] }]
      : [];
  });

  return (
    <main>
      <PageHero
        locale={locale}
        crumbs={[{ label: t("hero.crumb"), href: "/career-paths" }]}
        title={t("hero.title")}
        description={t("hero.description")}
        actions={
          <>
            <ButtonLink href="#compare" variant="accent" size="lg">
              {t("hero.compare")}
            </ButtonLink>
            <ButtonLink href="/tools/career-match" variant="onDark" size="lg">
              {t("hero.match")}
            </ButtonLink>
          </>
        }
        media={
          <div className="mx-auto max-w-xl">
            <p className="rounded-[2rem] rounded-es-none bg-white p-6 text-xl font-bold leading-8 text-[#14283c]">
              {t("hero.problem")}
            </p>
            <ul className="mt-4 space-y-3">
              {paths.map((path, index) => (
                <li
                  key={path.slug}
                  className={cn(
                    "rounded-[var(--radius-2xl)] p-5",
                    tones[index],
                    index === 1 && "lg:ms-6",
                    index === 2 && "lg:ms-12"
                  )}
                >
                  <p className="font-bold">{path.title}</p>
                  <p className="mt-1 leading-7">{path.response[locale]}</p>
                </li>
              ))}
            </ul>
          </div>
        }
      />

      <Section id="compare" aria-labelledby="compare-title" className="scroll-mt-16">
        <SectionHeading
          id="compare-title"
          title={t("compare.title")}
          description={t("compare.description")}
        />

        {/* Wide screens: one table, so rows can be read across. */}
        <div className="-mx-3 mt-10 hidden lg:block">
          <table className="w-full table-fixed border-separate border-spacing-x-3 border-spacing-y-0 text-start">
            <caption className="sr-only">{t("compare.title")}</caption>
            <thead>
              <tr>
                <td className="w-[19%]" />
                {paths.map((path, index) => (
                  <th
                    key={path.slug}
                    scope="col"
                    className={cn(
                      "rounded-t-[2rem] px-6 pb-4 pt-7 text-start align-bottom text-2xl font-bold",
                      tones[index]
                    )}
                  >
                    {path.title}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row) => (
                <tr key={row.key}>
                  <th
                    scope="row"
                    className="border-t border-[var(--border-color)] py-4 pe-4 text-start align-top font-semibold leading-7"
                  >
                    {row.label[locale]}
                  </th>
                  {paths.map((path, index) => (
                    <td
                      key={path.slug}
                      className={cn(
                        "border-t border-black/10 px-6 py-4 align-top leading-7",
                        tones[index]
                      )}
                    >
                      {path.cells[row.key][locale]}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <td />
                {paths.map((path, index) => (
                  <td
                    key={path.slug}
                    className={cn(
                      "rounded-b-[2rem] border-t border-black/10 px-6 pb-5 pt-2",
                      tones[index]
                    )}
                  >
                    <PathLink slug={path.slug} label={t("compare.open")} title={path.title} />
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        {/* Small screens: one panel per path. */}
        <div className="mt-8 space-y-5 lg:hidden">
          {paths.map((path, index) => (
            <div
              key={path.slug}
              className={cn("rounded-[2rem] p-6", tones[index])}
            >
              <h3 className="text-2xl font-bold">{path.title}</h3>
              <dl className="mt-3">
                {comparisonRows.map((row) => (
                  <div key={row.key} className="border-t border-black/10 py-3">
                    <dt className="font-semibold">{row.label[locale]}</dt>
                    <dd className="mt-0.5 leading-7">
                      {path.cells[row.key][locale]}
                    </dd>
                  </div>
                ))}
              </dl>
              <PathLink slug={path.slug} label={t("compare.open")} title={path.title} />
            </div>
          ))}
        </div>
      </Section>

      <Section
        aria-labelledby="unsure-title"
        background="muted"
        spacing="sm"
        containerClassName="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16"
      >
        <SectionHeading
          id="unsure-title"
          title={t("unsure.title")}
          description={t("unsure.description")}
        />
        <LinkRows
          items={(["match", "skills", "advisor", "industries"] as const).map(
            (key) => ({
              href: {
                match: "/tools/career-match",
                skills: "/tools/skills-gap",
                advisor: "/solutions/career-consultation",
                industries: "/industries",
              }[key],
              title: t(`unsure.links.${key}.title`),
              description: t(`unsure.links.${key}.description`),
            })
          )}
        />
      </Section>

      <FaqSection locale={locale} items={careerPathsFaqs} />

      <CtaBand
        locale={locale}
        title={t("cta.title")}
        description={t("cta.description")}
        whatsappMessage={t("cta.whatsapp")}
        placement="career-paths"
      />
    </main>
  );
}

function PathLink({
  slug,
  label,
  title,
}: Readonly<{ slug: string; label: string; title: string }>) {
  return (
    <Link
      href={`/career-paths/${slug}`}
      className="inline-flex min-h-11 items-center rounded-[var(--radius-xs)] font-bold underline decoration-current/40 underline-offset-[6px] hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
    >
      {label}
      <span className="sr-only"> {title}</span>
    </Link>
  );
}
