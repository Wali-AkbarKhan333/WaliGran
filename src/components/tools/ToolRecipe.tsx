import { cn } from "@/lib/utils";

/**
 * How each tool reaches its answer, drawn from the numbers in its scoring
 * code. Shown next to the form so the method is never hidden.
 */
export type RecipeShape =
  | { kind: "weights"; values: readonly number[] }
  | { kind: "points"; values: readonly number[] }
  | { kind: "ladder" }
  | { kind: "letter" };

export interface RecipeCopy {
  title: string;
  labels: readonly string[];
  note: string;
}

interface ToolRecipeProps {
  shape: RecipeShape;
  copy: RecipeCopy;
}

const colors = [
  "bg-[#f59e0b]",
  "bg-[#ffdc94]",
  "bg-[#cfe5f6]",
  "bg-[#c5e8d5]",
  "bg-[#8fbce0]",
  "bg-white",
] as const;

export function ToolRecipe({ shape, copy }: Readonly<ToolRecipeProps>) {
  return (
    <div className="hidden w-full max-w-xl border-t border-white/25 pt-6 lg:block">
      <p className="text-lg font-semibold">{copy.title}</p>
      <div className="mt-4">
        <Drawing shape={shape} labels={copy.labels} />
      </div>
      <p className="mt-4 text-[#a9c6e0]">{copy.note}</p>
    </div>
  );
}

function Drawing({
  shape,
  labels,
}: Readonly<{ shape: RecipeShape; labels: readonly string[] }>) {
  switch (shape.kind) {
    case "weights":
      return (
        <>
          <div
            aria-hidden="true"
            className="flex h-14 gap-1 overflow-hidden rounded-[var(--radius-lg)]"
          >
            {shape.values.map((value, index) => (
              <span
                key={labels[index]}
                style={{ flexGrow: value, flexBasis: 0 }}
                className={cn(
                  "flex items-center justify-center text-lg font-bold text-[#1b1304]",
                  colors[index]
                )}
              >
                {value}
              </span>
            ))}
          </div>
          <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-1.5">
            {labels.map((label, index) => (
              <li key={label} className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className={cn("h-3.5 w-3.5 shrink-0 rounded-sm", colors[index])}
                />
                <span>
                  {label}
                  <span className="sr-only">: {shape.values[index]}</span>
                </span>
              </li>
            ))}
          </ul>
        </>
      );

    case "points":
      return (
        <ul className="space-y-2.5">
          {labels.map((label, index) => (
            <li
              key={label}
              className="grid grid-cols-[1fr_11rem_1.25rem] items-center gap-4"
            >
              <span>{label}</span>
              <span aria-hidden="true" className="flex gap-1.5">
                {Array.from({ length: shape.values[index] }, (_, dot) => (
                  <span
                    key={dot}
                    className={cn("h-6 w-7 rounded-md", colors[index])}
                  />
                ))}
              </span>
              <span className="text-end font-bold tabular-nums">
                {shape.values[index]}
              </span>
            </li>
          ))}
        </ul>
      );

    case "ladder":
      return (
        <ol className="grid grid-cols-5 items-end gap-2">
          {labels.map((label, index) => (
            <li key={label} className="flex h-44 flex-col justify-end">
              <span className="mb-2 text-sm leading-snug">{label}</span>
              <span
                aria-hidden="true"
                style={{ height: `${8 + index * 22}px` }}
                className={cn(
                  "flex items-end justify-center rounded-t-md pb-1 font-bold text-[#1b1304]",
                  index === 0 ? "bg-white/40" : "bg-[#f59e0b]"
                )}
              >
                {index > 0 ? index : null}
              </span>
            </li>
          ))}
        </ol>
      );

    case "letter":
      /* Odd entries are the visitor's words, even ones are fixed wording. */
      return (
        <p className="rounded-[var(--radius-lg)] bg-white p-6 leading-9 text-[var(--gray-700)]">
          {labels.map((label, index) =>
            index % 2 === 1 ? (
              <mark
                key={label}
                className="rounded-sm bg-[#ffdc94] px-1.5 py-0.5 font-semibold text-[#1b1304]"
              >
                {label}
              </mark>
            ) : (
              <span key={label}>{label}</span>
            )
          )}
        </p>
      );
  }
}
