import { getTranslations } from "next-intl/server";

import { DegreeMap } from "@/components/industries/DegreeMap";
import { Section } from "@/components/layout/Section";
import { CtaBand } from "@/components/page/CtaBand";
import { FaqSection } from "@/components/page/FaqSection";
import { LinkRows } from "@/components/page/LinkRows";
import { PageHero } from "@/components/page/PageHero";
import { SectionHeading } from "@/components/page/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import {
  industriesFaqs,
  majorFits,
  sectorCharacter,
  sectorSlugs,
  type SectorSlug,
} from "@/content/industries/comparison";
import { industryRepository } from "@/data/repositories";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/common";

const tones: Readonly<Record<SectorSlug, string>> = {
  technology: "bg-[#cfe5f6] text-[#0b2740]",
  energy: "bg-[#ffdc94] text-[#1b1304]",
  finance: "bg-[#c5e8d5] text-[#0c2b1d]",
};

export async function IndustriesPage({
  locale,
}: Readonly<{ locale: Locale }>) {
  const t = await getTranslations("Industries");
  const published = await industryRepository.getAll();
  const nameOf = (slug: SectorSlug) =>
    published.find((item) => item.slug === slug)?.shortTitle[locale] ?? slug;
  const sectorNames: Record<SectorSlug, string> = {
    technology: nameOf("technology"),
    energy: nameOf("energy"),
    finance: nameOf("finance"),
  };

  return (
    <main>
      <PageHero
        locale={locale}
        crumbs={[{ label: t("hero.crumb"), href: "/industries" }]}
        title={t("hero.title")}
        description={t("hero.description")}
        actions={
          <>
            <ButtonLink href="#degrees" variant="accent" size="lg">
              {t("hero.find")}
            </ButtonLink>
            <ButtonLink href="/career-paths" variant="onDark" size="lg">
              {t("hero.careers")}
            </ButtonLink>
          </>
        }
        media={<DegreeMap locale={locale} sectorNames={sectorNames} />}
      />

      <Section
        id="degrees"
        aria-labelledby="degrees-title"
        className="scroll-mt-16"
      >
        <SectionHeading
          id="degrees-title"
          title={t("degrees.title")}
          description={t("degrees.description")}
        />

        <table className="mt-10 hidden w-full table-fixed text-start lg:table">
          <caption className="sr-only">{t("degrees.title")}</caption>
          <thead>
            <tr>
              <th scope="col" className="w-[28%] pb-4 text-start font-semibold">
                {t("degrees.major")}
              </th>
              {sectorSlugs.map((slug) => (
                <th
                  key={slug}
                  scope="col"
                  className="px-4 pb-4 text-start text-xl font-bold"
                >
                  {sectorNames[slug]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {majorFits.map((item) => (
              <tr key={item.major.en} className="border-t border-[var(--border-color)]">
                <th
                  scope="row"
                  className="py-5 pe-6 text-start align-top text-lg font-bold leading-7"
                >
                  {item.major[locale]}
                </th>
                {sectorSlugs.map((slug) => {
                  const fit = item.fits[slug];

                  return (
                    <td key={slug} className="p-2 align-top">
                      {fit ? (
                        <p
                          className={cn(
                            "rounded-[var(--radius-lg)] px-4 py-3 leading-7",
                            tones[slug]
                          )}
                        >
                          {fit[locale]}
                        </p>
                      ) : (
                        <p className="px-4 py-3 leading-7 text-[var(--text-secondary)]">
                          {t("degrees.rare")}
                        </p>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-8 lg:hidden">
          {majorFits.map((item) => (
            <div
              key={item.major.en}
              className="border-t border-[var(--border-color)] py-6"
            >
              <h3 className="text-xl font-bold leading-8">
                {item.major[locale]}
              </h3>
              <dl className="mt-3 space-y-2">
                {sectorSlugs.map((slug) => {
                  const fit = item.fits[slug];

                  return fit ? (
                    <div
                      key={slug}
                      className={cn(
                        "rounded-[var(--radius-lg)] px-4 py-3 leading-7",
                        tones[slug]
                      )}
                    >
                      <dt className="font-bold">{sectorNames[slug]}</dt>
                      <dd>{fit[locale]}</dd>
                    </div>
                  ) : null;
                })}
              </dl>
            </div>
          ))}
        </div>
      </Section>

      <Section background="muted" aria-labelledby="character-title">
        <SectionHeading
          id="character-title"
          title={t("character.title")}
          description={t("character.description")}
        />
        <div className="mt-10 space-y-5">
          {sectorSlugs.map((slug) => (
            <div
              key={slug}
              className={cn(
                "grid gap-5 rounded-[2rem] p-6 sm:p-8 lg:grid-cols-[0.65fr_1fr_1fr] lg:gap-10",
                tones[slug]
              )}
            >
              <div>
                <h3 className="text-3xl font-bold">{sectorNames[slug]}</h3>
                <Link
                  href={`/industries/${slug}`}
                  className="mt-2 inline-flex min-h-11 items-center rounded-[var(--radius-xs)] font-bold underline decoration-current/40 underline-offset-[6px] hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
                >
                  {t("character.open")}
                  <span className="sr-only"> {sectorNames[slug]}</span>
                </Link>
              </div>
              <p className="text-lg leading-8">
                {sectorCharacter[slug].choose[locale]}
              </p>
              <div className="leading-7">
                <p>{sectorCharacter[slug].careful[locale]}</p>
                <p className="mt-3">
                  <strong>{t("character.proof")}</strong>{" "}
                  {sectorCharacter[slug].proof[locale]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        aria-labelledby="next-title"
        spacing="sm"
        containerClassName="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16"
      >
        <SectionHeading id="next-title" title={t("next.title")} />
        <LinkRows
          items={(["companies", "cities", "advisor"] as const).map((key) => ({
            href: {
              companies: "/companies",
              cities: "/cities",
              advisor: "/solutions/career-consultation",
            }[key],
            title: t(`next.links.${key}.title`),
            description: t(`next.links.${key}.description`),
          }))}
        />
      </Section>

      <FaqSection locale={locale} items={industriesFaqs} />

      <CtaBand
        locale={locale}
        title={t("cta.title")}
        description={t("cta.description")}
        whatsappMessage={t("cta.whatsapp")}
        placement="industries"
      />
    </main>
  );
}
