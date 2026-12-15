import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { consultationFaqs } from "@/app/[locale]/consultation/faqs";
import { formatPrice } from "@/app/[locale]/pricing/format-price";
import { WhatsAppLink } from "@/components/common/WhatsAppLink";
import {
  ConsultationForm,
  type ServiceGroup,
} from "@/components/forms/consultation-form";
import { Section } from "@/components/layout/Section";
import { CtaBand } from "@/components/page/CtaBand";
import { FaqSection } from "@/components/page/FaqSection";
import { PageHero } from "@/components/page/PageHero";
import { SectionHeading } from "@/components/page/SectionHeading";
import {
  servicePricing,
  type PricingCategory,
} from "@/config/service-pricing";
import { Link } from "@/i18n/navigation";
import { normalizeLocale } from "@/lib/localization";
import { createPageMetadata } from "@/lib/seo";
import { getWhatsAppHref } from "@/lib/whatsapp";
import { messages } from "@/messages";
import type { Locale } from "@/types/common";

interface ConsultationPageProps {
  params: Promise<{ locale: string }>;
}

/** Headings of the service list in the form, in the order they appear. */
const serviceGroups: readonly {
  categories: readonly PricingCategory[];
  label: Record<Locale, string>;
}[] = [
  {
    categories: ["jobSearch"],
    label: { en: "Job search", ar: "البحث عن عمل" },
  },
  {
    categories: ["branding", "portfolio"],
    label: { en: "CV, LinkedIn and portfolio", ar: "السيرة ولينكدإن وملف الأعمال" },
  },
  {
    categories: ["career"],
    label: {
      en: "Students and recent graduates",
      ar: "للطلاب والخريجين الجدد",
    },
  },
  {
    categories: ["academic"],
    label: { en: "Graduation project", ar: "مشروع التخرج" },
  },
];

export async function generateMetadata({
  params,
}: ConsultationPageProps): Promise<Metadata> {
  const locale = normalizeLocale((await params).locale);
  const t = await getTranslations({
    locale,
    namespace: "ConsultationPage.metadata",
  });

  return createPageMetadata({
    locale,
    title: t("title"),
    description: t("description"),
    path: "/consultation",
  });
}

export default async function ConsultationPage({
  params,
}: Readonly<ConsultationPageProps>) {
  const locale = normalizeLocale((await params).locale);

  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "ConsultationPage" });
  const pricingT = await getTranslations({ locale, namespace: "PricingPage" });
  const whatsappHref = getWhatsAppHref(t("whatsapp.message"));

  const steps = t.raw("steps.items") as {
    title: string;
    description: string;
  }[];
  const choices = t.raw("choose.items") as {
    service: string;
    situation: string;
  }[];

  const formGroups: readonly ServiceGroup[] = serviceGroups.map((group) => ({
    label: group.label[locale],
    options: servicePricing
      .filter((item) => group.categories.includes(item.category))
      .map((item) => ({
        value: item.key,
        label: pricingT(`services.${item.key}.title`),
        price: formatPrice(item, locale),
        note: item.noteKey ? pricingT(`notes.${item.noteKey}`) : undefined,
      })),
  }));

  return (
    <main>
      <PageHero
        locale={locale}
        crumbs={[{ label: t("crumb"), href: "/consultation" }]}
        title={t("title")}
        description={t("description")}
        className="max-lg:pb-8"
        // Reserves the second column: the form below slides up into it.
        media={<div aria-hidden="true" className="hidden lg:block lg:h-72" />}
      />

      <Section
        spacing="sm"
        className="relative pt-0! sm:pt-0!"
        containerClassName="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16"
      >
        <div className="-mt-16 min-w-0 lg:order-2 lg:-mt-[23rem]">
          <ConsultationForm
            locale={locale}
            copy={messages[locale].ConsultationForm}
            serviceGroups={formGroups}
          />
        </div>

        <div className="lg:pt-16">
          <h2 className="text-balance text-[clamp(1.5rem,2.6vw,2.25rem)] font-bold leading-[1.2]">
            {t("steps.title")}
          </h2>

          <ol className="mt-8">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="relative flex gap-5 pb-9 last:pb-0"
              >
                {index < steps.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="absolute start-[1.1875rem] top-10 h-full w-0.5 bg-[var(--color-accent)]"
                  />
                ) : null}
                <span
                  aria-hidden="true"
                  className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] font-bold text-white"
                >
                  {index + 1}
                </span>
                <div className="pt-1">
                  <h3 className="text-xl font-bold">{step.title}</h3>
                  <p className="mt-2 max-w-[52ch] text-lg leading-8 text-[var(--text-secondary)]">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          {whatsappHref ? (
            <div className="mt-10 flex flex-col items-start gap-5 rounded-[2rem] bg-[#c5e8d5] p-6 text-[#0c2b1d] sm:p-8">
              <div>
                <h2 className="text-2xl font-bold">{t("whatsapp.title")}</h2>
                <p className="mt-1 text-lg">{t("whatsapp.description")}</p>
              </div>
              <WhatsAppLink
                href={whatsappHref}
                label={t("whatsapp.label")}
                locale={locale}
                placement="consultation-aside"
              />
            </div>
          ) : null}
        </div>
      </Section>

      <Section aria-labelledby="choose" background="muted">
        <SectionHeading
          id="choose"
          title={t("choose.title")}
          description={t("choose.description")}
        />

        <ul className="mt-10 border-t border-[var(--gray-300)]">
          {choices.map(({ service, situation }) => {
            const item = servicePricing.find((entry) => entry.key === service);

            return item ? (
              <li key={service} className="border-b border-[var(--gray-300)]">
                <Link
                  href={`/consultation?service=${service}`}
                  className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 rounded-[var(--radius-xs)] py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] lg:grid-cols-[1.2fr_1fr_auto]"
                >
                  <span className="text-lg leading-7 lg:text-xl">
                    {situation}
                  </span>
                  <span className="col-start-1 font-bold leading-7 text-[var(--color-primary)] lg:col-start-2 lg:text-lg">
                    {pricingT(`services.${service}.title`)}
                    <span className="font-normal text-[var(--text-secondary)]">
                      {" · "}
                      {formatPrice(item, locale)}
                    </span>
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="col-start-2 row-span-2 row-start-1 h-6 w-6 text-[var(--color-primary)] transition-transform group-hover:translate-x-1 motion-reduce:transition-none lg:col-start-3 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                  />
                </Link>
              </li>
            ) : null;
          })}
        </ul>
      </Section>

      <FaqSection locale={locale} items={consultationFaqs} />

      <CtaBand
        locale={locale}
        title={t("cta.title")}
        description={t("cta.description")}
        action={{ href: "/pricing", label: t("cta.action") }}
        whatsappMessage={t("whatsapp.message")}
        placement="consultation-cta"
      />
    </main>
  );
}
