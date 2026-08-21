import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  GraduationCap,
  LibraryBig,
  Lightbulb,
  MapPin,
  Settings2,
  Wrench,
} from "lucide-react";
import Link from "next/link";

import type {
  GlobalSearchResult,
  SearchResultType,
} from "@/types/search";

interface SearchResultsProps {
  results: readonly GlobalSearchResult[];

  translations: {
    resultCount: string;
    viewResult: string;

    types: Record<
      SearchResultType,
      string
    >;
  };
}

export function SearchResults({
  results,
  translations,
}: Readonly<SearchResultsProps>) {
  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-2xl font-bold text-[var(--text-primary)]">
          {translations.resultCount.replace(
            "{count}",
            String(results.length)
          )}
        </h2>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        {results.map((result) => {
          const Icon = getResultIcon(
            result.type
          );

          return (
            <article
              key={`${result.type}-${result.id}`}
              className="rounded-[var(--radius-xl)] border border-[var(--border-color)] bg-[var(--background-card)] p-5 shadow-[var(--shadow-sm)] transition-shadow hover:shadow-[var(--shadow-md)]"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-primary-light)] text-[var(--color-primary)]">
                  <Icon
                    aria-hidden="true"
                    className="h-5 w-5"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[var(--background-section)] px-3 py-1 text-xs font-semibold text-[var(--text-secondary)]">
                      {
                        translations.types[
                          result.type
                        ]
                      }
                    </span>

                    {result.category ? (
                      <span className="text-xs text-[var(--text-muted)]">
                        {result.category}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-3 text-xl font-bold text-[var(--text-primary)]">
                    {result.title}
                  </h3>

                  <p className="mt-3 line-clamp-3 leading-7 text-[var(--text-secondary)]">
                    {result.description}
                  </p>

                  <Link
                    href={result.href}
                    className="mt-5 inline-flex items-center gap-2 font-semibold text-[var(--color-primary)] hover:text-[var(--color-primary-dark)]"
                  >
                    <span>
                      {translations.viewResult}
                    </span>

                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function getResultIcon(
  type: SearchResultType
) {
  switch (type) {
    case "career-path":
      return BriefcaseBusiness;

    case "career-tool":
      return Wrench;

    case "solution":
      return Lightbulb;

    case "resource":
      return LibraryBig;

    case "industry":
      return Settings2;

    case "city":
      return MapPin;

    case "company":
      return Building2;

    case "university":
      return GraduationCap;
  }
}
