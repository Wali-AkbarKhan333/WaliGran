import { WhatsAppLink } from "@/components/common/WhatsAppLink";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/page/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { getWhatsAppHref } from "@/lib/whatsapp";
import type { Locale } from "@/types/common";

interface CtaBandProps {
  locale: Locale;
  title: string;
  description: string;
  /** Main button. Defaults to booking a consultation. */
  action?: { href: string; label: string };
  /** Prefilled WhatsApp text, in the page language. */
  whatsappMessage: string;
  /** Analytics label, for example "solution-cv-writing". */
  placement: string;
}

/** Closing band: one main action plus WhatsApp. One per page, at the end. */
export function CtaBand({
  locale,
  title,
  description,
  action = {
    href: "/consultation",
    label: locale === "ar" ? "احجز استشارة" : "Book a consultation",
  },
  whatsappMessage,
  placement,
}: Readonly<CtaBandProps>) {
  const whatsappHref = getWhatsAppHref(whatsappMessage);

  return (
    <Section
      background="primary"
      spacing="sm"
      containerClassName="grid items-center gap-8 lg:grid-cols-[1.3fr_auto] lg:gap-16"
    >
      <SectionHeading title={title} description={description} inverse />

      <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
        <ButtonLink href={action.href} variant="accent" size="lg">
          {action.label}
        </ButtonLink>
        {whatsappHref ? (
          <WhatsAppLink
            href={whatsappHref}
            label={locale === "ar" ? "اسأل عبر واتساب" : "Ask on WhatsApp"}
            locale={locale}
            placement={placement}
          />
        ) : null}
      </div>
    </Section>
  );
}
