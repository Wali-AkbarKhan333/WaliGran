"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import type { SearchResultType } from "@/types/search";

export interface SearchFormTranslations {
  searchLabel: string;
  searchPlaceholder: string;
  searchAction: string;

  typeLabel: string;
  allTypes: string;

  types: Record<SearchResultType, string>;
}

interface SearchFormProps {
  locale: "en" | "ar";
  initialQuery?: string;
  initialType?: SearchResultType | "all";
  translations: SearchFormTranslations;
}

export function SearchForm({
  locale,
  initialQuery = "",
  initialType = "all",
  translations,
}: Readonly<SearchFormProps>) {
  const router = useRouter();

  const [query, setQuery] =
    useState(initialQuery);

  const [type, setType] = useState<
    SearchResultType | "all"
  >(initialType);

  function submitSearch(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const normalizedQuery = query.trim();

    const searchParams =
      new URLSearchParams();

    if (normalizedQuery) {
      searchParams.set(
        "q",
        normalizedQuery
      );
    }

    if (type !== "all") {
      searchParams.set("type", type);
    }

    const queryString =
      searchParams.toString();

    router.push(
      `/${locale}/search${
        queryString
          ? `?${queryString}`
          : ""
      }`
    );
  }

  return (
    <form
      role="search"
      onSubmit={submitSearch}
      className="rounded-[var(--radius-xl)] border border-[var(--border-color)] bg-[var(--background-card)] p-5 shadow-[var(--shadow-md)] sm:p-6"
    >
      <div className="grid gap-5 lg:grid-cols-[1fr_260px_auto] lg:items-end">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-[var(--text-primary)]">
            {translations.searchLabel}
          </span>

          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute start-3 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--text-muted)]"
            />

            <input
              type="search"
              value={query}
              onChange={(event) =>
                setQuery(
                  event.target.value
                )
              }
              placeholder={
                translations.searchPlaceholder
              }
              className={`${inputClassName} ps-11`}
            />
          </div>
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-[var(--text-primary)]">
            {translations.typeLabel}
          </span>

          <select
            value={type}
            onChange={(event) =>
              setType(
                event.target.value as
                  | SearchResultType
                  | "all"
              )
            }
            className={inputClassName}
          >
            <option value="all">
              {translations.allTypes}
            </option>

            {searchTypes.map(
              (searchType) => (
                <option
                  key={searchType}
                  value={searchType}
                >
                  {
                    translations.types[
                      searchType
                    ]
                  }
                </option>
              )
            )}
          </select>
        </label>

        <button
          type="submit"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-primary)] px-6 font-semibold text-white transition-colors hover:bg-[var(--color-primary-dark)]"
        >
          <Search className="h-4 w-4" />

          <span>
            {translations.searchAction}
          </span>
        </button>
      </div>
    </form>
  );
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

const inputClassName = [
  "min-h-11 w-full",
  "rounded-[var(--radius-md)]",
  "border border-[var(--border-color)]",
  "bg-white px-3 py-2",
  "text-[var(--text-primary)]",
  "placeholder:text-[var(--text-muted)]",
  "focus:border-[var(--color-primary)]",
  "focus:outline-none",
  "focus:ring-2",
  "focus:ring-[var(--color-primary-light)]",
].join(" ");
