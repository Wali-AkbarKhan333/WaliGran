"use client";

import { useEffect, useMemo, useState } from "react";

interface AnimatedHeroHeadlineProps {
  headlines: readonly string[];
}

export function AnimatedHeroHeadline({
  headlines,
}: Readonly<AnimatedHeroHeadlineProps>) {
  const [activeIndex, setActiveIndex] =
    useState(0);

  const [visibleWords, setVisibleWords] =
    useState(0);

  const words = useMemo(
    () =>
      headlines[activeIndex]
        .trim()
        .split(/\s+/),
    [headlines, activeIndex]
  );

  useEffect(() => {
    if (visibleWords < words.length) {
      const revealTimer =
        window.setTimeout(() => {
          setVisibleWords(
            (current) => current + 1
          );
        }, 150);

      return () =>
        window.clearTimeout(
          revealTimer
        );
    }

    const nextHeadlineTimer =
      window.setTimeout(() => {
        setVisibleWords(0);

        setActiveIndex(
          (current) =>
            (current + 1) %
            headlines.length
        );
      }, 2500);

    return () =>
      window.clearTimeout(
        nextHeadlineTimer
      );
  }, [
    visibleWords,
    words.length,
    headlines.length,
  ]);

  return (
    <h1
      className={[
        "mt-6",
        "min-h-[3.6em]",
        "max-w-[680px]",
        "text-balance",
        "text-[clamp(2.25rem,4vw,3.35rem)]",
        "font-bold",
        "leading-[1.08]",
        "tracking-[-0.025em]",
        "text-[var(--text-primary)]",
      ].join(" ")}
    >
      {words.map((word, index) => {
        const isVisible =
          index < visibleWords;

        const shouldHighlight =
          shouldHighlightWord(
            word,
            activeIndex
          );

        return (
          <span
            key={`${activeIndex}-${index}`}
            className={[
              "me-[0.22em]",
              "inline-block",
              "transition-all",
              "duration-300",
              "ease-out",
              "motion-reduce:transition-none",

              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-2 opacity-0",

              shouldHighlight
                ? "text-[var(--color-primary)]"
                : "",
            ].join(" ")}
          >
            {word}
          </span>
        );
      })}
    </h1>
  );
}

function shouldHighlightWord(
  word: string,
  headlineIndex: number
): boolean {
  const cleanedWord = word
    .toLowerCase()
    .replace(/[.,!?]/g, "");

  const highlightWords: Record<
    number,
    readonly string[]
  > = {
    0: [
      "your",
      "real",
      "potential",
      "إمكاناتك",
      "الحقيقية",
    ],

    1: [
      "skills",
      "opportunities",
      "مهاراتك",
      "فرص",
    ],

    2: [
      "clear",
      "next",
      "step",
      "واضحة",
      "خطوتك",
      "القادمة",
    ],
  };

  return (
    highlightWords[
      headlineIndex
    ]?.includes(cleanedWord) ??
    false
  );
}