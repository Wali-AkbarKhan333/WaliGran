import { ExternalLink } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Section } from "@/components/layout/Section";
import { CtaBand } from "@/components/page/CtaBand";
import { FaqSection } from "@/components/page/FaqSection";
import { GuideSections } from "@/components/page/GuideSections";
import { LinkRows } from "@/components/page/LinkRows";
import { PageHero } from "@/components/page/PageHero";
import { SectionHeading } from "@/components/page/SectionHeading";
import { SourceList } from "@/components/page/SourceList";
import { TableOfContents } from "@/components/page/TableOfContents";
import { ButtonLink } from "@/components/ui/Button";
import {
  getCityTone,
  underlinedLink,
} from "@/components/universities/city-tones";
import { ProgrammeMap } from "@/components/universities/ProgrammeMap";
import type { UniversityProfile } from "@/content/universities/shared";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/common";
import type { University } from "@/types/university";

interface UniversityDetailPageProps {
  locale: Locale;
  university: University;
  profile: UniversityProfile;
  relatedUniversities: readonly University[];
  cityName?: string;
}

export async function UniversityDetailPage({
  locale,
  university,
  profile,
  relatedUniversities,
  cityName,
}: Readonly<UniversityDetailPageProps>) {
  const t = await getTranslations("UniversityDetail");
  const guide = university.guide ?? [];
  const { training } = profile;

  return (
    <main>
      <PageHero
        locale={locale}
        crumbs={[
          { label: t("breadcrumb"), href: "/universities" },
          {
            label: university.shortName[locale],
            href: `/universities/${university.slug}`,
          },
        ]}
        title={profile.headline[locale]}
        description={university.summary[locale]}
        facts={[
          ...(cityName ? [cityName] : []),
          university.ownershipLabel[locale],
          t("independentFact"),
        ]}
        actions={
          <>
            <ButtonLink href="/consultation" variant="accent" size="lg">
              {t("actions.consultation")}
            </ButtonLink>
            <a
              href="#training"
              className={cn(underlinedLink, "min-h-12 justify-center px-3 text-lg")}
            >
              {t("actions.training")}
            </a>
          </>
        }
        media={
          <ProgrammeMap
            locale={locale}
            areas={profile.programAreas}
            roles={university.graduateOpportunities[locale]}
            labels={{
              areas: t("map.areas"),
              roles: t("map.roles"),
              leadsTo: t("map.leadsTo"),
              note: t("map.note"),
            }}
          />
        }
      />

      <Section spacing="sm" aria-labelledby="training">
        <div
          className={cn(
            "grid grid-cols-1 gap-8 rounded-[2rem] p-6 sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:p-12",
            getCityTone(university.cityId)
          )}
        >
          <div>
            <h2
              id="training"
              className="max-w-[20ch] scroll-mt-28 text-balance text-[clamp(1.75rem,3.2vw,2.75rem)] font-bold leading-[1.15] tracking-[-0.02em]"
            >
              {training.heading[locale]}
            </h2>
            <p className="mt-6 text-xl font-bold">{training.unit[locale]}</p>
            <p className="mt-2 max-w-[48ch] text-lg leading-8">
              {training.unitRole[locale]}
            </p>
            <ExternalAnchor
              href={training.unitUrl}
              label={t("actions.officialPage")}
              newTab={t("newTab")}
              className="mt-3"
            />
          </div>

          <dl className="self-center border-t border-current/25">
            {training.facts.map((fact) => (
              <div
                key={fact.label.en}
                className="grid gap-1 border-b border-current/25 py-5 sm:grid-cols-[0.75fr_1.25fr] sm:gap-6"
              >
                <dt className="text-lg font-bold leading-8">
                  {fact.label[locale]}
                </dt>
                <dd className="min-w-0 break-words text-lg leading-8">
                  {fact.value[locale]}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section
        spacing="sm"
        className="pt-2 sm:pt-4"
        containerClassName="grid grid-cols-1 gap-12 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-16"
      >
        <div className="hidden lg:block">
          <div className="sticky top-28">
            <TableOfContents locale={locale} sections={guide} />
          </div>
        </div>
        <GuideSections locale={locale} sections={guide} />
      </Section>

      <Section
        background="muted"
        spacing="sm"
        aria-labelledby="programmes-title"
        containerClassName="grid grid-cols-1 gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16"
      >
        <SectionHeading id="programmes-title" title={t("programmes")} />
        <dl className="border-t border-[var(--gray-300)]">
          {profile.programAreas.map((area) => (
            <div
              key={area.id}
              className="grid gap-x-8 gap-y-1 border-b border-[var(--gray-300)] py-5 sm:grid-cols-[0.6fr_1.4fr]"
            >
              <dt className="text-xl font-bold text-[var(--text-primary)]">
                {area.title[locale]}
              </dt>
              <dd className="text-lg leading-8 text-[var(--gray-700)]">
                {area.description[locale]}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section spacing="sm" aria-labelledby="next-title">
        <SectionHeading id="next-title" title={profile.next.heading[locale]} />
        <div className="mt-8">
          <LinkRows
            items={profile.next.items.map((item) => ({
              href: item.href,
              title: item.title[locale],
              description: item.description[locale],
            }))}
          />
        </div>
      </Section>

      <FaqSection locale={locale} items={university.faqs ?? []} />

      <Section
        spacing="sm"
        aria-labelledby="about-guide-title"
        containerClassName="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16"
      >
        <div>
          <h2
            id="about-guide-title"
            className="text-2xl font-bold text-[var(--text-primary)]"
          >
            {t("independence.title")}
          </h2>
          <p className="mt-3 max-w-[60ch] leading-8 text-[var(--gray-700)]">
            {t("independence.text", { name: university.name[locale] })}
          </p>
          {university.website ? (
            <ExternalAnchor
              href={university.website}
              label={t("independence.website")}
              newTab={t("newTab")}
              className="mt-2 text-[var(--color-primary)]"
            />
          ) : null}

          {relatedUniversities.length > 0 ? (
            <>
              <p className="mt-6 font-bold text-[var(--text-primary)]">
                {t("independence.related")}
              </p>
              <ul className="mt-1">
                {relatedUniversities.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={`/universities/${item.slug}`}
                      className={cn(
                        underlinedLink,
                        "text-[var(--color-primary)]"
                      )}
                    >
                      {item.name[locale]}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </div>

        <SourceList locale={locale} sources={university.sources ?? []} />
      </Section>

      <CtaBand
        locale={locale}
        title={profile.cta.title[locale]}
        description={profile.cta.description[locale]}
        whatsappMessage={profile.cta.whatsapp[locale]}
        placement={`university-${university.slug}`}
      />
    </main>
  );
}

interface ExternalAnchorProps {
  href: string;
  label: string;
  newTab: string;
  className?: string;
}

function ExternalAnchor({
  href,
  label,
  newTab,
  className,
}: Readonly<ExternalAnchorProps>) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(underlinedLink, className)}
    >
      {label}
      <ExternalLink aria-hidden="true" className="h-4 w-4 rtl:-scale-x-100" />
      <span className="sr-only">({newTab})</span>
    </a>
  );
}
