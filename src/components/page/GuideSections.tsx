import { Link } from "@/i18n/navigation";
import type {
  ContentBlock,
  ContentSection,
  Locale,
} from "@/types/common";

interface GuideSectionsProps {
  locale: Locale;
  sections: readonly ContentSection[];
}

/** Long-form reading content: prose, lists, steps, tables and comparisons. */
export function GuideSections({
  locale,
  sections,
}: Readonly<GuideSectionsProps>) {
  return (
    <div className="space-y-14">
      {sections.map((section) => (
        <section key={section.id} aria-labelledby={section.id}>
          <h2
            id={section.id}
            className="max-w-[28ch] scroll-mt-28 text-balance text-[clamp(1.5rem,2.4vw,2rem)] font-bold leading-[1.2] tracking-[-0.015em] text-[var(--text-primary)]"
          >
            {section.heading[locale]}
          </h2>

          <div className="mt-5 space-y-5 text-lg leading-8 text-[var(--gray-700)]">
            {section.blocks.map((block, index) => (
              <Block key={index} block={block} locale={locale} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function Block({
  block,
  locale,
}: Readonly<{ block: ContentBlock; locale: Locale }>) {
  switch (block.type) {
    case "paragraph":
      return <p className="max-w-[68ch] text-pretty">{block.text[locale]}</p>;

    case "list":
      return (
        <ul className="max-w-[68ch] list-disc space-y-2 ps-6 marker:text-[var(--color-accent)]">
          {block.items[locale].map((item) => (
            <li key={item} className="ps-1">
              {item}
            </li>
          ))}
        </ul>
      );

    case "steps":
      return (
        <ol className="max-w-[68ch] list-decimal space-y-3 ps-6 marker:font-bold marker:text-[var(--color-primary)]">
          {block.items[locale].map((item) => (
            <li key={item} className="ps-2">
              {item}
            </li>
          ))}
        </ol>
      );

    case "table":
      return (
        <div>
          <p className="mb-2 text-base text-[var(--text-secondary)] sm:hidden">
            {locale === "ar" ? "اسحب الجدول جانباً لرؤية بقيته" : "Swipe the table to see the rest"}
          </p>
        <div
          role="region"
          aria-label={block.caption[locale]}
          tabIndex={0}
          className="overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--border-color)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
        >
          <table className="w-full min-w-[34rem] border-collapse text-start text-base leading-7">
            <caption className="sr-only">{block.caption[locale]}</caption>
            <thead className="bg-[var(--color-primary-light)] text-[var(--color-primary-deep)]">
              <tr>
                {block.head[locale].map((cell) => (
                  <th
                    key={cell}
                    scope="col"
                    className="px-4 py-3 text-start font-semibold"
                  >
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  className="border-t border-[var(--border-color)] align-top"
                >
                  {row[locale].map((cell, cellIndex) =>
                    cellIndex === 0 ? (
                      <th
                        key={cellIndex}
                        scope="row"
                        className="px-4 py-3 text-start font-semibold text-[var(--text-primary)]"
                      >
                        {cell}
                      </th>
                    ) : (
                      <td key={cellIndex} className="px-4 py-3">
                        {cell}
                      </td>
                    )
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </div>
      );

    case "compare":
      return (
        <dl className="grid overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-color)] sm:grid-cols-2">
          <div className="bg-[var(--gray-100)] p-5">
            <dt className="text-base font-semibold text-[var(--text-secondary)]">
              {locale === "ar" ? "قبل" : "Before"}
            </dt>
            <dd className="mt-2">{block.before[locale]}</dd>
          </div>
          <div className="bg-[#c5e8d5] p-5 text-[#0c2b1d]">
            <dt className="text-base font-semibold">
              {locale === "ar" ? "بعد" : "After"}
            </dt>
            <dd className="mt-2">{block.after[locale]}</dd>
          </div>
        </dl>
      );

    case "note":
      return (
        <p className="max-w-[68ch] rounded-[var(--radius-lg)] bg-[#ffdc94] p-5 text-[#1b1304]">
          {block.text[locale]}
        </p>
      );

    case "links":
      return (
        <ul className="flex flex-wrap gap-x-7 gap-y-1">
          {block.items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="inline-flex min-h-11 items-center rounded-[var(--radius-xs)] font-semibold text-[var(--color-primary)] underline decoration-current/30 underline-offset-[6px] hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
              >
                {item.label[locale]}
              </Link>
            </li>
          ))}
        </ul>
      );
  }
}
