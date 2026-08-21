import {
  Search,
  SearchX,
} from "lucide-react";

interface SearchEmptyStateProps {
  hasQuery: boolean;

  translations: {
    initialTitle: string;
    initialDescription: string;
    noResultsTitle: string;
    noResultsDescription: string;
  };
}

export function SearchEmptyState({
  hasQuery,
  translations,
}: Readonly<SearchEmptyStateProps>) {
  const Icon = hasQuery
    ? SearchX
    : Search;

  return (
    <div className="rounded-[var(--radius-xl)] border border-dashed border-[var(--border-color)] bg-[var(--background-section)] px-6 py-14 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-primary-light)] text-[var(--color-primary)]">
        <Icon
          aria-hidden="true"
          className="h-7 w-7"
        />
      </div>

      <h2 className="mt-5 text-2xl font-bold text-[var(--text-primary)]">
        {hasQuery
          ? translations.noResultsTitle
          : translations.initialTitle}
      </h2>

      <p className="mx-auto mt-3 max-w-2xl leading-7 text-[var(--text-secondary)]">
        {hasQuery
          ? translations.noResultsDescription
          : translations.initialDescription}
      </p>
    </div>
  );
}
