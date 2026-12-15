import type { ReactNode } from "react";

import type { ArticleExtras } from "@/content/resources/article-extras";
import type { Locale } from "@/types/common";

/** A sheet of paper on the dark hero. Every guide page opens with one. */
export function PaperSheet({
  title,
  children,
}: Readonly<{ title: string; children: ReactNode }>) {
  return (
    <div className="relative mx-auto max-w-lg pb-3 lg:me-2">
      <div
        aria-hidden="true"
        className="absolute inset-x-4 inset-y-2 rotate-3 rounded-[1.25rem] bg-[#8db5d3] rtl:-rotate-3"
      />
      <div className="relative rounded-[1.25rem] bg-white p-6 text-[var(--text-primary)] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)] sm:p-8">
        <p className="border-b-2 border-[var(--color-primary-deep)] pb-3 text-base font-bold text-[var(--color-primary-deep)]">
          {title}
        </p>
        {children}
      </div>
    </div>
  );
}

const highlightCss = `
.sheet-highlight {
  background-image: linear-gradient(#ffdc94, #ffdc94);
  background-repeat: no-repeat;
  background-size: 100% 100%;
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
}
[dir="rtl"] .sheet-highlight { background-position: right; }
@media (prefers-reduced-motion: no-preference) {
  .sheet-highlight { animation: sheet-highlight 900ms 350ms ease-out backwards; }
}
@keyframes sheet-highlight { from { background-size: 0 100%; } }
`;

/** One edit from the guide: the weak line struck out, the better one marked. */
export function MarkedSheet({
  locale,
  sheet,
}: Readonly<{ locale: Locale; sheet: ArticleExtras["sheet"] }>) {
  return (
    <figure>
      <style>{highlightCss}</style>
      <PaperSheet title={sheet.document[locale]}>
        <p className="mt-6 text-lg leading-8 text-[#5b6b7a]">
          <del className="decoration-[#c2410c] decoration-2">
            {sheet.before[locale]}
          </del>
        </p>

        <p className="mt-5 text-[clamp(1.375rem,2.2vw,1.75rem)] font-bold leading-[1.6] text-[#1b1304]">
          <ins className="sheet-highlight rounded-[0.2em] px-1.5 py-0.5 no-underline">
            {sheet.after[locale]}
          </ins>
        </p>

        <figcaption className="mt-7 flex items-start gap-3 font-semibold text-[var(--color-primary)]">
          <svg
            aria-hidden="true"
            viewBox="0 0 44 40"
            fill="none"
            className="h-9 w-10 shrink-0 rtl:-scale-x-100"
          >
            <path
              d="M40 33 C 22 35 10 26 10 7 M3 14 L 10 5 L 18 13"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="pt-3 leading-6">{sheet.note[locale]}</span>
        </figcaption>
      </PaperSheet>
    </figure>
  );
}
