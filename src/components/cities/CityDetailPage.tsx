import { CityMapFigure } from "@/components/cities/CityMapFigure";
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
import type { CityPlace } from "@/content/cities/city-place";
import type { City } from "@/types/city";
import type { Locale } from "@/types/common";

interface CityDetailPageProps {
  locale: Locale;
  city: City;
  place: CityPlace;
  translations: {
    cities: string;
    primaryAction: string;
    secondaryAction: string;
    mapNote: string;
    fit: string;
  };
}

export function CityDetailPage({
  locale,
  city,
  place,
  translations,
}: Readonly<CityDetailPageProps>) {
  const sections = city.guide ?? [];

  return (
    <main>
      <PageHero
        locale={locale}
        crumbs={[
          { label: translations.cities, href: "/cities" },
          { label: city.shortTitle[locale], href: `/cities/${city.slug}` },
        ]}
        title={city.title[locale]}
        description={city.summary[locale]}
        actions={
          <>
            <ButtonLink href="/consultation" variant="accent" size="lg">
              {translations.primaryAction}
            </ButtonLink>
            <ButtonLink
              href="/solutions/job-application-support"
              variant="onDark"
              size="lg"
            >
              {translations.secondaryAction}
            </ButtonLink>
          </>
        }
        media={
          <CityMapFigure
            locale={locale}
            place={place}
            note={translations.mapNote}
          />
        }
      />

      <Section aria-labelledby="areas-title" spacing="sm">
        <SectionHeading
          id="areas-title"
          title={place.areasTitle[locale]}
          description={place.areasIntro[locale]}
        />

        <ol className="mt-10 border-t border-[var(--border-color)]">
          {place.areas.map((area, index) => (
            <li
              key={area.name.en}
              className="grid gap-x-8 gap-y-2 border-b border-[var(--border-color)] py-6 ps-14 lg:grid-cols-[0.8fr_1.2fr_0.8fr] lg:ps-16"
            >
              <h3 className="relative text-xl font-bold leading-7 text-[var(--text-primary)]">
                <span
                  aria-hidden="true"
                  className="absolute -start-14 -top-1 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[var(--color-primary-deep)] bg-[var(--color-accent)] text-lg text-[#1b1304] lg:-start-16"
                >
                  {index + 1}
                </span>
                {area.name[locale]}
              </h3>
              <p className="text-lg leading-8 text-[var(--gray-700)]">
                {area.work[locale]}
              </p>
              <p className="leading-7 text-[var(--text-secondary)]">
                <span className="font-semibold text-[var(--text-primary)]">
                  {translations.fit}
                </span>{" "}
                {area.fit[locale]}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        background="muted"
        containerClassName="grid gap-12 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16"
      >
        <div className="lg:sticky lg:top-28 lg:self-start">
          <TableOfContents locale={locale} sections={sections} />
        </div>
        <div className="min-w-0">
          <GuideSections locale={locale} sections={sections} />
        </div>
      </Section>

      <FaqSection locale={locale} items={city.faqs ?? []} />

      <Section aria-labelledby="related-title">
        <SectionHeading id="related-title" title={place.relatedTitle[locale]} />
        <div className="mt-8">
          <LinkRows
            items={place.related.map((item) => ({
              href: item.href,
              title: item.title[locale],
              description: item.description[locale],
            }))}
          />
        </div>
        <div className="mt-12">
          <SourceList locale={locale} sources={city.sources ?? []} />
        </div>
      </Section>

      <CtaBand
        locale={locale}
        title={place.cta.title[locale]}
        description={place.cta.description[locale]}
        whatsappMessage={place.whatsappMessage[locale]}
        placement={`city-${city.slug}`}
      />
    </main>
  );
}
