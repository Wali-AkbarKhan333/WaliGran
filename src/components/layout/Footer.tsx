import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

import { Container } from "@/components/layout/Container";
import { LanguageSwitcher } from "@/components/navigation/LanguageSwitcher";
import {
  footerSections,
  type FooterSection,
} from "@/config/footer";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

interface FooterProps {
  locale: string;
}

type FooterSectionKey = FooterSection["key"];

export async function Footer({
  locale,
}: Readonly<FooterProps>) {
  const t = await getTranslations("Footer");

  const currentYear = new Date().getFullYear();

  const sectionLabels: Record<FooterSectionKey, string> = {
    platform: t("sections.platform"),
    explore: t("sections.explore"),
    company: t("sections.company"),
    legal: t("sections.legal"),
  };

  return (
    <footer
      className={cn(
        "border-t border-[var(--border-color)]",
        "bg-[var(--gray-900)]",
        "text-[var(--text-inverse)]"
      )}
    >
      <Container size="wide">
        <div className="grid gap-10 py-14 sm:py-16 lg:grid-cols-[1.3fr_2fr] lg:gap-16">
          <div className="max-w-md">
            <Link
              href="/"
              aria-label={t("homeLabel")}
              className={cn(
                "inline-flex items-center gap-3",
                "rounded-[var(--radius-md)]",
                "focus-visible:outline-none",
                "focus-visible:ring-2",
                "focus-visible:ring-white",
                "focus-visible:ring-offset-2",
                "focus-visible:ring-offset-[var(--gray-900)]"
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "flex h-11 w-11 items-center justify-center",
                  "rounded-[var(--radius-md)]",
                  "bg-[var(--color-primary)]",
                  "text-lg font-bold text-white"
                )}
              >
                W
              </span>

              <span className="text-2xl font-bold tracking-tight">
                Wali Gran
              </span>
            </Link>

            <p className="mt-5 text-base leading-7 text-[var(--gray-300)]">
              {t("description")}
            </p>

            <div className="mt-6">
              <Suspense fallback={null}>
                <LanguageSwitcher
                  locale={locale}
                  label={t("changeLanguage")}
                  className={cn(
                    "border border-[var(--gray-700)]",
                    "text-[var(--gray-200)]",
                    "hover:bg-[var(--gray-800)]",
                    "hover:text-white",
                    "focus-visible:ring-white",
                    "focus-visible:ring-offset-[var(--gray-900)]"
                  )}
                />
              </Suspense>
            </div>
          </div>

          <nav
            aria-label={t("footerNavigationLabel")}
            className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4"
          >
            {footerSections.map((section) => (
              <div key={section.key}>
                <h2 className="text-sm font-semibold text-white">
                  {sectionLabels[section.key]}
                </h2>

                <ul className="mt-4 space-y-3">
                  {section.links.map((link) => (
                    <li key={link.key}>
                      <Link
                        href={link.href}
                        className={cn(
                          "inline-flex rounded-sm",
                          "text-sm leading-6",
                          "text-[var(--gray-300)]",
                          "transition-colors duration-200",
                          "hover:text-white",
                          "focus-visible:outline-none",
                          "focus-visible:ring-2",
                          "focus-visible:ring-white",
                          "focus-visible:ring-offset-2",
                          "focus-visible:ring-offset-[var(--gray-900)]"
                        )}
                      >
                        {t(`links.${link.key}`)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div
          className={cn(
            "flex flex-col gap-4",
            "border-t border-[var(--gray-700)]",
            "py-6",
            "sm:flex-row sm:items-center sm:justify-between"
          )}
        >
          <p className="text-sm text-[var(--gray-400)]">
            {t("copyright", {
              year: currentYear,
            })}
          </p>

          <p className="text-sm text-[var(--gray-400)]">
            {t("tagline")}
          </p>
        </div>
      </Container>
    </footer>
  );
}
