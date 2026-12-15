import type { ToolSharedCopy } from "@/components/tools/shared/copy";

export interface ScorePart {
  id: string;
  label: string;
  points: number;
  weight: number;
  note?: string;
}

interface ScoreBreakdownProps {
  copy: ToolSharedCopy["score"];
  total: number;
  parts: readonly ScorePart[];
}

/**
 * Where the points came from. Bar length follows how much each part is worth,
 * so a short bar is a small part and the empty end is what was lost.
 */
export function ScoreBreakdown({
  copy,
  total,
  parts,
}: Readonly<ScoreBreakdownProps>) {
  const heaviest = Math.max(...parts.map((part) => part.weight));

  return (
    <div className="grid gap-8 lg:grid-cols-[auto_1fr] lg:gap-16">
      <p className="text-[var(--text-primary)]">
        <span className="block text-7xl font-bold leading-none tracking-[-0.03em] text-[var(--color-primary)]">
          {total}
        </span>
        <span className="mt-2 block text-lg">{copy.outOf}</span>
      </p>

      <ul className="space-y-5">
        {parts.map((part) => (
          <li key={part.id}>
            <p className="flex items-baseline justify-between gap-4 text-[var(--text-primary)]">
              <span className="font-semibold">{part.label}</span>
              <span className="shrink-0 tabular-nums">
                <strong>{part.points}</strong> {copy.of} {part.weight}
              </span>
            </p>
            <span
              aria-hidden="true"
              className="mt-1.5 block h-3 overflow-hidden rounded-full bg-[#1b1304]/15"
              style={{ width: `${(part.weight / heaviest) * 100}%` }}
            >
              <span
                className="block h-full bg-[var(--color-primary)]"
                style={{ width: `${(part.points / part.weight) * 100}%` }}
              />
            </span>
            {part.note ? (
              <p className="mt-1.5 max-w-[68ch] leading-7 text-[var(--gray-700)]">
                {part.note}
              </p>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Words found or missing, as plain text the visitor can scan. */
export function WordList({
  title,
  description,
  words,
  empty,
  marked = false,
}: Readonly<{
  title: string;
  description?: string;
  words: readonly string[];
  empty: string;
  marked?: boolean;
}>) {
  return (
    <div>
      <h3 className="text-2xl font-bold leading-snug text-[var(--text-primary)]">
        {title}
      </h3>
      {description ? (
        <p className="mt-2 max-w-[62ch] leading-7 text-[var(--gray-700)]">
          {description}
        </p>
      ) : null}
      {words.length > 0 ? (
        <ul className="mt-4 flex flex-wrap gap-2">
          {words.map((word) => (
            <li
              key={word}
              dir="auto"
              className={
                marked
                  ? "rounded-[var(--radius-sm)] bg-white px-3 py-1.5 font-semibold text-[#1b1304] ring-1 ring-[#1b1304]/25"
                  : "rounded-[var(--radius-sm)] bg-[#c5e8d5] px-3 py-1.5 text-[#0c2b1d]"
              }
            >
              {word}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-[var(--gray-700)]">{empty}</p>
      )}
    </div>
  );
}
