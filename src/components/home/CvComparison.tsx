"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

export interface CvSample {
  role: string;
  summary: string;
  experience: string;
  skills: string;
}

interface CvComparisonProps {
  isRtl: boolean;
  name: string;
  before: CvSample;
  after: CvSample;
  labels: {
    before: string;
    after: string;
    slider: string;
    summary: string;
    experience: string;
    skills: string;
  };
}

/**
 * Two versions of one CV stacked on top of each other. Scrolling wipes from
 * "before" to "after"; once the visitor uses the slider, they are in control.
 */
export function CvComparison({
  isRtl,
  name,
  before,
  after,
  labels,
}: Readonly<CvComparisonProps>) {
  const rootRef = useRef<HTMLDivElement>(null);
  const takenOver = useRef(false);
  const [reveal, setReveal] = useState(50);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let frame = 0;

    const update = () => {
      frame = 0;
      const root = rootRef.current;

      if (!root || takenOver.current) {
        return;
      }

      // 0 while the card is entering, 1 once its middle is near the centre.
      const rect = root.getBoundingClientRect();
      const middle = (rect.top + rect.height / 2) / window.innerHeight;
      const progress = Math.min(Math.max((1 - middle) / 0.42, 0), 1);

      setReveal(Math.round(progress * 100));
    };

    const onScroll = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // "After" is uncovered from the reading-start edge.
  const afterClip = isRtl
    ? `inset(0 0 0 ${100 - reveal}%)`
    : `inset(0 ${100 - reveal}% 0 0)`;
  const beforeClip = isRtl
    ? `inset(0 ${reveal}% 0 0)`
    : `inset(0 0 0 ${reveal}%)`;

  return (
    <div ref={rootRef}>
      <div className="relative grid overflow-hidden rounded-[var(--radius-lg)] border border-[var(--gray-300)] bg-white shadow-[var(--shadow-lg)]">
        <CvSheet
          name={name}
          tag={labels.before}
          cv={before}
          labels={labels}
          clip={beforeClip}
        />
        <CvSheet
          name={name}
          tag={labels.after}
          cv={after}
          labels={labels}
          clip={afterClip}
          isAfter
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-[var(--color-accent)]"
          style={{ insetInlineStart: `${reveal}%` }}
        />
      </div>

      <div className="mt-3 flex items-center gap-4 font-semibold text-[var(--text-secondary)]">
        <span aria-hidden="true">{labels.before}</span>
        <input
          type="range"
          min={0}
          max={100}
          value={reveal}
          aria-label={labels.slider}
          aria-valuetext={`${labels.after} ${reveal}%`}
          onChange={(event) => {
            takenOver.current = true;
            setReveal(Number(event.target.value));
          }}
          className="h-11 w-full cursor-ew-resize accent-[var(--color-primary)]"
        />
        <span aria-hidden="true">{labels.after}</span>
      </div>
    </div>
  );
}

function CvSheet({
  name,
  tag,
  cv,
  labels,
  clip,
  isAfter = false,
}: Readonly<{
  name: string;
  tag: string;
  cv: CvSample;
  labels: CvComparisonProps["labels"];
  clip: string;
  isAfter?: boolean;
}>) {
  const rows = [
    [labels.summary, cv.summary],
    [labels.experience, cv.experience],
    [labels.skills, cv.skills],
  ];

  return (
    <div
      className={cn(
        "col-start-1 row-start-1 p-6 sm:p-8",
        isAfter ? "bg-white" : "bg-[var(--gray-100)]"
      )}
      style={{ clipPath: clip }}
    >
      <p className="sr-only">{tag}</p>
      <p className="text-2xl font-bold text-[var(--text-primary)]">{name}</p>
      <p
        className={cn(
          "font-semibold",
          isAfter
            ? "text-[var(--color-primary)]"
            : "text-[var(--text-secondary)]"
        )}
      >
        {cv.role}
      </p>

      <dl className="mt-5 space-y-5">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt
              className={cn(
                "border-b pb-1 text-sm font-bold",
                isAfter
                  ? "border-[var(--color-primary)] text-[var(--color-primary)]"
                  : "border-[var(--gray-300)] text-[var(--text-secondary)]"
              )}
            >
              {label}
            </dt>
            {/* Equal row heights keep both versions lined up. */}
            <dd className="m-0 mt-2 min-h-[5.25rem] leading-7 text-[var(--gray-700)] sm:min-h-14">
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
