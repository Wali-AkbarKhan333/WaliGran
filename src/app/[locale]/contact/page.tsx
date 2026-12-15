import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { contactFaqs } from "@/app/[locale]/contact/faqs";
import { WhatsAppLink } from "@/components/common/WhatsAppLink";
import { ContactForm } from "@/components/forms/contact-form";
import { Section } from "@/components/layout/Section";
import { CtaBand } from "@/components/page/CtaBand";
import { FaqSection } from "@/components/page/FaqSection";
import { PageHero } from "@/components/page/PageHero";
import { Link } from "@/i18n/navigation";
import { normalizeLocale } from "@/lib/localization";
import { createPageMetadata } from "@/lib/seo";
import { getWhatsAppHref } from "@/lib/whatsapp";
import { messages } from "@/messages";

interface ContactPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: ContactPageProps): Promise<Metadata> {
  const locale = normalizeLocale((await params).locale);
  const t = await getTranslations({
    locale,
    namespace: "ContactPage.metadata",
  });

  return createPageMetadata({
    locale,
    title: t("title"),
    description: t("description"),
    path: "/contact",
  });
}

export default async function ContactPage({
  params,
}: Readonly<ContactPageProps>) {
  const locale = normalizeLocale((await params).locale);

  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "ContactPage" });
  const whatsappHref = getWhatsAppHref(t("whatsappMessage"));
  const links = t.raw("links") as {
    href: string;
    title: string;
    description: string;
  }[];

  return (
    <main>
      <PageHero
        locale={locale}
        crumbs={[{ label: t("crumb"), href: "/contact" }]}
        title={t("title")}
        description={t("description")}
        actions={
          whatsappHref ? (
            <WhatsAppLink
              href={whatsappHref}
              label={t("whatsapp")}
              locale={locale}
              placement="contact-hero"
            />
          ) : null
        }
        media={
          <figure>
            <blockquote className="relative rounded-[2rem] rounded-ee-none bg-[#c5e8d5] p-6 text-xl font-semibold leading-9 text-[#0c2b1d] sm:p-8">
              {t("example.text")}
              <svg
                aria-hidden="true"
                viewBox="0 0 40 28"
                className="absolute -bottom-7 end-0 h-7 w-10 rtl:-scale-x-100"
              >
                <path d="M0 0 H40 V28 Z" fill="#c5e8d5" />
              </svg>
            </blockquote>
            <figcaption className="mt-8 max-w-[44ch] leading-7 text-[#d5e5f3] lg:mt-4">
              <strong className="text-white">{t("example.label")}.</strong>{" "}
              {t("example.why")}
            </figcaption>
          </figure>
        }
      />

      <Section
        background="muted"
        containerClassName="grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:gap-20"
      >
        <ContactForm locale={locale} copy={messages[locale].ContactForm} />

        <div className="lg:sticky lg:top-28 lg:self-start lg:pt-8">
          <h2 className="text-2xl font-bold">{t("asideTitle")}</h2>
          <ul className="mt-5 border-t border-[var(--gray-300)]">
            {links.map((link) => (
              <li key={link.href} className="border-b border-[var(--gray-300)]">
                <Link
                  href={link.href}
                  className="group block rounded-[var(--radius-xs)] py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                >
                  <span className="text-xl font-bold text-[var(--color-primary)] underline decoration-current/30 underline-offset-[6px] group-hover:decoration-current">
                    {link.title}
                  </span>
                  <span className="mt-2 block text-lg leading-7 text-[var(--text-secondary)]">
                    {link.description}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <FaqSection locale={locale} items={contactFaqs} />

      <CtaBand
        locale={locale}
        title={t("cta.title")}
        description={t("cta.description")}
        whatsappMessage={t("whatsappMessage")}
        placement="contact-cta"
      />
    </main>
  );
}
