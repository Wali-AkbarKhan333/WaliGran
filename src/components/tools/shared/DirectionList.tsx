import type { ToolSharedCopy } from "@/components/tools/shared/copy";
import { Link } from "@/i18n/navigation";

interface Direction {
  id: string;
  title: string;
  description: string;
  percentage: number;
  relatedPathSlug?: string;
}

interface DirectionListProps {
  copy: ToolSharedCopy["directions"];
  directions: readonly Direction[];
  /** The visitor's own answers that fed each direction. */
  reasons: Readonly<Record<string, readonly string[]>>;
}

/** Two directions this close are a tie, not a ranking. */
const closeGap = 10;

/** Ranked directions. The bar compares them with the first, not with 100%. */
export function DirectionList({
  copy,
  directions,
  reasons,
}: Readonly<DirectionListProps>) {
  const isClose =
    directions.length > 1 &&
    directions[0].percentage - directions[1].percentage <= closeGap;

  return (
    <div>
      <ol className="divide-y divide-[#1b1304]/20 border-y border-[#1b1304]/20">
        {directions.map((direction, index) => (
          <li
            key={direction.id}
            className="grid gap-x-10 gap-y-4 py-7 lg:grid-cols-[0.9fr_1.1fr]"
          >
            <div>
              <h3 className="text-2xl font-bold leading-snug text-[var(--text-primary)]">
                {index + 1}. {direction.title}
              </h3>
              <p className="mt-2 max-w-[48ch] leading-7 text-[var(--gray-700)]">
                {direction.description}
              </p>
              {direction.relatedPathSlug ? (
                <Link
                  href={`/career-paths/${direction.relatedPathSlug}`}
                  className="mt-2 inline-flex min-h-11 items-center rounded-[var(--radius-xs)] font-semibold text-[var(--color-primary)] underline decoration-current/30 underline-offset-[6px] hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                >
                  {copy.readPath}
                </Link>
              ) : null}
            </div>

            <div>
              <p className="text-[var(--text-primary)]">
                {index === 0
                  ? copy.strongest
                  : copy.relative.replace(
                      "{percent}",
                      String(direction.percentage)
                    )}
              </p>
              <span
                aria-hidden="true"
                className="mt-2 block h-3 overflow-hidden rounded-full bg-[#1b1304]/15"
              >
                <span
                  className="block h-full bg-[var(--color-primary)]"
                  style={{ width: `${direction.percentage}%` }}
                />
              </span>
              {reasons[direction.id]?.length ? (
                <>
                  <p className="mt-4 font-semibold text-[var(--text-primary)]">
                    {copy.because}
                  </p>
                  <ul className="mt-1 list-disc space-y-1 ps-5 leading-7 text-[var(--gray-700)]">
                    {reasons[direction.id].map((reason) => (
                      <li key={reason}>{reason}</li>
                    ))}
                  </ul>
                </>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
      {isClose ? (
        <p className="mt-5 max-w-[68ch] text-lg leading-8 text-[var(--text-primary)]">
          {copy.close}
        </p>
      ) : null}
    </div>
  );
}
