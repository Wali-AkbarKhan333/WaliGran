import { Check, X } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { aboutFaqs } from "@/app/[locale]/about/faqs";
import { Section } from "@/components/layout/Section";
import { CtaBand } from "@/components/page/CtaBand";
import { FaqSection } from "@/components/page/FaqSection";
import { LinkRows, type LinkRow } from "@/components/page/LinkRows";
import { PageHero } from "@/components/page/PageHero";
import { SectionHeading } from "@/components/page/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { normalizeLocale } from "@/lib/localization";
import { createPageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/common";

interface AboutPageProps {
  params: Promise<{ locale: string }>;
}

/** Colour and indent of each speech bubble, from coursework to career. */
const bubbleStyles = [
  "bg-[#cfe5f6] text-[#0b2740]",
  "bg-[#ffdc94] text-[#1b1304] ms-auto",
  "bg-[#c5e8d5] text-[#0c2b1d] lg:ms-10",
  "bg-[#cfe5f6] text-[#0b2740] ms-auto lg:me-8",
  "bg-[var(--color-primary)] text-white",
] as const;

export async function generateMetadata({
  params,
}: AboutPageProps): Promise<Metadata> {
  const locale = normalizeLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "AboutPage.metadata" });

  return createPageMetadata({
    locale,
    title: t("title"),
    description: t("description"),
    path: "/about",
  });
}

