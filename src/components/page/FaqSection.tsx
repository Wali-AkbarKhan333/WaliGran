import { SectionHeading } from "@/components/page/SectionHeading";
import { Section } from "@/components/layout/Section";
import type { FaqItem, Locale } from "@/types/common";

interface FaqSectionProps {
  locale: Locale;
  items: readonly FaqItem[];
  title?: string;
}

/** Questions as native disclosure elements, so answers are always in the HTML. */
export function FaqSection({
  locale,
  items,
  title = locale === "ar" ? "أسئلة شائعة" : "Common questions",
}: Readonly<FaqSectionProps>) {
  if (items.length === 0) {
    return null;
  }

  return (
    <Section
      aria-labelledby="faq-title"
      className="bg-[var(--background-sand)]"
      containerClassName="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16"
    >
      <SectionHeading id="faq-title" title={title} />

      <div className="border-t border-[#1b1304]/15">
        {items.map((item) => (
          <details
            key={item.question.en}
            className="group border-b border-[#1b1304]/15"
          >
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 rounded-[var(--radius-xs)] py-4 text-lg font-semibold text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] [&::-webkit-details-marker]:hidden">
              {item.question[locale]}
              <span
                aria-hidden="true"
                className="shrink-0 text-2xl leading-none text-[var(--color-primary)] transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
              >
                +
              </span>
            </summary>
            <p className="max-w-[65ch] pb-6 text-lg leading-8 text-[var(--gray-700)]">
              {item.answer[locale]}
            </p>
          </details>
        ))}
      </div>
    </Section>
  );
}
