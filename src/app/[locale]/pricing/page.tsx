import { normalizeLocale } from "@/lib/localization";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { cn } from "@/lib/utils";
import { RevealOnScroll } from "@/components/common/RevealOnScroll";
import { Section } from "@/components/layout/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { Typography } from "@/components/ui/Typography";
import { createPageMetadata } from "@/lib/seo";
import {
  servicePricing,
  type PricingCategory,
  type ServicePricingItem,
} from "@/config/service-pricing";

interface PricingPageProps {
  params: Promise<{
    locale: string;
  }>;
}

const categoryOrder: readonly PricingCategory[] = [
  "career",
  "branding",
  "jobSearch",
  "academic",
  "portfolio",
  "freeTools",
];

export async function generateMetadata({
  params,
}: PricingPageProps): Promise<Metadata> {
  const { locale } = await params;

  const currentLocale =
    normalizeLocale(locale);

  const t = await getTranslations({
    locale: currentLocale,
    namespace: "PricingPage.metadata",
  });

  return createPageMetadata({
    locale: currentLocale,
    title: t("title"),
    description: t("description"),
    path: "/pricing",
  });
}

export default async function PricingPage({
  params,
}: Readonly<PricingPageProps>) {
  const { locale } = await params;

  const currentLocale =
    normalizeLocale(locale);
  
  setRequestLocale(currentLocale);
  
  const t = await getTranslations({
    locale: currentLocale,
    namespace: "PricingPage",
  });

  return (
    <main>
      <section className="border-b border-[var(--border-color)] bg-[var(--background-section)]">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--color-primary)]">
            {t("eyebrow")}
          </p>

          <h1 className="mt-3 max-w-4xl text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            {t("title")}
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-[var(--text-secondary)]">
            {t("description")}
          </p>
        </div>
      </section>

      {categoryOrder.map((category) => {
        const items = servicePricing.filter(
          (item) => item.category === category
        );

        return (
          <Section
            key={category}
            aria-labelledby={`pricing-${category}`}
            background={
              category === "branding" || category === "academic"
                ? "muted"
                : "default"
            }
          >
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-primary)]">
                {t(`categories.${category}.eyebrow`)}
              </p>

              <Typography
                as="h2"
                id={`pricing-${category}`}
                variant="heading2"
                className="mt-3"
              >
                {t(`categories.${category}.title`)}
              </Typography>

              <Typography tone="secondary" className="mt-4">
                {t(`categories.${category}.description`)}
              </Typography>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {items.map((item, index) => (
                <RevealOnScroll
                  key={item.key}
                  delay={(index % 3) * 100}
                  className="h-full"
                >
                  <PricingCard
                    item={item}
                
                    freeActionLabel={t("actions.openTool")}
                    title={t(`services.${item.key}.title`)}
                    description={t(`services.${item.key}.description`)}
                    actionLabel={t("actions.viewService")}
                    availActionLabel={t("actions.availService")}
                    freeLabel={t("labels.free")}
                    sarLabel={t("labels.sar")}
                    fromLabel={t("labels.from")}
                    toLabel={t("labels.to")}
                    featuredLabel={t("labels.popular")}
                    note={item.noteKey ? t(`notes.${item.noteKey}`) : undefined}
                  />
                </RevealOnScroll>
              ))}
            </div>
          </Section>
        );
      })}

      <Section aria-labelledby="pricing-notes" background="dark">
        <div className="mx-auto max-w-4xl">
          <Typography
            as="h2"
            id="pricing-notes"
            variant="heading2"
            tone="inverse"
          >
            {t("important.title")}
          </Typography>

          <div className="mt-6 space-y-4 text-white/80">
            <p>{t("important.cvRule")}</p>
            <p>{t("important.fypRule")}</p>
            <p>{t("important.scopeRule")}</p>
          </div>
        </div>
      </Section>

      <Section aria-labelledby="pricing-cta" background="primary" spacing="lg">
        <div className="mx-auto max-w-3xl text-center">
          <Typography
            as="h2"
            id="pricing-cta"
            variant="heading1"
            tone="inverse"
          >
            {t("cta.title")}
          </Typography>

          <Typography
            variant="bodyLarge"
            tone="inverse"
            className="mt-5 text-white/85"
          >
            {t("cta.description")}
          </Typography>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/consultation" variant="secondary" size="lg">
              {t("cta.consultation")}
            </ButtonLink>

            <ButtonLink
              href="/contact"
              variant="outline"
              size="lg"
              className="border-white/50 text-white hover:bg-white/10"
            >
              {t("cta.contact")}
            </ButtonLink>
          </div>
        </div>
      </Section>
    </main>
  );
}

