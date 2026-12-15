import type { Locale, SourceLink } from "@/types/common";

interface SourceListProps {
  locale: Locale;
  sources: readonly SourceLink[];
}

/** Links to the official pages that the facts on a page came from. */
export function SourceList({ locale, sources }: Readonly<SourceListProps>) {
  if (sources.length === 0) {
    return null;
  }

  return (
    <div>
      <p className="font-bold text-[var(--text-primary)]">
        {locale === "ar" ? "المصادر" : "Sources"}
      </p>
      <ul className="mt-2">
        {sources.map((source) => (
          <li key={source.url}>
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-[var(--color-primary)] underline decoration-current/30 underline-offset-4 hover:decoration-current"
            >
              {source.label[locale]}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
