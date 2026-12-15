import type { ReactNode } from "react";

import { Container } from "@/components/layout/Container";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/common";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.waligran.com"
).replace(/\/+$/, "");

export interface Crumb {
  label: string;
  /** Path without the locale, for example "/solutions". */
  href: string;
}

interface PageHeroProps {
  locale: Locale;
  /** Every level including the current page. "Home" is added for you. */
  crumbs: readonly Crumb[];
  eyebrow?: string;
  title: string;
  description: string;
  /** Short facts shown under the buttons, for example a price or duration. */
  facts?: readonly string[];
  /** Buttons. Use ButtonLink variant="accent" and variant="onDark". */
  actions?: ReactNode;
  /** Illustration or working widget. Sits beside the text on large screens. */
  media?: ReactNode;
  className?: string;
}

/** Dark page opening shared by every inner page. Also emits breadcrumb data. */
export function PageHero({
  locale,
  crumbs,
  eyebrow,
  title,
  description,
  facts,
  actions,
  media,
  className,
}: Readonly<PageHeroProps>) {
  const trail: readonly Crumb[] = [
    { label: locale === "ar" ? "الرئيسية" : "Home", href: "" },
    ...crumbs,
  ];

  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      item: `${siteUrl}/${locale}${crumb.href}`,
    })),
  };

  return (
    <section
      className={cn(
        "overflow-x-clip bg-[var(--color-primary-deep)] text-white",
        className
      )}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbData).replace(/</g, "\\u003c"),
        }}
      />

      <Container size="wide" className="pb-14 pt-6 lg:pb-20 lg:pt-8">
        <nav aria-label={locale === "ar" ? "مسار الصفحة" : "Breadcrumb"}>
          <ol className="flex flex-wrap items-center gap-x-2 text-sm text-[#a9c6e0]">
            {trail.map((crumb, index) => {
              const isCurrent = index === trail.length - 1;

              return (
                <li key={crumb.href} className="flex items-center gap-x-2">
                  {index > 0 ? <span aria-hidden="true">/</span> : null}
                  {isCurrent ? (
                    <span aria-current="page" className="py-2 text-white">
                      {crumb.label}
                    </span>
                  ) : (
                    <Link
                      href={crumb.href || "/"}
                      className="rounded-[var(--radius-xs)] py-2 underline-offset-4 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      {crumb.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <div
          className={cn(
            "mt-8 grid items-center gap-10 lg:mt-10",
            media && "lg:grid-cols-[1.1fr_0.9fr] lg:gap-16"
          )}
        >
          <div className="min-w-0">
            {eyebrow ? (
              <p className="mb-4 font-semibold text-[#a9c6e0]">{eyebrow}</p>
            ) : null}

            <h1 className="max-w-[20ch] text-balance text-[clamp(2.125rem,4.4vw,3.75rem)] font-bold leading-[1.1] tracking-[-0.025em]">
              {title}
            </h1>

            <p className="mt-5 max-w-[60ch] text-pretty text-lg leading-8 text-[#d5e5f3]">
              {description}
            </p>

            {actions ? (
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {actions}
              </div>
            ) : null}

            {facts?.length ? (
              <ul className="mt-7 flex flex-wrap gap-x-8 gap-y-2 text-[#d5e5f3]">
                {facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
            ) : null}
          </div>

          {media ? <div className="min-w-0">{media}</div> : null}
        </div>
      </Container>
    </section>
  );
}