function PricingCard({
  item,
  title,
  description,
  actionLabel,
  availActionLabel,
  freeActionLabel,
  freeLabel,
  sarLabel,
  fromLabel,
  toLabel,
  featuredLabel,
  note,
}: Readonly<{
  item: ServicePricingItem;
  title: string;
  description: string;
  actionLabel: string;
  availActionLabel: string;
  freeLabel: string;
  sarLabel: string;
  fromLabel: string;
  toLabel: string;
  featuredLabel: string;
  note?: string;
  freeActionLabel: string;
}>) {
  return (
    <Card
      variant="elevated"
      className={cn(
        "h-full",
        "transition-all duration-300",
        "motion-reduce:transition-none",
        "hover:-translate-y-1.5",
        "hover:shadow-[var(--shadow-lg)]",

        item.featured
          ? [
              "relative",
              "border-[var(--color-primary)]",
              "ring-2",
              "ring-[var(--color-primary)]/20",
              "shadow-[var(--shadow-md)]",
            ].join(" ")
          : ""
      )}
    >
      {item.featured ? (
        <span
          className={cn(
            "absolute end-4 top-4",
            "rounded-full",
            "bg-[var(--color-primary)]",
            "px-3 py-1",
            "text-xs font-bold text-white",
            "shadow-sm",
            "motion-safe:animate-[pulse_3s_ease-in-out_infinite]",
            "motion-reduce:animate-none"
          )}
        >
          {featuredLabel}
        </span>
      ) : null}

      <CardHeader>
        <Typography as="h3" variant="heading4" className="pe-20">
          {title}
        </Typography>

        <div className="mt-5 text-3xl font-bold text-[var(--color-primary)]">
          {formatPrice({
            item,
            freeLabel,
            sarLabel,
            fromLabel,
            toLabel,
          })}
        </div>
      </CardHeader>

      <CardContent>
        <Typography tone="secondary">{description}</Typography>

        {note ? (
          <p className="mt-4 rounded-[var(--radius-md)] bg-[var(--background-section)] p-3 text-sm leading-6 text-[var(--text-secondary)]">
            {note}
          </p>
        ) : null}

        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href={item.href} variant="outline" size="sm">
            {item.pricingType === "free" ? freeActionLabel : actionLabel}
          </ButtonLink>

          {item.pricingType !== "free" ? (
            <ButtonLink
              href={`/consultation?service=${item.key}`}
              variant={item.featured ? "primary" : "secondary"}
              size="sm"
            >
              {availActionLabel}
            </ButtonLink>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}

function formatPrice({
  item,
  freeLabel,
  sarLabel,
  fromLabel,
  toLabel,
}: {
  item: ServicePricingItem;
  freeLabel: string;
  sarLabel: string;
  fromLabel: string;
  toLabel: string;
}): string {
  if (item.pricingType === "free") {
    return freeLabel;
  }

  if (
    item.pricingType === "range" &&
    item.price !== undefined &&
    item.maxPrice !== undefined
  ) {
    return `${fromLabel} ${item.price} ${toLabel} ${item.maxPrice} ${sarLabel}`;
  }

  if (item.pricingType === "starting" && item.price !== undefined) {
    return `${fromLabel} ${item.price} ${sarLabel}`;
  }

  return `${item.price ?? 0} ${sarLabel}`;
}
