import type { Metadata } from "next";
import {
  getTranslations,
  setRequestLocale,
} from "next-intl/server";

import { GlobalSearch } from "@/components/search/global-search";
import { searchGlobalContent } from "@/lib/global-search";
import type {
  SearchResultType,
} from "@/types/search";

interface SearchPageProps {
  params: Promise<{
    locale: string;
  }>;

  searchParams: Promise<{
    q?: string | string[];
    type?: string | string[];
  }>;
}

export async function generateMetadata({
  params,
}: SearchPageProps): Promise<Metadata> {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: "SearchPage.metadata",
  });

  return {
    title: t("title"),
    description: t("description"),

    robots: {
      index: false,
      follow: true,
    },
  };
}

export default async function SearchPage({
  params,
  searchParams,
}: Readonly<SearchPageProps>) {
  const { locale } = await params;
  const resolvedSearchParams =
    await searchParams;

  setRequestLocale(locale);

  const safeLocale: "en" | "ar" =
    locale === "ar" ? "ar" : "en";

  const query = getSingleValue(
    resolvedSearchParams.q
  ).trim();

  const selectedType = parseSearchType(
    getSingleValue(
      resolvedSearchParams.type
    )
  );

  const results =
    query.length >= 2
      ? await searchGlobalContent({
          query,
          locale: safeLocale,
          type: selectedType,
          limit: 40,
        })
      : [];

  const pageT = await getTranslations({
    locale: safeLocale,
    namespace: "SearchPage",
  });

  const formT = await getTranslations({
    locale: safeLocale,
    namespace: "SearchForm",
  });

  const resultsT = await getTranslations({
    locale: safeLocale,
    namespace: "SearchResults",
  });

  const types = {
    "career-path": formT(
      "types.career-path"
    ),
    "career-tool": formT(
      "types.career-tool"
    ),
    solution: formT("types.solution"),
    resource: formT("types.resource"),
    industry: formT("types.industry"),
    city: formT("types.city"),
    company: formT("types.company"),
    university: formT(
      "types.university"
    ),
  };

  const resultTypes = {
    "career-path": resultsT(
      "types.career-path"
    ),
    "career-tool": resultsT(
      "types.career-tool"
    ),
    solution: resultsT(
      "types.solution"
    ),
    resource: resultsT(
      "types.resource"
    ),
    industry: resultsT(
      "types.industry"
    ),
    city: resultsT("types.city"),
    company: resultsT(
      "types.company"
    ),
    university: resultsT(
      "types.university"
    ),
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

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <GlobalSearch
          locale={safeLocale}
          query={query}
          selectedType={selectedType}
          results={results}
          translations={{
            form: {
              searchLabel:
                formT("searchLabel"),
              searchPlaceholder:
                formT(
                  "searchPlaceholder"
                ),
              searchAction:
                formT("searchAction"),
              typeLabel:
                formT("typeLabel"),
              allTypes:
                formT("allTypes"),
              types,
            },

            filters: {
              all: resultsT(
                "filters.all"
              ),
              types,
            },

            results: {
              resultCount:
                resultsT(
                  "results.resultCount"
                ),
              viewResult:
                resultsT(
                  "results.viewResult"
                ),
              types: resultTypes,
            },

            empty: {
              initialTitle:
                resultsT(
                  "empty.initialTitle"
                ),
              initialDescription:
                resultsT(
                  "empty.initialDescription"
                ),
              noResultsTitle:
                resultsT(
                  "empty.noResultsTitle"
                ),
              noResultsDescription:
                resultsT(
                  "empty.noResultsDescription"
                ),
            },
          }}
        />
      </section>
    </main>
  );
}

function getSingleValue(
  value: string | string[] | undefined
): string {
  if (Array.isArray(value)) {
    return value[0] ?? "";
  }

  return value ?? "";
}

function parseSearchType(
  value: string
): SearchResultType | "all" {
  if (
    searchTypes.includes(
      value as SearchResultType
    )
  ) {
    return value as SearchResultType;
  }

  return "all";
}

const searchTypes:
  readonly SearchResultType[] = [
    "career-path",
    "career-tool",
    "solution",
    "resource",
    "industry",
    "city",
    "company",
    "university",
  ];
