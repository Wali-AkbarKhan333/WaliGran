"use client";

import {
  Award,
  BriefcaseBusiness,
  CheckCircle2,
  GraduationCap,
  Route,
  Sparkles,
} from "lucide-react";
import {
  useEffect,
  useState,
} from "react";

import { cn } from "@/lib/utils";

interface CareerPathHeroVisualProps {
  locale: "en" | "ar";
}

const steps = [
  {
    key: "skills",
    icon: Sparkles,
  },
  {
    key: "entry",
    icon: GraduationCap,
  },
  {
    key: "experience",
    icon: BriefcaseBusiness,
  },
  {
    key: "senior",
    icon: Award,
  },
] as const;

export function CareerPathHeroVisual({
  locale,
}: Readonly<CareerPathHeroVisualProps>) {
  const [activeStep, setActiveStep] =
    useState(0);

    useEffect(() => {
        const timer = window.setInterval(() => {
          setActiveStep((current) => {
            return (current + 1) % steps.length;
          });
        }, 1800);
      
        return () => window.clearInterval(timer);
      }, []);

  const labels =
    locale === "ar"
      ? {
          title:
            "كيف يمكن أن يتطور هذا المسار المهني",
          skills:
            "بناء المهارات",
          entry:
            "الدخول إلى المجال",
          experience:
            "اكتساب الخبرة",
          senior:
            "الوصول إلى مستوى متقدم",
          destination:
            "تقدم مهني",
        }
      : {
          title:
            "How this career can progress",
          skills:
            "Build Skills",
          entry:
            "Enter the Field",
          experience:
            "Gain Experience",
          senior:
            "Advance to Senior Roles",
          destination:
            "Career Progress",
        };

  const ActiveIcon =
    steps[activeStep].icon;

  return (
    <div className="relative mx-auto w-full max-w-[520px] py-4">
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-[12%]",
          "rounded-full",
          "bg-[var(--color-primary-light)]",
          "opacity-70 blur-3xl"
        )}
      />

      <div className="relative">
        <p className="mb-6 text-center text-sm font-semibold text-[var(--color-primary)]">
          {labels.title}
        </p>

        <div
          className={cn(
            "relative mx-auto",
            "flex min-h-[270px]",
            "w-[78%]",
            "flex-col",
            "items-center justify-center",
            "rounded-[2rem]",
            "bg-white",
            "px-8 py-8",
            "text-center",
            "shadow-[var(--shadow-lg)]"
          )}
        >
          <div
  key={`icon-${activeStep}`}
  className={cn(
    "flex h-20 w-20",
    "items-center justify-center",
    "rounded-2xl",
    "bg-[var(--color-primary)]",
    "text-white",
    "shadow-md",
    "transition-all duration-500",
    "motion-safe:animate-[pulse_0.6s_ease-out]"
  )}
>
            <ActiveIcon
              className="h-9 w-9"
              strokeWidth={1.7}
            />
          </div>

          <div
  key={`text-${activeStep}`}
  className="mt-6 motion-safe:animate-[pulse_0.5s_ease-out]"
>
            <p className="text-xl font-bold text-[var(--text-primary)]">
              {
                labels[
                  steps[
                    activeStep
                  ].key
                ]
              }
            </p>

            <p className="mt-2 text-sm font-medium text-[var(--text-muted)]">
              {activeStep + 1} /{" "}
              {steps.length}
            </p>
          </div>

          <div className="mt-7 h-2 w-full overflow-hidden rounded-full bg-[var(--background-section)]">
            <div
              className="h-full rounded-full bg-[var(--color-primary)] transition-all duration-700"
              style={{
                width: `${
                  ((activeStep + 1) /
                    steps.length) *
                  100
                }%`,
              }}
            />
          </div>

          <div
            className={cn(
              "absolute -end-5 -bottom-5",
              "flex items-center gap-2",
              "rounded-2xl",
              "bg-[var(--color-success)]",
              "px-4 py-3",
              "text-sm font-bold",
              "text-white",
              "shadow-[var(--shadow-md)]",
              "transition-all duration-500",

              activeStep ===
                steps.length - 1
                ? "scale-100 opacity-100"
                : "scale-90 opacity-50"
            )}
          >
            <CheckCircle2 className="h-5 w-5" />

            {labels.destination}
          </div>
        </div>

        <div className="relative mt-10">
          <div
            aria-hidden="true"
            className="absolute start-[9%] end-[9%] top-5 h-[2px] bg-[var(--border-color)]"
          />

          <div
            aria-hidden="true"
            className="absolute start-[9%] top-5 h-[2px] bg-[var(--color-primary)] transition-all duration-700"
            style={{
              width: `${
                activeStep === 0
                  ? 0
                  : (activeStep /
                      (steps.length -
                        1)) *
                    82
              }%`,
            }}
          />

          <div className="relative grid grid-cols-4 gap-2">
            {steps.map(
              (
                step,
                index
              ) => {
                const Icon =
                  step.icon;

                const isActive =
                  activeStep ===
                  index;

                const isDone =
                  index <
                  activeStep;

                return (
                  <button
                    key={step.key}
                    type="button"
                    onClick={() =>
                      setActiveStep(
                        index
                      )
                    }
                    className="flex min-w-0 flex-col items-center text-center"
                  >
                    <span
                      className={cn(
                        "relative z-10",
                        "flex h-10 w-10",
                        "items-center justify-center",
                        "rounded-full",
                        "transition-all duration-300",

                        isActive
                          ? [
                              "scale-110",
                              "bg-[var(--color-primary)]",
                              "text-white",
                              "shadow-md",
                            ].join(
                              " "
                            )
                          : isDone
                            ? [
                                "bg-[var(--color-primary-light)]",
                                "text-[var(--color-primary)]",
                              ].join(
                                " "
                              )
                            : [
                                "bg-white",
                                "text-[var(--text-muted)]",
                                "shadow-sm",
                              ].join(
                                " "
                              )
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </span>

                    <span
                      className={cn(
                        "mt-2 hidden",
                        "text-[10px]",
                        "font-semibold",
                        "leading-4",
                        "sm:block",

                        isActive
                          ? "text-[var(--color-primary)]"
                          : "text-[var(--text-muted)]"
                      )}
                    >
                      {
                        labels[
                          step.key
                        ]
                      }
                    </span>
                  </button>
                );
              }
            )}
          </div>
        </div>
      </div>
    </div>
  );
}