import {
  SearchForm,
  type SearchFormTranslations,
} from "@/components/forms/search-form";
import { SearchEmptyState } from "@/components/search/search-empty-state";
import { SearchFilters } from "@/components/search/search-filters";
import { SearchResults } from "@/components/search/search-results";
import type {
  GlobalSearchResult,
  SearchResultType,
} from "@/types/search";

interface GlobalSearchTranslations {
  form: SearchFormTranslations;

  filters: {
    all: string;
    types: Record<
      SearchResultType,
      string
    >;
  };

  results: {
    resultCount: string;
    viewResult: string;

    types: Record<
      SearchResultType,
      string
    >;
  };

  empty: {
    initialTitle: string;
    initialDescription: string;

    noResultsTitle: string;
    noResultsDescription: string;
  };
}

interface GlobalSearchProps {
  locale: "en" | "ar";
  query: string;
  selectedType:
    | SearchResultType
    | "all";
  results: readonly GlobalSearchResult[];
  translations:
    GlobalSearchTranslations;
}

export function GlobalSearch({
  locale,
  query,
  selectedType,
  results,
  translations,
}: Readonly<GlobalSearchProps>) {
  const hasQuery =
    query.trim().length >= 2;

  return (
    <div>
      <SearchForm
        locale={locale}
        initialQuery={query}
        initialType={selectedType}
        translations={translations.form}
      />

      {hasQuery ? (
        <div className="mt-8">
          <SearchFilters
            locale={locale}
            query={query}
            selectedType={selectedType}
            labels={translations.filters}
          />
        </div>
      ) : null}

      <div className="mt-10">
        {hasQuery &&
        results.length > 0 ? (
          <SearchResults
            results={results}
            translations={
              translations.results
            }
          />
        ) : (
          <SearchEmptyState
            hasQuery={hasQuery}
            translations={
              translations.empty
            }
          />
        )}
      </div>
    </div>
  );
}
