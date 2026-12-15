import { getTranslations } from "next-intl/server";

import { CtaBand } from "@/components/page/CtaBand";
import { LinkRows } from "@/components/page/LinkRows";
import { PageHero } from "@/components/page/PageHero";
import { SectionHeading } from "@/components/page/SectionHeading";
import { Section } from "@/components/layout/Section";
import { PaperSheet } from "@/components/resources/MarkedSheet";
import { ButtonLink } from "@/components/ui/Button";
import { resourceRepository } from "@/data/repositories";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/common";
import type { Resource } from "@/types/resource";

const FEATURED = "apply-for-jobs-in-saudi-arabia";

const questions = [
  ["noExperience", "/resources/fresh-graduate-cv-no-experience"],
  ["ats", "/resources/ats-friendly-cv"],
  ["tamheer", "/resources/tamheer-program-guide"],
  ["email", "/resources/job-application-email-cover-letter"],
  ["introduce", "/resources/fresh-graduate-interview-questions"],
] as const;

const groups = [
  {
    key: "prepare",
    slugs: [
      "professional-cv-guide",
      "fresh-graduate-cv-no-experience",
      "ats-friendly-cv",
      "job-application-email-cover-letter",
      "linkedin-profile-guide",
    ],
    tool: "/tools/cv-analyzer",
    sand: false,
  },
  {
    key: "interview",
    slugs: [
      "job-interview-preparation-guide",
      "fresh-graduate-interview-questions",
    ],
    tool: "/tools/interview-coach",
    sand: true,
  },
] as const;

const firstExperience = [
  {
    key: "student",
    slug: "coop-training-guide",
    tone: "bg-[#cfe5f6] text-[#0b2740]",
  },
  {
    key: "graduate",
    slug: "tamheer-program-guide",
    tone: "bg-[#c5e8d5] text-[#0c2b1d]",
  },
] as const;

const textLink =
  "inline-flex min-h-11 items-center rounded-[var(--radius-xs)] font-semibold underline decoration-current/30 underline-offset-[6px] hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current";

export async function ResourcesPage({ locale }: Readonly<{ locale: Locale }>) {
  const t = await getTranslations("Resources");
  const detailT = await getTranslations("ResourceDetail");
  const all = await resourceRepository.getAll();
  const bySlug = new Map(all.map((item) => [item.slug, item]));
  const pick = (slugs: readonly string[]) =>
    slugs
      .map((slug) => bySlug.get(slug))
      .filter((item): item is Resource => item !== undefined);

  const readingTime = (item: Resource) =>
    detailT("readingTime", {
      minutes: item.readingTimeMinutes,
      count: String(item.readingTimeMinutes),
    });

  const featured = bySlug.get(FEATURED);

  return (
    <main>
      <PageHero
        locale={locale}
        crumbs={[{ label: detailT("resources"), href: "/resources" }]}
        title={t("hero.title")}
        description={t("hero.description")}
        media={
          <PaperSheet title={t("questions.title")}>
            <ul>
              {questions.map(([key, href]) => (
                <li
                  key={key}
                  className="border-b border-[#cfe0ee] last:border-b-0"
                >
                  <Link
                    href={href}
                    className="flex min-h-14 items-center rounded-[var(--radius-xs)] py-2 text-lg font-semibold leading-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                  >
                    <span className="box-decoration-clone rounded-[0.2em] px-1 transition-colors hover:bg-[#ffdc94] motion-reduce:transition-none">
                      {t(`questions.items.${key}`)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </PaperSheet>
        }
      />

      {featured ? (
        <Section spacing="sm" aria-labelledby="featured-guide">
          <div className="grid gap-10 rounded-[2rem] bg-[#ffdc94] p-6 text-[#1b1304] sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:p-12">
            <div>
              <p className="font-semibold">{t("featured.label")}</p>
              <h2
                id="featured-guide"
                className="mt-2 max-w-[18ch] text-balance text-[clamp(1.875rem,3.8vw,3rem)] font-bold leading-[1.15] tracking-[-0.02em]"
              >
                {featured.title[locale]}
              </h2>
              <p className="mt-4 max-w-[52ch] text-lg leading-8">
                {featured.summary[locale]}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <ButtonLink
                  href={`/resources/${featured.slug}`}
                  size="lg"
                  className="border-[#1b1304] bg-[#1b1304] hover:border-[#3a2b0d] hover:bg-[#3a2b0d]"
                >
                  {t("featured.action")}
                </ButtonLink>
                <span>{readingTime(featured)}</span>
              </div>
            </div>

            <ol className="self-center border-t border-[#1b1304]/20">
              {(featured.guide ?? []).slice(1, 6).map((section) => (
                <li key={section.id} className="border-b border-[#1b1304]/20">
                  <Link
                    href={`/resources/${featured.slug}#${section.id}`}
                    className="flex min-h-14 items-center rounded-[var(--radius-xs)] py-2 font-semibold underline-offset-[6px] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
                  >
                    {section.heading[locale]}
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </Section>
      ) : null}

      {groups.map((group) => (
        <Section
          key={group.key}
          spacing="sm"
          aria-labelledby={`guides-${group.key}`}
          className={cn(group.sand && "bg-[var(--background-sand)]")}
          containerClassName="grid gap-8 lg:grid-cols-[0.75fr_1.6fr] lg:gap-16"
        >
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              id={`guides-${group.key}`}
              title={t(`groups.${group.key}.title`)}
              description={t(`groups.${group.key}.description`)}
            />
            <Link
              href={group.tool}
              className={cn(textLink, "mt-4 text-[var(--color-primary)]")}
            >
              {t(`groups.${group.key}.tool`)}
            </Link>
          </div>
          <LinkRows
            items={pick(group.slugs).map((item) => ({
              href: `/resources/${item.slug}`,
              title: item.title[locale],
              description: item.summary[locale],
              meta: readingTime(item),
            }))}
          />
        </Section>
      ))}

      <Section spacing="sm" aria-labelledby="guides-first-experience">
        <SectionHeading
          id="guides-first-experience"
          title={t("firstExperience.title")}
          description={t("firstExperience.description")}
        />
        <div className="mt-8 grid overflow-hidden rounded-[2rem] md:grid-cols-2">
          {firstExperience.map(({ key, slug, tone }) => (
            <div key={key} className={cn("flex flex-col p-6 sm:p-10", tone)}>
              <h3 className="text-[clamp(1.625rem,2.6vw,2.25rem)] font-bold leading-tight">
                {t(`firstExperience.${key}.title`)}
              </h3>
              <p className="mt-3 max-w-[46ch] text-lg leading-8">
                {t(`firstExperience.${key}.text`)}
              </p>
              <div className="mt-auto pt-5">
                <Link href={`/resources/${slug}`} className={textLink}>
                  {bySlug.get(slug)?.title[locale]}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </main>
  );
}

/** Closing band, kept apart so the newsletter can sit above it. */
export async function ResourcesCta({ locale }: Readonly<{ locale: Locale }>) {
  const t = await getTranslations("Resources.cta");

  return (
    <CtaBand
      locale={locale}
      title={t("title")}
      description={t("description")}
      whatsappMessage={t("whatsapp")}
      placement="resources-index"
    />
  );
}
