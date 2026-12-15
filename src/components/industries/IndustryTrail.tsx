import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/page/SectionHeading";
import type { IndustryDetails } from "@/content/industries/industry-details";
import type { Locale } from "@/types/common";

interface IndustryTrailProps {
  locale: Locale;
  details: IndustryDetails;
  rolesLabel: string;
}

/** The five numbered stops from the hero drawing, and who works at each. */
export function IndustryTrail({
  locale,
  details,
  rolesLabel,
}: Readonly<IndustryTrailProps>) {
  return (
    <Section id="trail" aria-labelledby="trail-title" className="scroll-mt-16">
      <SectionHeading
        id="trail-title"
        title={details.trailTitle[locale]}
        description={details.trailNote[locale]}
      />

      <div className="relative mt-10">
        <div
          aria-hidden="true"
          className="roadmap-line absolute start-0 top-5 hidden h-0.5 w-[82%] bg-[var(--color-accent)] lg:block"
        />
        <ol className="relative grid gap-8 lg:grid-cols-5 lg:gap-6">
          {details.trail.map((stop, index) => (
            <li key={stop.title.en} className="flex gap-4 lg:block">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)] text-lg font-bold text-[#1b1304]"
              >
                {index + 1}
              </span>
              <div className="lg:mt-5">
                <h3 className="text-xl font-bold text-[var(--text-primary)]">
                  {stop.title[locale]}
                </h3>
                <p className="mt-2 leading-7 text-[var(--gray-700)]">
                  {stop.what[locale]}
                </p>
                <p className="mt-3 leading-7 text-[var(--color-primary)]">
                  <span className="sr-only">{rolesLabel} </span>
                  <strong className="font-semibold">{stop.roles[locale]}</strong>
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
