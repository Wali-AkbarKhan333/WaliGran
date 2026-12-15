import type { ContentSection, Locale } from "@/types/common";

interface TableOfContentsProps {
  locale: Locale;
  sections: readonly Pick<ContentSection, "id" | "heading">[];
}

/** Anchor links to the guide sections. Put it in a sticky column on desktop. */
export function TableOfContents({
  locale,
  sections,
}: Readonly<TableOfContentsProps>) {
  const label = locale === "ar" ? "في هذه الصفحة" : "On this page";

  return (
    <nav aria-label={label}>
      <p className="font-bold text-[var(--text-primary)]">{label}</p>
      <ol className="mt-3 border-s-2 border-[var(--border-color)]">
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              className="-ms-0.5 flex min-h-11 items-center border-s-2 border-transparent py-1.5 ps-4 leading-6 text-[var(--text-secondary)] hover:border-[var(--color-accent)] hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
            >
              {section.heading[locale]}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
