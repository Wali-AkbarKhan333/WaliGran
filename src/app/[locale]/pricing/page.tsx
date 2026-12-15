import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Fragment } from "react";

import { pricingFaqs } from "@/app/[locale]/pricing/faqs";
import {
  formatAmount,
  formatPrice,
} from "@/app/[locale]/pricing/format-price";
import { WhatsAppLink } from "@/components/common/WhatsAppLink";
import { Section } from "@/components/layout/Section";
import { CtaBand } from "@/components/page/CtaBand";
import { FaqSection } from "@/components/page/FaqSection";
import { PageHero } from "@/components/page/PageHero";
import { SectionHeading } from "@/components/page/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import {
  servicePricing,
  type ServicePricingItem,
} from "@/config/service-pricing";
import { Link } from "@/i18n/navigation";
import { normalizeLocale } from "@/lib/localization";
import { createPageMetadata } from "@/lib/seo";
import { getWhatsAppHref } from "@/lib/whatsapp";

interface PricingPageProps {
  params: Promise<{ locale: string }>;
}

/** Number of applications in each package. Prices come from the config. */
const packages = [
  { key: "applications5", count: 5 },
  { key: "applications10", count: 10 },
  { key: "applications20", count: 20 },
] as const;

/** Every other paid service, grouped by what the visitor needs. */
const groups = [
  {
    key: "profile",
    services: [
      "cvWriting",
      "cvCustomization",
      "coverLetterWriting",
      "linkedinCreation",
      "linkedinReview",
      "portfolioReview",
    ],
  },
  {
    key: "direction",
    services: ["careerConsultation", "careerRoadmap", "courseSelection"],
  },
  { key: "search", services: ["jobSearchStrategy", "mockInterview"] },
  { key: "project", services: ["fypDirection", "fypEndToEnd"] },
] as const;

const freeTools = servicePricing.filter((item) => item.pricingType === "free");

function getItem(key: string): ServicePricingItem {
  const item = servicePricing.find((entry) => entry.key === key);

  if (!item) {
    throw new Error(`Missing price for "${key}" in service-pricing.ts`);
  }

  return item;
}

const textLink =
  "rounded-[var(--radius-xs)] underline decoration-current/30 underline-offset-[6px] hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]";

export async function generateMetadata({
  params,
}: PricingPageProps): Promise<Metadata> {
  const locale = normalizeLocale((await params).locale);
  const t = await getTranslations({
    locale,
    namespace: "PricingPage.metadata",
  });

  return createPageMetadata({
    locale,
    title: t("title"),
    description: t("description"),
    path: "/pricing",
  });
}

