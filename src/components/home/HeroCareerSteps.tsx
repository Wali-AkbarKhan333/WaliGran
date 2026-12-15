"use client";

import { ArrowRight, Pause, Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import type { CareerStepsScene } from "@/components/home/career-steps-scene";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export interface CareerStep {
  key: string;
  label: string;
  description: string;
  action: string;
  href: string;
}

interface HeroCareerStepsProps {
  isRtl: boolean;
  steps: readonly CareerStep[];
  labels: { group: string; play: string; pause: string };
}

const STEP_SECONDS = 4;

/**
 * A paper plane climbing from CV to interview. It plays by itself until the
 * visitor picks a step; the text and links work without the 3D scene.
 */
export function HeroCareerSteps({
  isRtl,
  steps,
  labels,
}: Readonly<HeroCareerStepsProps>) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<CareerStepsScene | null>(null);
  const activeRef = useRef(0);

  const [active, setActive] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [isCanvasShown, setIsCanvasShown] = useState(false);

  useEffect(() => {
    const still = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let cancelled = false;

    async function start() {
      if (!canvasRef.current) {
        return;
      }

      try {
        const { createCareerStepsScene } = await import(
          "@/components/home/career-steps-scene"
        );

        if (cancelled) {
          return;
        }

        const scene = await createCareerStepsScene({
          canvas: canvasRef.current,
          still,
          initialStep: activeRef.current,
        });

        if (cancelled) {
          scene.dispose();
          return;
        }

        sceneRef.current = scene;
        scene.goTo(activeRef.current);
        setIsReady(true);
        setIsPlaying(!still);
      } catch (error) {
        // No WebGL or a failed download: the still image stays in place.
        console.warn("3D scene unavailable", error);
      }
    }

    // Let the text and page finish loading before fetching the 3D code.
    const timer = window.setTimeout(start, 300);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, []);

  useEffect(() => {
    activeRef.current = active;
    sceneRef.current?.goTo(active);

    if (!isPlaying) {
      return;
    }

    const timer = window.setTimeout(
      () => setActive((active + 1) % steps.length),
      STEP_SECONDS * 1000
    );

    return () => window.clearTimeout(timer);
  }, [active, isPlaying, steps.length]);

  const step = steps[active];

  return (
    <div>
      <div
        className={cn(
          "relative mx-auto aspect-[4/3] w-full max-w-[min(100%,76svh)]",
          // Mirrored so the steps climb in the reading direction.
          isRtl && "-scale-x-100"
        )}
        aria-hidden="true"
      >
        <Image
          src="/models/career-steps-poster.webp"
          alt=""
          fill
          priority
          unoptimized
          className={cn(
            "object-contain",
            // Stays solid until the canvas has faded in on top of it.
            isCanvasShown && "invisible"
          )}
        />
        <canvas
          ref={canvasRef}
          onTransitionEnd={() => setIsCanvasShown(true)}
          className={cn(
            "absolute inset-0 h-full w-full transition-opacity duration-500",
            !isReady && "opacity-0"
          )}
        />
      </div>

      <div className="mx-auto max-w-xl">
        <div className="flex items-end gap-2">
          <div
            role="group"
            aria-label={labels.group}
            className="grid flex-1 grid-cols-4 gap-2"
          >
            {steps.map((item, index) => (
              <button
                key={item.key}
                type="button"
                aria-pressed={index === active}
                onClick={() => {
                  setIsPlaying(false);
                  setActive(index);
                }}
                className={cn(
                  "min-h-11 pt-2 text-start text-sm font-semibold transition-colors sm:text-base",
                  "rounded-[var(--radius-xs)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
                  index === active
                    ? "text-white"
                    : "text-[#a9c6e0] hover:text-white"
                )}
              >
                <span className="mb-2 block h-1 overflow-hidden rounded-full bg-white/20">
                  {index === active ? (
                    <span
                      key={`${active}-${isPlaying}`}
                      className={cn(
                        "block h-full rounded-full bg-[var(--color-accent)]",
                        isPlaying && "step-progress"
                      )}
                      style={{ animationDuration: `${STEP_SECONDS}s` }}
                    />
                  ) : null}
                </span>
                {item.label}
              </button>
            ))}
          </div>

          {isReady ? (
            <button
              type="button"
              aria-label={isPlaying ? labels.pause : labels.play}
              onClick={() => setIsPlaying((playing) => !playing)}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {isPlaying ? (
                <Pause aria-hidden="true" className="h-5 w-5" />
              ) : (
                <Play aria-hidden="true" className="h-5 w-5" />
              )}
            </button>
          ) : null}
        </div>

        <div className="mt-3 min-h-[6.5rem] sm:min-h-20">
          <p className="text-[#d5e5f3]">{step.description}</p>
          <Link
            href={step.href}
            className="group mt-1 inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-xs)] font-semibold text-[#ffc861] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {step.action}
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none rtl:rotate-180 rtl:group-hover:-translate-x-1"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}
