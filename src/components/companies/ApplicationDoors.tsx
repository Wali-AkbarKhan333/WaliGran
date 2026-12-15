import { ArrowUpRight } from "lucide-react";

import type { CompanyRoute } from "@/content/companies/company-route";
import type { Locale } from "@/types/common";

interface ApplicationDoorsProps {
  locale: Locale;
  route: CompanyRoute;
  portalLabel: string;
}

/**
 * Every way in, joined into the single line that ends at the employer's own
 * site. Logical sides only, so the drawing mirrors itself in Arabic.
 */
export function ApplicationDoors({
  locale,
  route,
  portalLabel,
}: Readonly<ApplicationDoorsProps>) {
  return (
    <div className="rounded-[2rem] bg-[#cfe5f6] p-5 text-[#0b2740] sm:p-8">
      <h2 className="text-2xl font-bold">{route.doorsTitle[locale]}</h2>

      <ul className="mt-4 pe-10">
        {route.doors.map((door) => (
          <li
            key={door.who.en}
            className="relative py-1.5 before:absolute before:-end-7 before:inset-y-0 before:w-1.5 before:bg-[var(--color-primary)] after:absolute after:-end-7 after:top-1/2 after:h-1.5 after:w-7 after:-translate-y-1/2 after:bg-[var(--color-primary)] first:before:top-1/2"
          >
            <div className="rounded-[var(--radius-lg)] bg-white px-4 py-3">
              <p className="text-lg font-bold leading-7">{door.who[locale]}</p>
              <p className="leading-6">{door.route[locale]}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="relative pt-5 before:absolute before:end-3 before:top-0 before:h-5 before:w-1.5 before:bg-[var(--color-primary)]">
        <a
          href={route.portal.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-h-16 items-center justify-between gap-4 rounded-[var(--radius-lg)] bg-[var(--color-primary)] px-4 py-3 text-white hover:bg-[var(--color-primary-dark)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-deep)] focus-visible:ring-offset-2"
        >
          <span>
            <span className="block">{portalLabel}</span>
            <span dir="ltr" className="block text-xl rtl:text-right font-bold">
              {route.portal.display}
            </span>
          </span>
          <ArrowUpRight
            aria-hidden="true"
            className="h-6 w-6 shrink-0 rtl:-scale-x-100"
          />
        </a>
      </div>
    </div>
  );
}
