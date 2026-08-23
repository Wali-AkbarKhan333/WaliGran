import type { Metadata } from "next";
import {
  CalendarClock,
  Languages,
  MessageCircle,
} from "lucide-react";
import {
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { Suspense } from "react";
import { createPageMetadata } from "@/lib/seo";

import {
  ConsultationForm,
  type ConsultationFormTranslations,
} from "@/components/forms/consultation-form";

interface ConsultationPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export async function generateMetadata({
  params,
}: ConsultationPageProps): Promise<Metadata> {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: "ConsultationPage.metadata",
  });

  const currentLocale =
  locale === "ar" ? "ar" : "en";

return createPageMetadata({
  locale: currentLocale,
  title: t("title"),
  description: t("description"),
  path: "/consultation",
});
}

export default async function ConsultationPage({
  params,
}: Readonly<ConsultationPageProps>) {
  const { locale } = await params;

  setRequestLocale(locale);

  const pageT = await getTranslations({
    locale,
    namespace: "ConsultationPage",
  });

  const formT = await getTranslations({
    locale,
    namespace: "ConsultationForm",
  });

  const safeLocale: "en" | "ar" =
    locale === "ar" ? "ar" : "en";

  const formTranslations: ConsultationFormTranslations = {
    name: formT("name"),
    namePlaceholder: formT("namePlaceholder"),

    email: formT("email"),
    emailPlaceholder: formT("emailPlaceholder"),

    phone: formT("phone"),
    phonePlaceholder: formT("phonePlaceholder"),
    phoneHelp: formT("phoneHelp"),

    userType: formT("userType"),
    userTypePlaceholder: formT("userTypePlaceholder"),
    studentOption: formT("studentOption"),
    employeeOption: formT("employeeOption"),
    graduateOption: formT("graduateOption"),
    otherOption: formT("otherOption"),

    universityName: formT("universityName"),
    universityNamePlaceholder: formT(
      "universityNamePlaceholder"
    ),

    companyName: formT("companyName"),
    companyNamePlaceholder: formT(
      "companyNamePlaceholder"
    ),

    otherOrganization: formT("otherOrganization"),
    otherOrganizationPlaceholder: formT(
      "otherOrganizationPlaceholder"
    ),

    optional: formT("optional"),

    service: formT("service"),
servicePlaceholder: formT(
  "servicePlaceholder"
),

careerConsultationOption: formT(
  "careerConsultationOption"
),

careerRoadmapOption: formT(
  "careerRoadmapOption"
),

courseSelectionOption: formT(
  "courseSelectionOption"
),

cvWritingOption: formT(
  "cvWritingOption"
),

cvCustomizationOption: formT(
  "cvCustomizationOption"
),

coverLetterWritingOption: formT(
  "coverLetterWritingOption"
),

linkedinCreationOption: formT(
  "linkedinCreationOption"
),

linkedinReviewOption: formT(
  "linkedinReviewOption"
),

jobSearchStrategyOption: formT(
  "jobSearchStrategyOption"
),

applications5Option: formT(
  "applications5Option"
),

applications10Option: formT(
  "applications10Option"
),

applications20Option: formT(
  "applications20Option"
),

mockInterviewOption: formT(
  "mockInterviewOption"
),

fypDirectionOption: formT(
  "fypDirectionOption"
),

fypEndToEndOption: formT(
  "fypEndToEndOption"
),

portfolioReviewOption: formT(
  "portfolioReviewOption"
),

otherServiceOption: formT(
  "otherServiceOption"
),

selectedPrice: formT(
  "selectedPrice"
),

    targetArea: formT("targetArea"),
    targetAreaPlaceholder: formT(
      "targetAreaPlaceholder"
    ),

    preferredLanguage: formT("preferredLanguage"),
    preferredLanguagePlaceholder: formT(
      "preferredLanguagePlaceholder"
    ),
    englishOption: formT("englishOption"),
    arabicOption: formT("arabicOption"),

    preferredContactMethod: formT(
      "preferredContactMethod"
    ),
    preferredContactMethodPlaceholder: formT(
      "preferredContactMethodPlaceholder"
    ),
    whatsappOption: formT("whatsappOption"),
    phoneOption: formT("phoneOption"),
    emailOption: formT("emailOption"),

    background: formT("background"),
    backgroundPlaceholder: formT(
      "backgroundPlaceholder"
    ),

    goals: formT("goals"),
    goalsPlaceholder: formT("goalsPlaceholder"),

    preferredDate: formT("preferredDate"),
    preferredTime: formT("preferredTime"),

    consentLabel: formT("consentLabel"),

    submit: formT("submit"),
    submitting: formT("submitting"),

    requiredError: formT("requiredError"),
    emailError: formT("emailError"),
    phoneError: formT("phoneError"),
    backgroundLengthError: formT(
      "backgroundLengthError"
    ),
    goalsLengthError: formT("goalsLengthError"),
    consentError: formT("consentError"),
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

          <h1 className="mt-3 max-w-4xl text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            {pageT("title")}
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-[var(--text-secondary)]">
            {pageT("description")}
          </p>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.8fr_1.4fr] lg:px-8">
        <aside className="space-y-5">
          <InformationCard
            icon={MessageCircle}
            title={pageT("cards.guidance.title")}
            description={pageT(
              "cards.guidance.description"
            )}
          />

          <InformationCard
            icon={Languages}
            title={pageT("cards.language.title")}
            description={pageT(
              "cards.language.description"
            )}
          />

          <InformationCard
            icon={CalendarClock}
            title={pageT("cards.timing.title")}
            description={pageT(
              "cards.timing.description"
            )}
          />
        </aside>

        <Suspense
          fallback={
            <div
              aria-hidden="true"
              className="min-h-[40rem] rounded-[var(--radius-lg)] border border-[var(--border-color)] bg-[var(--background-card)]"
            />
          }
        >
          <ConsultationForm
            locale={safeLocale}
            translations={formTranslations}
          />
        </Suspense>
      </section>
    </main>
  );
}

function InformationCard({
  icon: Icon,
  title,
  description,
}: Readonly<{
  icon: typeof MessageCircle;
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
