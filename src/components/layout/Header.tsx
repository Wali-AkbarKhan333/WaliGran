import { Search } from "lucide-react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

import { Container } from "@/components/layout/Container";
import { DesktopNavigation } from "@/components/navigation/DesktopNavigation";
import { LanguageSwitcher } from "@/components/navigation/LanguageSwitcher";
import { MobileNavigation } from "@/components/navigation/MobileNavigation";
import {
  primaryNavigation,
  type NavigationGroupKey,
  type NavigationLinkKey,
  type NavigationSectionKey,
} from "@/config/navigation";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

interface HeaderProps {
  locale: string;
}

export async function Header({ locale }: Readonly<HeaderProps>) {
  const t = await getTranslations({
    locale,
    namespace: "Navigation",
  });

  const groupLabels: Record<NavigationGroupKey, string> = {
    explore: t("groups.explore"),
    services: t("groups.services"),
    careerTools: t("groups.careerTools"),
    support: t("groups.support"),
  };
  const sectionLabels: Record<NavigationSectionKey, string> = {
    careerPlanning: t("sections.careerPlanning"),

    applicationsBranding: t("sections.applicationsBranding"),

    academicPortfolio: t("sections.academicPortfolio"),
  };

  const linkLabels: Record<NavigationLinkKey, string> = {
    fypGuidance: t("links.fypGuidance"),
    jobApplicationSupport: t("links.jobApplicationSupport"),
    linkedinOptimization: t("links.linkedinOptimization"),
    jobInternshipSearch: t("links.jobInternshipSearch"),
    pricing: t("links.pricing"),
    careerPaths: t("links.careerPaths"),
    careerRoadmap: t("links.careerRoadmap"),
    courseSelection: t("links.courseSelection"),

    coverLetterWriting: t("links.coverLetterWriting"),

    portfolioReview: t("links.portfolioReview"),
    industries: t("links.industries"),
    cities: t("links.cities"),
    companies: t("links.companies"),
    universities: t("links.universities"),

    careerConsultation: t("links.careerConsultation"),
    cvWriting: t("links.cvWriting"),
    interviewPreparation: t("links.interviewPreparation"),

    careerAdvisor: t("links.careerAdvisor"),
    careerMatch: t("links.careerMatch"),
    cvAnalyzer: t("links.cvAnalyzer"),
    atsScanner: t("links.atsScanner"),
    coverLetter: t("links.coverLetter"),
    interviewCoach: t("links.interviewCoach"),
    skillsGap: t("links.skillsGap"),

    resources: t("links.resources"),
    consultation: t("links.consultation"),
    about: t("links.about"),
    contact: t("links.contact"),
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50",
        "border-b border-[var(--border-color)]",
        "bg-white"
      )}
    >
      <Container size="wide">
        <div className="relative flex min-h-18 items-center justify-between gap-4 py-3">
          <Link
            href="/"
            className={cn(
              "inline-flex shrink-0 flex-col items-center gap-1",
              "rounded-[var(--radius-md)]",
              "focus-visible:outline-none",
              "focus-visible:ring-2",
              "focus-visible:ring-[var(--color-primary)]",
              "focus-visible:ring-offset-2"
            )}
          >
            <Image
              src="/brand/waligran-logo.svg"
              alt={locale === "ar" ? "واليجران Wali Gran" : "Wali Gran"}
              width={799}
              height={142}
              priority
              unoptimized
              className="h-auto w-[132px] sm:w-[170px] lg:w-[185px]"
            />
            <span
              lang="en"
              dir="ltr"
              className="whitespace-nowrap font-[Georgia,'Times_New_Roman',serif] text-[0.5625rem] font-medium leading-none text-[#06153a] sm:text-[0.625rem] sm:tracking-[0.08em]"
            >
              Your Career. Our Guidance.
            </span>
          </Link>

          <DesktopNavigation
            items={primaryNavigation}
            groupLabels={groupLabels}
            sectionLabels={sectionLabels}
            linkLabels={linkLabels}
            primaryNavigationLabel={t("primaryNavigation")}
            openSubmenuLabel={t("openSubmenu", {
              name: "{name}",
            })}
            closeSubmenuLabel={t("closeSubmenu", {
              name: "{name}",
            })}
          />

          <div className="flex shrink-0 items-center gap-1">
            <Link
              href="/search"
              aria-label={locale === "ar" ? "البحث" : "Search"}
              title={locale === "ar" ? "البحث" : "Search"}
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center",
                "rounded-[var(--radius-md)]",
                "text-[var(--text-secondary)]",
                "transition-colors duration-200",
                "hover:bg-[var(--gray-100)]",
                "hover:text-[var(--color-primary)]",
                "focus-visible:outline-none",
                "focus-visible:ring-2",
                "focus-visible:ring-[var(--color-primary)]",
                "focus-visible:ring-offset-2"
              )}
            >
              <Search aria-hidden="true" className="h-5 w-5" />
            </Link>

            <Suspense fallback={null}>
              <LanguageSwitcher
                locale={locale}
                label={t("changeLanguage")}
              />
            </Suspense>

            <Link
              href="/consultation"
              className={cn(
                "hidden min-h-10 items-center justify-center",
                "rounded-[var(--radius-md)]",
                "border border-[var(--color-primary)]",
                "bg-[var(--color-primary)] px-4",
                "text-sm font-semibold",
                "text-[var(--text-inverse)]",
                "transition-colors duration-200",
                "hover:border-[var(--color-primary-dark)]",
                "hover:bg-[var(--color-primary-dark)]",
                "focus-visible:outline-none",
                "focus-visible:ring-2",
                "focus-visible:ring-[var(--color-primary)]",
                "focus-visible:ring-offset-2",
                "md:inline-flex"
              )}
            >
              {t("consultation")}
            </Link>

            <MobileNavigation
              items={primaryNavigation}
              groupLabels={groupLabels}
              sectionLabels={sectionLabels}
              linkLabels={linkLabels}
              openLabel={t("openMenu")}
              closeLabel={t("closeMenu")}
              consultationLabel={t("consultation")}
              mobileNavigationLabel={t("mobileNavigation")}
            />
          </div>
        </div>
      </Container>
    </header>
  );
}