export default async function PricingPage({
  params,
}: Readonly<PricingPageProps>) {
  const locale = normalizeLocale((await params).locale);

  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "PricingPage" });
  const whatsappHref = getWhatsAppHref(t("whatsappMessage"));
  const cvPrice = getItem("cvWriting").price ?? 0;
  const combos = t.raw("combos.items") as {
    title: string;
    services: string[];
  }[];

  return (
    <main>
      <PageHero
        locale={locale}
        crumbs={[{ label: t("crumb"), href: "/pricing" }]}
        title={t("title")}
        description={t("description")}
        actions={
          <>
            <ButtonLink href="/consultation" variant="accent" size="lg">
              {t("primaryAction")}
            </ButtonLink>
            {whatsappHref ? (
              <WhatsAppLink
                href={whatsappHref}
                label={locale === "ar" ? "اسأل عبر واتساب" : "Ask on WhatsApp"}
                locale={locale}
                placement="pricing-hero"
              />
            ) : null}
          </>
        }
        media={
          <div className="rounded-[2rem] bg-[#ffdc94] p-6 text-[#1b1304] sm:p-8">
            <p className="text-lg font-bold">{t("hero.label")}</p>
            <ul className="mt-4">
              {packages.map(({ key, count }) => (
                <li
                  key={key}
                  className="border-t border-[#1b1304]/20 py-5 last:pb-0"
                >
                  <p className="flex items-baseline justify-between gap-4">
                    <span className="text-lg">
                      <span className="text-2xl font-bold">{count}</span>{" "}
                      {count > 10 && locale === "ar" ? "طلباً" : t("hero.each")}
                    </span>
                    <span className="text-2xl font-bold">
                      {formatPrice(getItem(key), locale)}
                    </span>
                  </p>
                  <Applications count={count} />
                </li>
              ))}
            </ul>
          </div>
        }
      />

      <Section aria-labelledby="packages">
        <SectionHeading
          id="packages"
          title={t("packages.title")}
          description={t("packages.description")}
        />

        {/* A table on large screens. On phones every package becomes a block. */}
        <table
          role="table"
          className="mt-10 block w-full overflow-hidden rounded-[2rem] bg-[#cfe5f6] text-[#0b2740] lg:table"
        >
          <caption className="sr-only">{t("packages.caption")}</caption>
          <thead role="rowgroup" className="hidden lg:table-header-group">
            <tr role="row">
              {(
                [
                  "package",
                  "price",
                  "perApplication",
                  "withCv",
                  "suits",
                ] as const
              ).map((column) => (
                <th
                  key={column}
                  role="columnheader"
                  scope="col"
                  className="px-4 pb-2 pt-8 text-start font-semibold first:ps-10"
                >
                  {t(`packages.${column}`)}
                </th>
              ))}
              <td role="cell" />
            </tr>
          </thead>
          <tbody role="rowgroup" className="block lg:table-row-group">
            {packages.map(({ key, count }) => {
              const price = getItem(key).price ?? 0;

              return (
                <tr
                  key={key}
                  role="row"
                  className="grid grid-cols-2 gap-x-4 border-b border-[#0b2740]/20 p-6 last:border-0 lg:table-row lg:border-0"
                >
                  <th
                    role="rowheader"
                    scope="row"
                    className="col-span-2 text-start text-xl font-bold lg:border-t lg:border-[#0b2740]/20 lg:py-6 lg:pe-4 lg:ps-10"
                  >
                    {t(`services.${key}.title`)}
                  </th>
                  <PackageCell label={t("packages.price")}>
                    <span className="text-2xl font-bold">
                      {formatAmount(price, locale)}
                    </span>
                  </PackageCell>
                  <PackageCell label={t("packages.perApplication")}>
                    <span className="text-2xl font-bold lg:text-lg lg:font-normal">
                      {formatAmount(price / count, locale)}
                    </span>
                  </PackageCell>
                  <PackageCell label={t("packages.withCv")}>
                    <span className="text-lg">
                      {formatAmount(price + cvPrice, locale)}
                    </span>
                  </PackageCell>
                  <PackageCell label={t("packages.suits")}>
                    {t(`packages.suitsText.${key}`)}
                  </PackageCell>
                  <td
                    role="cell"
                    className="col-span-2 mt-5 lg:border-t lg:border-[#0b2740]/20 lg:pe-8 lg:text-end"
                  >
                    <ButtonLink
                      href={`/consultation?service=${key}`}
                      aria-label={`${t("packages.action")}: ${t(`services.${key}.title`)}`}
                      className="w-full lg:w-auto"
                    >
                      {t("packages.action")}
                    </ButtonLink>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <p className="mt-5 max-w-[70ch] text-lg leading-8 text-[var(--text-secondary)]">
          {t("packages.note")}{" "}
          <Link
            href="/solutions/job-application-support"
            className={`font-semibold text-[var(--color-primary)] ${textLink}`}
          >
            {locale === "ar" ? "كيف نقدّم نيابةً عنك" : "See how it works"}
          </Link>
        </p>
      </Section>

      <Section
        aria-labelledby="services"
        background="muted"
        containerClassName="grid gap-10 lg:grid-cols-[0.36fr_1fr] lg:gap-16"
      >
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="services"
            title={t("list.title")}
            description={t("list.description")}
          />
          <nav aria-label={t("list.jump")} className="mt-6 hidden lg:block">
            <ul className="border-s-2 border-[var(--gray-300)]">
              {groups.map(({ key }) => (
                <li key={key}>
                  <a
                    href={`#${key}`}
                    className="-ms-0.5 flex min-h-11 items-center border-s-2 border-transparent py-1.5 ps-4 leading-6 hover:border-[var(--color-accent)] hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                  >
                    {t(`groups.${key}`)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="space-y-14">
          {groups.map(({ key, services }) => (
            <section key={key} aria-labelledby={key}>
              <h3
                id={key}
                className="scroll-mt-28 border-b-2 border-[var(--text-primary)] pb-3 text-2xl font-bold"
              >
                {t(`groups.${key}`)}
              </h3>

              <ul>
                {services.map((service) => {
                  const item = getItem(service);
                  const title = t(`services.${service}.title`);

                  return (
                    <li
                      key={service}
                      className="grid grid-cols-[1fr_auto] items-start gap-x-6 gap-y-2 border-b border-[var(--gray-300)] py-6"
                    >
                      <h4 className="text-xl font-bold leading-7">
                        {item.href === "/consultation" ? (
                          title
                        ) : (
                          <Link href={item.href} className={textLink}>
                            {title}
                          </Link>
                        )}
                      </h4>
                      <p className="max-w-32 text-end text-xl font-bold leading-7 text-[var(--color-primary)] sm:max-w-none">
                        {formatPrice(item, locale)}
                      </p>
                      <div className="col-span-2 leading-7 sm:col-span-1">
                        <p className="max-w-[60ch] text-[var(--gray-700)]">
                          {t(`services.${service}.description`)}
                        </p>
                        <p className="mt-1 text-[var(--text-secondary)]">
                          <span className="font-semibold text-[var(--text-primary)]">
                            {t("list.for")}:
                          </span>{" "}
                          {t(`services.${service}.audience`)}
                        </p>
                      </div>
                      <Link
                        href={`/consultation?service=${service}`}
                        aria-label={`${t("list.request")}: ${title}`}
                        className="group col-span-2 inline-flex min-h-11 items-center gap-2 justify-self-start rounded-[var(--radius-xs)] font-semibold text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] sm:col-span-1 sm:justify-self-end"
                      >
                        {t("list.request")}
                        <ArrowRight
                          aria-hidden="true"
                          className="h-5 w-5 transition-transform group-hover:translate-x-1 motion-reduce:transition-none rtl:rotate-180 rtl:group-hover:-translate-x-1"
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>

              {key === "project" ? (
                <p className="mt-4 max-w-[65ch] leading-7 text-[var(--text-secondary)]">
                  {t("notes.fypScopeNote")}
                </p>
              ) : null}
            </section>
          ))}
        </div>
      </Section>

      <Section aria-labelledby="combos">
        <SectionHeading
          id="combos"
          title={t("combos.title")}
          description={t("combos.description")}
        />

        <div className="mt-10 grid gap-x-12 gap-y-10 lg:grid-cols-3">
          {combos.map((combo) => {
            const items = combo.services.map(getItem);
            const total = items.reduce(
              (sum, item) => sum + (item.price ?? 0),
              0
            );

            return (
              <section key={combo.title}>
                <h3 className="text-balance text-xl font-bold leading-7 lg:min-h-14">
                  {combo.title}
                </h3>
                <dl className="mt-4 grid grid-cols-[1fr_auto] gap-x-6 gap-y-2 leading-7">
                  {items.map((item) => (
                    <Fragment key={item.key}>
                      <dt>{t(`services.${item.key}.title`)}</dt>
                      <dd className="text-end">{formatPrice(item, locale)}</dd>
                    </Fragment>
                  ))}
                  <dt className="border-t-2 border-[var(--color-accent)] pt-2 text-lg font-bold">
                    {t("combos.total")}
                  </dt>
                  <dd className="-ms-6 border-t-2 border-[var(--color-accent)] pt-2 text-end text-lg font-bold">
                    {formatAmount(total, locale)}
                  </dd>
                </dl>
              </section>
            );
          })}
        </div>
      </Section>

      <Section spacing="sm" className="pt-0! sm:pt-0!">
        <div className="grid gap-8 rounded-[2rem] bg-[#c5e8d5] p-6 text-[#0c2b1d] sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:p-12">
          <div>
            <h2 className="text-balance text-[clamp(1.5rem,2.6vw,2.25rem)] font-bold leading-[1.2]">
              {t("tools.title")}
            </h2>
            <p className="mt-4 text-lg leading-8">{t("tools.description")}</p>
          </div>
          <ul className="grid content-start gap-x-8 sm:grid-cols-2">
            {freeTools.map((tool) => (
              <li key={tool.key} className="py-3">
                <Link
                  href={tool.href}
                  className={`inline-flex min-h-11 items-center text-lg font-bold ${textLink}`}
                >
                  {t(`services.${tool.key}.title`)}
                </Link>
                <p className="leading-7">
                  {t(`services.${tool.key}.description`)}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section
        aria-labelledby="notes"
        spacing="sm"
        containerClassName="grid gap-6 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16"
      >
        <SectionHeading id="notes" title={t("notes.title")} />
        <ul className="max-w-[68ch] list-disc space-y-3 ps-6 text-lg leading-8 text-[var(--gray-700)] marker:text-[var(--color-accent)]">
          {(t.raw("notes.items") as string[]).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>

      <FaqSection locale={locale} items={pricingFaqs} />

      <CtaBand
        locale={locale}
        title={t("cta.title")}
        description={t("cta.description")}
        action={{ href: "/consultation", label: t("cta.action") }}
        whatsappMessage={t("whatsappMessage")}
        placement="pricing-cta"
      />
    </main>
  );
}

/** One envelope per application, so the package sizes can be seen. */
function Applications({ count }: Readonly<{ count: number }>) {
  return (
    <span
      aria-hidden="true"
      className="mt-3 grid max-w-sm grid-cols-10 gap-1.5 sm:gap-2"
    >
      {Array.from({ length: count }, (_, index) => (
        <svg key={index} viewBox="0 0 30 22" fill="none" className="w-full">
          <rect width="30" height="22" rx="4" fill="#0f4c81" />
          <path
            d="M4 5.5 L15 13 L26 5.5"
            stroke="#ffdc94"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ))}
    </span>
  );
}

function PackageCell({
  label,
  children,
}: Readonly<{ label: string; children: React.ReactNode }>) {
  return (
    <td
      role="cell"
      className="pt-4 align-middle leading-7 lg:border-t lg:border-[#0b2740]/20 lg:px-4 lg:py-6"
    >
      <span aria-hidden="true" className="block text-base lg:hidden">
        {label}
      </span>
      {children}
    </td>
  );
}
