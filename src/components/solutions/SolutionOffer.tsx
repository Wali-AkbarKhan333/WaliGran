import { getTranslations } from "next-intl/server";

import { Section } from "@/components/layout/Section";
import { formatPrice } from "@/components/solutions/pricing";
import type { ServicePricingItem } from "@/config/service-pricing";
import type { SolutionBrief } from "@/content/solutions/solutions";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/common";
import type { Solution } from "@/types/solution";

/** Matches the homepage colour for each group of services. */
export const tones: Record<SolutionBrief["tone"], string> = {
  navy: "bg-[var(--color-primary)] text-white",
  amber: "bg-[#ffdc94] text-[#1b1304]",
  blue: "bg-[#cfe5f6] text-[#0b2740]",
  green: "bg-[#c5e8d5] text-[#0c2b1d]",
};

/** The amber accent disappears on the amber panel. */
const rules: Record<SolutionBrief["tone"], string> = {
  navy: "border-[var(--color-accent)]",
  amber: "border-[#1b1304]",
  blue: "border-[var(--color-primary)]",
  green: "border-[#1f6b48]",
};

/** Job application packages, so the page can show the price of one. */
const packageSizes: Record<string, number> = {
  applications5: 5,
  applications10: 10,
  applications20: 20,
};

const headingClass =
  "text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.02em]";

interface SolutionOfferProps {
  locale: Locale;
  solution: Solution;
  brief: SolutionBrief;
  pricing: readonly ServicePricingItem[];
}

/** What it costs, next to exactly what the client receives. */
export async function SolutionOffer({
  locale,
  solution,
  brief,
  pricing,
}: Readonly<SolutionOfferProps>) {
  const t = await getTranslations("SolutionDetail");
  const pricingT = await getTranslations("PricingPage");
  const noteKey = pricing.find((item) => item.noteKey)?.noteKey;
  const isSingle = pricing.length === 1;

  return (
    <Section spacing="sm" aria-labelledby="price-title">
      <div
        className={cn(
          "grid gap-10 rounded-[2rem] p-6 sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-12",
          tones[brief.tone]
        )}
      >
        <div>
          <h2 id="price-title" className={headingClass}>
            {t("price")}
          </h2>

          <ul className="mt-5">
            {pricing.map((item) => {
              const title = pricingT(`services.${item.key}.title`);
              const price = formatPrice(item, locale);
              const size = packageSizes[item.key];

              return isSingle ? (
                <li key={item.key}>
                  <p className="text-[clamp(2.75rem,6vw,4.5rem)] font-bold leading-tight">
                    {price}
                  </p>
                  <h3 className="mt-3 text-xl font-bold">{title}</h3>
                  <p className="mt-2 max-w-[50ch] text-lg leading-8">
                    {pricingT(`services.${item.key}.description`)}
                  </p>
                </li>
              ) : (
                <li
                  key={item.key}
                  className="border-t border-current/25 py-5 last:border-b"
                >
                  <div className="grid grid-cols-[1fr_auto] items-baseline gap-x-5">
                    <h3 className="text-xl font-bold">{title}</h3>
                    <p className="max-w-[9rem] text-end text-2xl font-bold sm:max-w-none">
                      {price}
                    </p>
                  </div>
                  <p className="mt-1.5 max-w-[52ch] leading-7">
                    {size && item.price
                      ? t("perApplication", { price: item.price / size })
                      : pricingT(`services.${item.key}.description`)}
                  </p>
                  <Link
                    href={`/consultation?service=${item.key}`}
                    aria-label={`${t("choose")}: ${title}`}
                    className="inline-flex min-h-11 items-center rounded-[var(--radius-xs)] font-semibold underline decoration-current/40 underline-offset-[6px] hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
                  >
                    {t("choose")}
                  </Link>
                </li>
              );
            })}
          </ul>

          {noteKey ? (
            <p className="mt-5 max-w-[56ch] leading-7">
              {pricingT(`notes.${noteKey}`)}
            </p>
          ) : null}
        </div>

        <div>
          <h2 className={headingClass}>{t("deliverables")}</h2>
          <p className="mt-5 max-w-[56ch] text-lg leading-8">
            {solution.description[locale]}
          </p>
          <ul className="mt-6 space-y-4">
            {solution.deliverables.map((entry) => (
              <li
                key={entry.id}
                className={cn("border-s-4 ps-4 leading-7", rules[brief.tone])}
              >
                <strong className="block text-lg">{entry.title[locale]}</strong>
                {entry.description?.[locale]}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
