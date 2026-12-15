import { getTranslations } from "next-intl/server";

import { CtaBand } from "@/components/page/CtaBand";
import { FaqSection } from "@/components/page/FaqSection";
import { GuideSections } from "@/components/page/GuideSections";
import { LinkRows } from "@/components/page/LinkRows";
import { PageHero } from "@/components/page/PageHero";
import { SectionHeading } from "@/components/page/SectionHeading";
import { SourceList } from "@/components/page/SourceList";
import { TableOfContents } from "@/components/page/TableOfContents";
import { Section } from "@/components/layout/Section";
import { MarkedSheet } from "@/components/resources/MarkedSheet";
import { ButtonLink } from "@/components/ui/Button";
import { articleExtras } from "@/content/resources/article-extras";
import type { Locale } from "@/types/common";
import type { Resource } from "@/types/resource";

interface ResourceDetailPageProps {
  locale: Locale;
  resource: Resource;
  relatedResources: readonly Resource[];
}

export async function ResourceDetailPage({
  locale,
  resource,
  relatedResources,
}: Readonly<ResourceDetailPageProps>) {
  const t = await getTranslations("ResourceDetail");
  const extras = articleExtras[resource.slug];
  const guide = resource.guide ?? [];
  const middle = Math.ceil(guide.length / 2);

  const readingTime = (minutes: number) =>
    t("readingTime", { minutes, count: String(minutes) });

  const contents = [
    ...guide,
    {
      id: "key-takeaways",
      heading: { en: t("keyTakeaways"), ar: t("keyTakeaways") },
    },
  ];

  return (
    <main>
      <PageHero
        locale={locale}
        crumbs={[
          { label: t("resources"), href: "/resources" },
          {
            label: resource.title[locale],
            href: `/resources/${resource.slug}`,
          },
        ]}
        title={resource.title[locale]}
        description={resource.summary[locale]}
        facts={[
          readingTime(resource.readingTimeMinutes),
          t("updated", { date: formatDate(resource.updatedAt, locale) }),
        ]}
        media={
          extras ? <MarkedSheet locale={locale} sheet={extras.sheet} /> : null
        }
      />

      <Section spacing="sm">
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <div className="min-w-0">
            <section
              aria-labelledby="short-answer"
              className="rounded-[2rem] bg-[#ffdc94] p-6 text-[#1b1304] sm:p-9"
            >
              <h2 id="short-answer" className="text-xl font-bold">
                {t("shortAnswer")}
              </h2>
              <p className="mt-3 max-w-[64ch] text-pretty text-lg leading-8 sm:text-xl sm:leading-9">
                {resource.introduction[locale]}
              </p>
            </section>

            <details className="group mt-6 rounded-[var(--radius-lg)] border border-[var(--border-color)] px-5 lg:hidden">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 rounded-[var(--radius-xs)] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] [&::-webkit-details-marker]:hidden">
                {t("contents")}
                <span
                  aria-hidden="true"
                  className="text-2xl leading-none text-[var(--color-primary)] group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <div className="pb-4 [&_nav>p]:sr-only">
                <TableOfContents locale={locale} sections={contents} />
              </div>
            </details>

            <article className="mt-14">
              <GuideSections locale={locale} sections={guide.slice(0, middle)} />

              {extras ? (
                <aside className="my-14 grid gap-6 rounded-[2rem] bg-[#cfe5f6] p-6 text-[#0b2740] sm:p-9">
                  <div>
                    <p className="text-balance text-2xl font-bold leading-snug">
                      {extras.service.title[locale]}
                    </p>
                    <p className="mt-3 max-w-[60ch] text-lg leading-8">
                      {extras.service.text[locale]}
                    </p>
                  </div>
                  <div>
                    <ButtonLink
                      href={extras.service.href}
                      className="h-auto min-h-12 py-2 text-center"
                    >
                      {extras.service.label[locale]}
                    </ButtonLink>
                  </div>
                </aside>
              ) : null}

              <GuideSections locale={locale} sections={guide.slice(middle)} />

              <section
                aria-labelledby="key-takeaways"
                className="mt-14 rounded-[2rem] bg-[#c5e8d5] p-6 text-[#0c2b1d] sm:p-9"
              >
                <h2
                  id="key-takeaways"
                  className="scroll-mt-28 text-2xl font-bold"
                >
                  {t("keyTakeaways")}
                </h2>
                <ul className="mt-5 space-y-3 text-lg leading-8">
                  {resource.keyTakeaways[locale].map((item) => (
                    <li key={item} className="flex gap-3">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="mt-1 h-6 w-6 shrink-0"
                      >
                        <path
                          d="M4 13 L 10 19 L 21 5"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </article>

            <div className="mt-12 grid gap-8 border-t border-[var(--border-color)] pt-8 sm:grid-cols-2">
              <SourceList locale={locale} sources={resource.sources ?? []} />
              <div className="leading-7 text-[var(--text-secondary)]">
                <p className="font-bold text-[var(--text-primary)]">
                  {resource.author.name[locale]}
                </p>
                <p className="mt-2">
                  {t("published", {
                    date: formatDate(resource.publishedAt, locale),
                  })}
                </p>
                <p className="mt-2">{t("disclaimer")}</p>
              </div>
            </div>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-24 max-h-[calc(100svh-7rem)] overflow-y-auto pe-1">
              <TableOfContents locale={locale} sections={contents} />
            </div>
          </aside>
        </div>
      </Section>

      <FaqSection locale={locale} items={resource.faqs ?? []} />

      {relatedResources.length > 0 ? (
        <Section spacing="sm" aria-labelledby="related-guides">
          <SectionHeading id="related-guides" title={t("related")} />
          <div className="mt-8">
            <LinkRows
              items={relatedResources.map((item) => ({
                href: `/resources/${item.slug}`,
                title: item.title[locale],
                description: item.summary[locale],
                meta: readingTime(item.readingTimeMinutes),
              }))}
            />
          </div>
        </Section>
      ) : null}

      {extras ? (
        <CtaBand
          locale={locale}
          title={extras.cta.title[locale]}
          description={extras.cta.description[locale]}
          whatsappMessage={extras.cta.whatsapp[locale]}
          placement={`resource-${resource.slug}`}
        />
      ) : null}
    </main>
  );
}

/** Gregorian dates and Western digits in both languages. */
function formatDate(value: string, locale: Locale): string {
  return new Intl.DateTimeFormat(
    locale === "ar" ? "ar-SA-u-ca-gregory-nu-latn" : "en-GB",
    { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }
  ).format(new Date(value));
}
