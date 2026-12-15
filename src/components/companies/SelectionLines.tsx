import type { SelectionLine } from "@/content/companies/company-route";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/common";

const tones = [
  { panel: "bg-[#ffdc94] text-[#1b1304]", line: "bg-[#1b1304]" },
  { panel: "bg-[#c5e8d5] text-[#0c2b1d]", line: "bg-[#0c2b1d]" },
] as const;

interface SelectionLinesProps {
  locale: Locale;
  lines: readonly SelectionLine[];
}

/** Published selection steps drawn as stops on a line. */
export function SelectionLines({
  locale,
  lines,
}: Readonly<SelectionLinesProps>) {
  return (
    <div className="space-y-6">
      {lines.map((line, lineIndex) => {
        const tone = tones[lineIndex % tones.length];
        const stops = line.stops[locale];

        return (
          <div
            key={line.name.en}
            className={cn("rounded-[2rem] p-6 sm:p-8 lg:p-10", tone.panel)}
          >
            <h3 className="text-2xl font-bold">{line.name[locale]}</h3>

            <ol className="mt-6 grid lg:grid-cols-5">
              {stops.map((stop, index) => (
                <li
                  key={stop}
                  className="relative flex gap-4 pb-6 last:pb-0 lg:block lg:pb-0"
                >
                  {index < stops.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute bottom-0 start-[0.8125rem] top-2 w-1.5 lg:bottom-auto lg:end-0 lg:start-2 lg:top-[0.8125rem] lg:h-1.5 lg:w-auto",
                        tone.line
                      )}
                    />
                  ) : null}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-bold text-white",
                      tone.line
                    )}
                  >
                    {index + 1}
                  </span>
                  <span className="block pt-0.5 text-lg font-semibold leading-7 lg:mt-4 lg:pe-5">
                    {stop}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        );
      })}
    </div>
  );
}
