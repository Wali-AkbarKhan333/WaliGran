import type { MappedProgramArea } from "@/content/universities/shared";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/common";

interface ProgrammeMapProps {
  locale: Locale;
  areas: readonly MappedProgramArea[];
  roles: readonly string[];
  labels: {
    areas: string;
    roles: string;
    leadsTo: string;
    note: string;
  };
}

const areaStyles = [
  { panel: "bg-[#ffdc94] text-[#1b1304]", line: "#f7b733" },
  { panel: "bg-[#cfe5f6] text-[#0b2740]", line: "#8cc3ec" },
  { panel: "bg-[#c5e8d5] text-[#0c2b1d]", line: "#86d0a8" },
  { panel: "bg-white text-[var(--color-primary-deep)]", line: "#ffffff" },
] as const;

const columns =
  "grid grid-cols-[minmax(0,1fr)_minmax(2.25rem,0.45fr)_minmax(0,1.15fr)]";

/** Middle of row `index` out of `total`, on a 0 to 100 scale. */
const rowCentre = (index: number, total: number) =>
  ((index + 0.5) / total) * 100;

const equalRows = (count: number) => ({
  gridTemplateRows: `repeat(${count}, minmax(0, 1fr))`,
});

/** Links each degree area to the first jobs it commonly feeds. */
export function ProgrammeMap({
  locale,
  areas,
  roles,
  labels,
}: Readonly<ProgrammeMapProps>) {
  return (
    <figure>
      <style>{`
        @keyframes programme-lines {
          from { clip-path: inset(0 100% 0 0); }
          to { clip-path: inset(0); }
        }
        @media (prefers-reduced-motion: no-preference) {
          .programme-lines { animation: programme-lines 1.1s ease-out both; }
        }
      `}</style>

      <div
        aria-hidden="true"
        className={cn(columns, "items-end font-semibold text-[#a9c6e0]")}
      >
        <span>{labels.areas}</span>
        <span />
        <span>{labels.roles}</span>
      </div>

      <div className={cn(columns, "mt-3 h-[27rem]")}>
        <ul
          aria-label={labels.areas}
          className="grid gap-3"
          style={equalRows(areas.length)}
        >
          {areas.map((area, index) => (
            <li
              key={area.id}
              className={cn(
                "flex items-center rounded-[var(--radius-xl)] p-3 text-base font-bold leading-6 sm:px-4 sm:text-lg",
                areaStyles[index % areaStyles.length].panel
              )}
            >
              <span>
                {area.title[locale]}
                <span className="sr-only">
                  {` ${labels.leadsTo}: `}
                  {area.leadsTo
                    .map((role) => roles[role])
                    .join(locale === "ar" ? "، " : ", ")}
                </span>
              </span>
            </li>
          ))}
        </ul>

        <div aria-hidden="true" className="rtl:-scale-x-100">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            fill="none"
            className="programme-lines h-full w-full"
          >
            {areas.flatMap((area, areaIndex) =>
              area.leadsTo.map((role) => {
                const start = rowCentre(areaIndex, areas.length);
                const end = rowCentre(role, roles.length);

                return (
                  <path
                    key={`${area.id}-${role}`}
                    d={`M0 ${start} C50 ${start} 50 ${end} 100 ${end}`}
                    stroke={areaStyles[areaIndex % areaStyles.length].line}
                    strokeWidth="3"
                    vectorEffect="non-scaling-stroke"
                  />
                );
              })
            )}
          </svg>
        </div>

        <ul
          aria-label={labels.roles}
          className="grid"
          style={equalRows(roles.length)}
        >
          {roles.map((role) => (
            <li
              key={role}
              className="flex items-center gap-2.5 text-base leading-6"
            >
              <span
                aria-hidden="true"
                className="h-3 w-3 shrink-0 rounded-full border-[3px] border-white bg-[var(--color-primary-deep)]"
              />
              {role}
            </li>
          ))}
        </ul>
      </div>

      <figcaption className="mt-5 max-w-[58ch] leading-7 text-[#a9c6e0]">
        {labels.note}
      </figcaption>
    </figure>
  );
}
