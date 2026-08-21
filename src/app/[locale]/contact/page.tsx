import type { Metadata } from "next";
import {
  Mail,
  MessageSquareText,
  ShieldCheck,
} from "lucide-react";
import {
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { createPageMetadata } from "@/lib/seo";

import {
  ContactForm,
  type ContactFormTranslations,
} from "@/components/forms/contact-form";

interface ContactPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export async function generateMetadata({
  params,
}: ContactPageProps): Promise<Metadata> {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: "ContactPage.metadata",
  });

  const currentLocale =
  locale === "ar" ? "ar" : "en";

return createPageMetadata({
  locale: currentLocale,
  title: t("title"),
  description: t("description"),
  path: "/contact",
});
}

export default async function ContactPage({
  params,
}: Readonly<ContactPageProps>) {
  const { locale } = await params;

  setRequestLocale(locale);

  const pageT = await getTranslations({
    locale,
    namespace: "ContactPage",
  });

  const formT = await getTranslations({
    locale,
    namespace: "ContactForm",
  });

  const safeLocale: "en" | "ar" =
    locale === "ar" ? "ar" : "en";

  const formTranslations: ContactFormTranslations = {
    name: formT("name"),
    namePlaceholder: formT("namePlaceholder"),

    email: formT("email"),
    emailPlaceholder: formT("emailPlaceholder"),

    phone: formT("phone"),
    phonePlaceholder: formT("phonePlaceholder"),
    phoneHelp: formT("phoneHelp"),

    personType: formT("personType"),
    personTypePlaceholder: formT(
      "personTypePlaceholder"
    ),
    studentOption: formT("studentOption"),
    employeeOption: formT("employeeOption"),
    otherOption: formT("otherOption"),

    universityName: formT("universityName"),
    universityNamePlaceholder: formT(
      "universityNamePlaceholder"
    ),

    companyName: formT("companyName"),
    companyNamePlaceholder: formT(
      "companyNamePlaceholder"
    ),

    otherOrganization: formT(
      "otherOrganization"
    ),
    otherOrganizationPlaceholder: formT(
      "otherOrganizationPlaceholder"
    ),

    optional: formT("optional"),

    subject: formT("subject"),
    subjectPlaceholder: formT(
      "subjectPlaceholder"
    ),

    message: formT("message"),
    messagePlaceholder: formT(
      "messagePlaceholder"
    ),

    submit: formT("submit"),
    submitting: formT("submitting"),

    requiredError: formT("requiredError"),
    emailError: formT("emailError"),
    phoneError: formT("phoneError"),
    personTypeError: formT(
      "personTypeError"
    ),
    messageLengthError: formT(
      "messageLengthError"
    ),
    requestError: formT("requestError"),

    successTitle: formT("successTitle"),
    successDescription: formT(
      "successDescription"
    ),
    sendAnother: formT("sendAnother"),
  };

  return (
    <main>
      <section className="border-b border-[var(--border-color)] bg-[var(--background-section)]">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--color-primary)]">
            {pageT("eyebrow")}
          </p>

          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            {pageT("title")}
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-[var(--text-secondary)]">
            {pageT("description")}
          </p>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.8fr_1.4fr] lg:px-8">
        <aside className="space-y-5">
          <ContactInformationCard
            icon={MessageSquareText}
            title={pageT(
              "cards.general.title"
            )}
            description={pageT(
              "cards.general.description"
            )}
          />

          <ContactInformationCard
            icon={Mail}
            title={pageT(
              "cards.feedback.title"
            )}
            description={pageT(
              "cards.feedback.description"
            )}
          />

          <ContactInformationCard
            icon={ShieldCheck}
            title={pageT(
              "cards.privacy.title"
            )}
            description={pageT(
              "cards.privacy.description"
            )}
          />
        </aside>

        <ContactForm
          locale={safeLocale}
          translations={formTranslations}
        />
      </section>
    </main>
  );
}

function ContactInformationCard({
  icon: Icon,
  title,
  description,
}: Readonly<{
  icon: typeof Mail;
  title: string;
  description: string;
}>) {
  return (
    <div className="rounded-[var(--radius-lg)] border border-[var(--border-color)] bg-[var(--background-card)] p-5">
      <div className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-primary-light)] text-[var(--color-primary)]">
        <Icon
          aria-hidden="true"
          className="h-5 w-5"
        />
      </div>

      <h2 className="mt-4 text-lg font-bold text-[var(--text-primary)]">
        {title}
      </h2>

      <p className="mt-2 leading-7 text-[var(--text-secondary)]">
        {description}
      </p>
    </div>
  );
}