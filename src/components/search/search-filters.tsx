import Link from "next/link";

import type { SearchResultType } from "@/types/search";

interface SearchFiltersProps {
  locale: "en" | "ar";
  query: string;
  selectedType:
    | SearchResultType
    | "all";

  labels: {
    all: string;
    types: Record<
      SearchResultType,
      string
    >;
  };
}

export function SearchFilters({
  locale,
  query,
  selectedType,
  labels,
}: Readonly<SearchFiltersProps>) {
  return (
    <nav
      aria-label="Search result filters"
      className="flex flex-wrap gap-2"
    >
      <FilterLink
        href={createSearchHref(
          locale,
          query,
          "all"
        )}
        active={selectedType === "all"}
      >
        {labels.all}
      </FilterLink>

      {searchTypes.map((type) => (
        <FilterLink
          key={type}
          href={createSearchHref(
            locale,
            query,
            type
          )}
          active={selectedType === type}
        >
          {labels.types[type]}
        </FilterLink>
      ))}
    </nav>
  );
}

function FilterLink({
  href,
  active,
  children,
}: Readonly<{
  href: string;
  active: boolean;
  children: React.ReactNode;
}>) {
  return (
    <Link
      href={href}
      aria-current={
        active ? "page" : undefined
      }
      className={[
        "inline-flex min-h-10 items-center justify-center rounded-full border px-4 text-sm font-semibold transition-colors",
        active
          ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
          : "border-[var(--border-color)] bg-white text-[var(--text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]",
      ].join(" ")}
    >
      {children}
    </Link>
  );
}

function createSearchHref(
  locale: "en" | "ar",
  query: string,
  type: SearchResultType | "all"
): string {
  const params = new URLSearchParams();

  if (query.trim()) {
    params.set("q", query.trim());
  }

  if (type !== "all") {
    params.set("type", type);
  }

  const queryString =
    params.toString();

  return `/${locale}/search${
    queryString
      ? `?${queryString}`
      : ""
  }`;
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