export default async function AboutPage({ params }: Readonly<AboutPageProps>) {
  const locale = normalizeLocale((await params).locale);

  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "AboutPage" });

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            getStructuredData(
              locale,
              t("metadata.title"),
              t("metadata.description")
            )
          ).replace(/</g, "\\u003c"),
        }}
      />

      <PageHero
        locale={locale}
        crumbs={[{ label: t("crumb"), href: "/about" }]}
        title={t("title")}
        description={t("description")}
        actions={
          <>
            <ButtonLink href="/consultation" variant="accent" size="lg">
              {t("primaryAction")}
            </ButtonLink>
            <ButtonLink href="/solutions" variant="onDark" size="lg">
              {t("secondaryAction")}
            </ButtonLink>
          </>
        }
        media={
          <figure className="mx-auto max-w-md lg:me-0">
            <Image
              src="/brand/tutor-wali-2.png"
              alt={t("imageAlt")}
              width={1053}
              height={1493}
              sizes="(min-width: 1024px) 28rem, 100vw"
              priority
              className="aspect-[4/5] w-full rounded-[2rem] object-cover object-[50%_65%]"
            />
            <figcaption className="mt-4 text-[#d5e5f3]">
              {t("imageCaption")}
            </figcaption>
          </figure>
        }
      />

      <Section
        aria-labelledby="story"
        containerClassName="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20"
      >
        <div>
          <SectionHeading id="story" title={t("story.title")} />
          <div className="mt-6 max-w-[62ch] space-y-5 text-lg leading-8 text-[var(--gray-700)]">
            {(t.raw("story.paragraphs") as string[]).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="lg:pt-3">
          <h3 className="text-lg font-bold">{t("story.questionsTitle")}</h3>
          <ul className="mt-5 flex flex-col items-start gap-3">
            {(t.raw("story.questions") as string[]).map((question, index) => (
              <li
                key={question}
                className={cn(
                  "max-w-[88%] px-6 py-4 text-lg font-semibold leading-7",
                  index % 2 === 0
                    ? "rounded-[1.5rem] rounded-es-none"
                    : "rounded-[1.5rem] rounded-ee-none",
                  bubbleStyles[index % bubbleStyles.length]
                )}
              >
                {question}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section aria-labelledby="principles" className="pt-0! sm:pt-0!">
        <SectionHeading id="principles" title={t("principles.title")} />

        <div className="mt-10 grid overflow-hidden rounded-[2rem] lg:grid-cols-2">
          <div className="bg-[#c5e8d5] p-6 text-[#0c2b1d] sm:p-10 lg:p-12">
            <h3 className="text-2xl font-bold">{t("principles.doTitle")}</h3>
            <ul className="mt-6 space-y-4 text-lg leading-8">
              {(t.raw("principles.do") as string[]).map((item) => (
                <li key={item} className="flex gap-3">
                  <Check aria-hidden="true" className="mt-1 h-6 w-6 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-[var(--color-primary-deep)] p-6 text-white sm:p-10 lg:p-12">
            <h3 className="text-2xl font-bold">{t("principles.dontTitle")}</h3>
            <ul className="mt-6 space-y-4 text-lg leading-8">
              {(t.raw("principles.dont") as string[]).map((item) => (
                <li key={item} className="flex gap-3">
                  <X
                    aria-hidden="true"
                    className="mt-1 h-6 w-6 shrink-0 text-[var(--color-accent)]"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section
        aria-labelledby="help"
        background="muted"
        containerClassName="grid gap-8 lg:grid-cols-[0.45fr_1fr] lg:gap-16"
      >
        <SectionHeading id="help" title={t("help.title")} />
        <LinkRows items={t.raw("help.items") as LinkRow[]} />
      </Section>

      <Section
        aria-labelledby="name"
        containerClassName="grid gap-8 lg:grid-cols-[0.45fr_1fr] lg:gap-16"
      >
        <SectionHeading id="name" title={t("name.title")} />
        <div>
          <dl className="grid gap-8 sm:grid-cols-2">
            <div className="border-s-4 border-[var(--color-accent)] ps-5">
              <dt lang="en" className="text-4xl font-bold text-[var(--color-primary)]">
                Wali
              </dt>
              <dd className="mt-3 max-w-[34ch] text-lg leading-8">
                {t("name.wali")}
              </dd>
            </div>
            <div className="border-s-4 border-[var(--color-accent)] ps-5">
              <dt lang="en" className="text-4xl font-bold text-[var(--color-primary)]">
                Gran
              </dt>
              <dd className="mt-3 max-w-[34ch] text-lg leading-8">
                {t("name.gran")}
              </dd>
            </div>
          </dl>
          <p className="mt-8 text-xl font-semibold">{t("name.together")}</p>
        </div>
      </Section>

      <FaqSection locale={locale} items={aboutFaqs} />

      <CtaBand
        locale={locale}
        title={t("cta.title")}
        description={t("cta.description")}
        whatsappMessage={t("whatsappMessage")}
        placement="about-cta"
      />
    </main>
  );
}

function getStructuredData(
  locale: Locale,
  title: string,
  description: string
) {
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.waligran.com"
  ).replace(/\/+$/, "");
  const pageUrl = `${siteUrl}/${locale}/about`;
  const organizationId = `${siteUrl}/#organization`;
  const personId = `${siteUrl}/about/#tutor-wali`;

  return [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "@id": `${pageUrl}/#aboutpage`,
      url: pageUrl,
      name: title,
      description,
      inLanguage: locale === "ar" ? "ar-SA" : "en-SA",
      about: [{ "@id": organizationId }, { "@id": personId }],
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": organizationId,
      name: "Wali Gran",
      alternateName: ["WaliGran", "واليجران", "والي جران"],
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/brand/waligran-logo.png`,
      },
      areaServed: { "@type": "Country", name: "Saudi Arabia" },
      founder: { "@id": personId },
    },
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": personId,
      name: "Tutor Wali",
      alternateName: "Tutor Wali",
      description:
        locale === "ar"
          ? "مهندس برمجيات ومدرّس ومؤسس واليجران، لديه خبرة في دعم الطلاب والخريجين والمهنيين في التعلم التقني والمشاريع والتطوير المهني."
          : "Software engineer, tutor, and founder of Wali Gran with experience supporting students, graduates, and professionals across technical learning, projects, and career development.",
      jobTitle: ["Software Engineer", "Tutor"],
      knowsAbout: [
        "Software Engineering",
        "Computer Science",
        "Technical Education",
        "Career Guidance",
        "Career Development",
        "Graduation Projects",
        "Senior Projects",
        "CV Writing",
        "Interview Preparation",
        "Professional Development",
      ],
      worksFor: { "@id": organizationId },
    },
  ];
}
