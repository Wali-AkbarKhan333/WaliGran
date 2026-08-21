"use client";

import {
  BriefcaseBusiness,
  FileText,
  GraduationCap,
  Linkedin,
  Map,
  MessageCircle,
  Search,
  Send,
  Target,
  UserRound,
  Waypoints,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

const services = [
  {
    key: "careerConsultation",
    href: "/solutions/career-consultation",
    icon: BriefcaseBusiness,
    angle: -180,
  },
  {
    key: "coverLetter",
    href: "/solutions/cover-letter-writing",
    icon: Send,
    angle: -145,
  },
  {
    key: "careerRoadmap",
    href: "/solutions/career-roadmap",
    icon: Map,
    angle: -112,
  },
  {
    key: "cvWriting",
    href: "/solutions/cv-writing",
    icon: FileText,
    angle: -80,
  },
  {
    key: "graduationProject",
    href: "/solutions/final-year-project-guidance",
    icon: GraduationCap,
    angle: -45,
  },
  {
    key: "linkedin",
    href: "/solutions/linkedin-profile-optimization",
    icon: Linkedin,
    angle: -10,
  },
  {
    key: "jobSearch",
    href: "/solutions/job-internship-search",
    icon: Search,
    angle: 25,
  },
  {
    key: "applicationSupport",
    href: "/solutions/job-application-support",
    icon: FileText,
    angle: 58,
  },
  {
    key: "careerMatch",
    href: "/tools/career-match",
    icon: Target,
    angle: 90,
  },
  {
    key: "skills",
    href: "/tools/skills-gap",
    icon: Waypoints,
    angle: 122,
  },
  {
    key: "interview",
    href: "/solutions/interview-preparation",
    icon: MessageCircle,
    angle: 150,
  },
] as const;

export function HeroCareerClock() {
  const t = useTranslations("Home");

  const [activeIndex, setActiveIndex] =
    useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) =>
        (current + 1) % services.length
      );
    }, 2300);

    return () => {
      window.clearInterval(timer);
    };
  }, []);

  const activeService =
    services[activeIndex];

  return (
    <div
      className={cn(
        "relative mx-auto",
        "aspect-square",
        "w-full max-w-[590px]",
        "overflow-visible"
      )}
    >
      {/* Very soft background glow — NO BORDER */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-[10%]",
          "rounded-full",
          "bg-[var(--color-primary-light)]",
          "opacity-45 blur-3xl"
        )}
      />

      {/* Outer orbit */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-[17%]",
          "rounded-full",
          "border border-[var(--color-primary)]/15"
        )}
      />

      {/* Inner orbit */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-[28%]",
          "rounded-full",
          "border border-[var(--color-primary)]/10"
        )}
      />

      {/* Clock tick marks */}
      {Array.from({
        length: 24,
      }).map((_, index) => {
        const angle = index * 15;

        return (
          <span
            key={index}
            aria-hidden="true"
            className={cn(
              "absolute start-1/2 top-1/2",
              "h-px w-2",
              "origin-left",
              "bg-[var(--color-primary)]/25"
            )}
            style={{
              transform:
                `rotate(${angle}deg) translateX(122px)`,
            }}
          />
        );
      })}

      {/* Rotating needle */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute start-1/2 top-1/2 z-10",
          "h-[4px] w-[34%]",
          "origin-left",
          "transition-transform",
          "duration-700",
          "ease-in-out",
          "motion-reduce:transition-none"
        )}
        style={{
          transform:
            `translateY(-50%) rotate(${activeService.angle}deg)`,
        }}
      >
        <div
          className={cn(
            "relative h-full w-full",
            "rounded-full",
            "bg-gradient-to-r",
            "from-[var(--color-primary)]/40",
            "to-[var(--color-primary)]"
          )}
        >
          {/* Needle tip */}
          <span
            className={cn(
              "absolute -end-1 top-1/2",
              "h-3 w-3",
              "-translate-y-1/2",
              "rotate-45",
              "bg-[var(--color-primary)]"
            )}
          />
        </div>
      </div>

      {/* Student / user pivot */}
      <div
        className={cn(
          "absolute start-1/2 top-1/2 z-30",
          "-translate-x-1/2",
          "-translate-y-1/2"
        )}
      >
        <div
          className={cn(
            "relative flex",
            "h-28 w-28",
            "items-center justify-center",
            "rounded-full",
            "border-[7px] border-white",
            "bg-[var(--color-primary)]",
            "shadow-[var(--shadow-lg)]",
            "sm:h-32 sm:w-32"
          )}
        >
          <UserRound
            aria-hidden="true"
            className="h-12 w-12 text-white sm:h-14 sm:w-14"
            strokeWidth={1.7}
          />

          <span
            className={cn(
              "absolute -end-1 top-0",
              "flex h-9 w-9",
              "items-center justify-center",
              "rounded-full",
              "bg-[var(--color-success)]",
              "text-white",
              "shadow-md"
            )}
          >
            <Target className="h-4 w-4" />
          </span>
        </div>
      </div>

      {/* Service points around clock */}
      {services.map(
        (service, index) => {
          const Icon = service.icon;
          const isActive =
            index === activeIndex;

          const radius =
            isActive ? 45 : 40;

          const radians =
            (service.angle *
              Math.PI) /
            180;

          const x =
            50 +
            Math.cos(radians) *
              radius;

          const y =
            50 +
            Math.sin(radians) *
              radius;

          return (
            <Link
              key={service.key}
              href={service.href}
              onMouseEnter={() =>
                setActiveIndex(index)
              }
              onFocus={() =>
                setActiveIndex(index)
              }
              className={cn(
                "absolute z-20",
                "group",
                "transition-all",
                "duration-500",
                "ease-out",
                "motion-reduce:transition-none"
              )}
              style={{
                left: `${x}%`,
                top: `${y}%`,
                transform:
                  "translate(-50%, -50%)",
              }}
            >
              <div
                className={cn(
                  "flex items-center gap-2.5",
                  "rounded-2xl",
                  "bg-white/95",
                  "px-3 py-2.5",
                  "shadow-[var(--shadow-md)]",
                  "backdrop-blur",
                  "transition-all",
                  "duration-500",
                  "group-hover:-translate-y-1",

                  isActive
                    ? [
                        "-translate-y-2",
                        "scale-110",
                        "shadow-[var(--shadow-lg)]",
                        "ring-2",
                        "ring-[var(--color-primary)]/20",
                      ].join(" ")
                    : "scale-100"
                )}
              >
                <span
                  className={cn(
                    "flex h-9 w-9",
                    "shrink-0",
                    "items-center justify-center",
                    "rounded-xl",
                    "transition-colors",

                    isActive
                      ? [
                          "bg-[var(--color-primary)]",
                          "text-white",
                        ].join(" ")
                      : [
                          "bg-[var(--color-primary-light)]",
                          "text-[var(--color-primary)]",
                        ].join(" ")
                  )}
                >
                  <Icon
                    className="h-4.5 w-4.5"
                    strokeWidth={1.8}
                  />
                </span>

                <span
                  className={cn(
                    "hidden",
                    "max-w-[120px]",
                    "text-xs",
                    "font-bold",
                    "leading-4",
                    "text-[var(--text-primary)]",
                    "sm:block"
                  )}
                >
                  {t(
                    `hero.clock.${service.key}`
                  )}
                </span>
              </div>
            </Link>
          );
        }
      )}

      {/* Active service caption */}
      <div
        className={cn(
          "absolute",
          "start-1/2 bottom-[5%]",
          "z-40",
          "-translate-x-1/2",
          "rounded-full",
          "bg-[var(--color-primary)]",
          "px-5 py-2",
          "text-center",
          "text-xs font-bold",
          "text-white",
          "shadow-[var(--shadow-md)]",
          "transition-all"
        )}
      >
        {t(
          `hero.clock.${activeService.key}`
        )}
      </div>
    </div>
  );
}