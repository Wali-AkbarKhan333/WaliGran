import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { WhatsAppLink } from "@/components/common/WhatsAppLink";
import {
  ApplicationsIllustration,
  ProfileIllustration,
} from "@/components/home/NeedIllustrations";
import { Section } from "@/components/layout/Section";
import { CtaBand } from "@/components/page/CtaBand";
import { FaqSection } from "@/components/page/FaqSection";
import { PageHero } from "@/components/page/PageHero";
import { SectionHeading } from "@/components/page/SectionHeading";
import {
  formatLowestPrice,
  getPricingItems,
} from "@/components/solutions/pricing";
import { tones } from "@/components/solutions/SolutionOffer";
import { ButtonLink } from "@/components/ui/Button";
import {
  solutionBriefs,
  type SolutionBrief,
} from "@/content/solutions/solutions";
import { solutionRepository } from "@/data/repositories";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { getWhatsAppHref } from "@/lib/whatsapp";
import type { Locale } from "@/types/common";

interface Group {
  key: "apply" | "profile" | "direction" | "first";
  tone: SolutionBrief["tone"];
  /** The usual answer comes first. */
  slugs: readonly string[];
}

const groups: readonly Group[] = [
  {
    key: "apply",
    tone: "navy",
    slugs: ["job-application-support", "job-internship-search"],
  },
  {
    key: "profile",
    tone: "amber",
    slugs: [
      "cv-writing",
      "linkedin-profile-optimization",
      "cover-letter-writing",
      "portfolio-github-review",
    ],
  },
  {
    key: "direction",
    tone: "blue",
    slugs: [
      "career-consultation",
      "course-selection-career-alignment",
      "career-roadmap",
    ],
  },
  {
    key: "first",
    tone: "green",
    slugs: ["final-year-project-guidance", "interview-preparation"],
  },
];

interface Faq {
  question: string;
  answer: string;
}

interface OrderStep {
  title: string;
  text: string;
}

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-2 focus-visible:ring-offset-transparent";

export async function SolutionsPage({
  locale,
}: Readonly<{ locale: Locale }>) {
  const t = await getTranslations("Solutions");
  const services = new Map(
    (await solutionRepository.getAll()).map((entry) => [entry.slug, entry])
  );
  const whatsappMessage = t("hero.whatsappMessage");
  const whatsappHref = getWhatsAppHref(whatsappMessage);
  const orderSteps = t.raw("order.steps") as OrderStep[];
  const faqs = (t.raw("faqs") as Faq[]).map(({ question, answer }) => ({
    question: { en: question, ar: question },
    answer: { en: answer, ar: answer },
  }));

  return (
    <main>
      <PageHero
        locale={locale}
        crumbs={[{ label: t("breadcrumb"), href: "/solutions" }]}
        title={t("hero.title")}
        description={t("hero.description")}
        actions={
          <>
            <ButtonLink href="/consultation" variant="accent" size="lg">
              {t("hero.book")}
            </ButtonLink>
            {whatsappHref ? (
              <WhatsAppLink
                href={whatsappHref}
                label={t("hero.whatsapp")}
                locale={locale}
                placement="solutions-hero"
              />
            ) : null}
          </>
        }
        media={
          <nav aria-labelledby="pick-title">
            <p id="pick-title" className="text-2xl font-bold">
              {t("hero.pick")}
            </p>
            <ul className="mt-4 space-y-2">
              {groups.map((group, index) => (
                <li key={group.key} className={["", "lg:ms-6", "lg:ms-12", "lg:ms-[4.5rem]"][index]}>
                  <a
                    href={`#${group.key}`}
                    className={cn(
                      "group flex min-h-16 items-center justify-between gap-4 rounded-2xl px-5 py-4 text-lg font-bold leading-7 sm:px-6",
                      tones[group.tone],
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-primary-deep)]"
                    )}
                  >
                    {t(`groups.${group.key}.pick`)}
                    <ArrowRight
                      aria-hidden="true"
                      className="h-6 w-6 shrink-0 rotate-90 transition-transform group-hover:translate-y-1 motion-reduce:transition-none"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        }
      />

      <Section containerClassName="space-y-6">
        {groups.map((group) => (
          <section
            key={group.key}
            id={group.key}
            aria-labelledby={`${group.key}-title`}
            className={cn(
              "grid scroll-mt-28 gap-8 rounded-[2rem] p-6 sm:p-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:p-12",
              tones[group.tone]
            )}
          >
            <div>
              <h2
                id={`${group.key}-title`}
                className="max-w-[18ch] text-balance text-[clamp(1.75rem,3.4vw,2.75rem)] font-bold leading-[1.14] tracking-[-0.02em]"
              >
                {t(`groups.${group.key}.title`)}
              </h2>
              <p className="mt-4 max-w-[46ch] text-lg leading-8">
                {t(`groups.${group.key}.description`)}
              </p>
              {group.key === "apply" || group.key === "profile" ? (
                <div
                  className={cn(
                    "mt-8 hidden max-w-sm lg:block rtl:-scale-x-100",
                    group.key === "profile" && "[&_*]:animate-none!"
                  )}
                >
                  {group.key === "apply" ? (
                    <ApplicationsIllustration />
                  ) : (
                    <ProfileIllustration />
                  )}
                </div>
              ) : null}
            </div>

            <ul className="self-center">
              {group.slugs.map((slug) => {
                const service = services.get(slug);
                const brief = solutionBriefs[slug];

                if (!service || !brief) {
                  return null;
                }

                return (
                  <li
                    key={slug}
                    className="border-t border-current/25 last:border-b"
                  >
                    <Link
                      href={`/solutions/${slug}`}
                      className={cn(
                        "group grid grid-cols-[1fr_auto] gap-x-5 rounded-[var(--radius-xs)] py-5",
                        focusRing
                      )}
                    >
                      <h3 className="text-xl font-bold underline decoration-current/30 underline-offset-[6px] group-hover:decoration-current">
                        {service.shortTitle[locale]}
                      </h3>
                      <span className="text-lg font-bold">
                        {formatLowestPrice(
                          getPricingItems(brief.pricingKeys),
                          locale
                        )}
                      </span>
                      <span className="mt-2 leading-7">
                        {t(`groups.${group.key}.choose.${slug}`)}
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        className="mt-2 h-6 w-6 justify-self-end transition-transform group-hover:translate-x-1 motion-reduce:transition-none rtl:rotate-180 rtl:group-hover:-translate-x-1"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </Section>

      <Section background="muted" spacing="sm" aria-labelledby="order-title">
        <SectionHeading
          id="order-title"
          title={t("order.title")}
          description={t("order.description")}
        />
        <ol className="mt-10 grid gap-6 lg:grid-cols-5 lg:items-end lg:gap-4">
          {orderSteps.map((step, index) => (
            <li
              key={step.title}
              className="border-s-4 border-[var(--color-accent)] ps-5 lg:border-s-0 lg:border-t-4 lg:ps-0 lg:pt-4"
              style={{ "--step": index } as React.CSSProperties}
            >
              <div className="lg:pb-[calc(var(--step)*1.75rem)]">
                <h3 className="text-xl font-bold text-[var(--text-primary)]">
                  {index + 1}. {step.title}
                </h3>
                <p className="mt-2 leading-7 text-[var(--text-secondary)]">
                  {step.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <FaqSection locale={locale} items={faqs} title={t("faqTitle")} />

      <CtaBand
        locale={locale}
        title={t("cta.title")}
        description={t("cta.description")}
        whatsappMessage={whatsappMessage}
        placement="solutions"
      />
    </main>
  );
}
