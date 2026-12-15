import { ArrowRight } from "lucide-react";

import { Link } from "@/i18n/navigation";

export interface LinkRow {
  href: string;
  title: string;
  description?: string;
  meta?: string;
}

/** Full-width rows for related or listed pages. Use instead of card grids. */
export function LinkRows({ items }: Readonly<{ items: readonly LinkRow[] }>) {
  return (
    <ul className="border-t border-[var(--border-color)]">
      {items.map((item) => (
        <li key={item.href} className="border-b border-[var(--border-color)]">
          <Link
            href={item.href}
            className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 rounded-[var(--radius-xs)] py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] lg:grid-cols-[0.9fr_1.3fr_auto]"
          >
            <span className="text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--color-primary)]">
              {item.title}
              {item.meta ? (
                <span className="mt-1 block text-base font-normal text-[var(--text-secondary)]">
                  {item.meta}
                </span>
              ) : null}
            </span>

            {item.description ? (
              <span className="col-start-1 row-start-2 leading-7 text-[var(--text-secondary)] lg:col-start-2 lg:row-start-1">
                {item.description}
              </span>
            ) : null}

            <ArrowRight
              aria-hidden="true"
              className="col-start-2 row-start-1 h-6 w-6 text-[var(--color-primary)] transition-transform group-hover:translate-x-1 motion-reduce:transition-none lg:col-start-3 rtl:rotate-180 rtl:group-hover:-translate-x-1"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
