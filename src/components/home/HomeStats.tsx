"use client";

import { useEffect, useRef, useState } from "react";

import { Typography } from "@/components/ui/Typography";
import { cn } from "@/lib/utils";

export interface HomeStatItem {
  value: string;
  label: string;
}

interface HomeStatsProps {
  title: string;
  description: string;
  items: readonly HomeStatItem[];
}

export function HomeStats({
  title,
  description,
  items,
}: Readonly<HomeStatsProps>) {
  const sectionRef = useRef<HTMLElement | null>(null);

  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const section =
      sectionRef.current;
  
    if (!section) {
      return;
    }
  
    const observer =
      new IntersectionObserver(
        ([entry]) => {
          if (
            entry.isIntersecting &&
            entry.intersectionRatio >= 0.45
          ) {
            setIsVisible(true);
          } else {
            setIsVisible(false);
          }
        },
        {
          threshold: [
            0,
            0.2,
            0.45,
            0.6,
          ],
  
          rootMargin:
            "0px 0px -5% 0px",
        }
      );
  
    observer.observe(section);
  
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="home-stats-title"
      className={cn(
        "border-y border-[var(--border-color)]",
        "bg-[var(--background-card)]"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div
          className={cn(
            "mx-auto max-w-3xl text-center",
            "transition-all duration-700",
            "motion-reduce:transition-none",

            isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
          )}
        >
          <Typography as="h2" id="home-stats-title" variant="heading2">
            {title}
          </Typography>

          <Typography
            variant="bodyLarge"
            tone="secondary"
            className="mt-4 text-pretty"
          >
            {description}
          </Typography>
        </div>

        <dl className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-6 lg:grid-cols-4">
          {items.map((item, index) => (
            <AnimatedStatCard
              key={item.label}
              item={item}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </dl>
      </div>
    </section>
  );
}

interface AnimatedStatCardProps {
  item: HomeStatItem;
  index: number;
  isVisible: boolean;
}

function AnimatedStatCard({
  item,
  index,
  isVisible,
}: Readonly<AnimatedStatCardProps>) {
  const delay = index * 120;

  return (
    <div
      className={cn(
        "min-w-0",
        "rounded-[var(--radius-lg)]",
        "border border-[var(--border-color)]",
        "bg-white p-4 text-center",
        "shadow-sm",
        "transition-all duration-500",
        "sm:p-6 lg:p-8",

        "hover:-translate-y-1",
        "hover:border-[var(--color-primary)]/30",
        "hover:shadow-[var(--shadow-md)]",

        "motion-reduce:transition-none",

        isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      )}
      style={{
        transitionDelay: isVisible ? `${delay}ms` : "0ms",
      }}
    >
      <dt className="sr-only">{item.label}</dt>

      <dd>
        <AnimatedStatValue
          value={item.value}
          isVisible={isVisible}
          delay={delay}
        />

        <Typography
          variant="bodySmall"
          tone="secondary"
          className="mt-2 sm:mt-3"
        >
          {item.label}
        </Typography>
      </dd>
    </div>
  );
}

interface AnimatedStatValueProps {
  value: string;
  isVisible: boolean;
  delay: number;
}

function AnimatedStatValue({
  value,
  isVisible,
  delay,
}: Readonly<AnimatedStatValueProps>) {
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    if (!isVisible) {
      setDisplayValue("0");
      return;
    }
  
    const timeout =
      window.setTimeout(() => {
        animateValue(
          value,
          setDisplayValue
        );
      }, delay + 180);
  
    return () => {
      window.clearTimeout(timeout);
    };
  }, [
    value,
    isVisible,
    delay,
  ]);

  return (
    <Typography
      as="span"
      variant="display"
      className={cn(
        "break-words",
        "text-[var(--color-primary)]",
        "transition-transform duration-300",

        isVisible ? "scale-100" : "scale-95"
      )}
    >
      {displayValue}
    </Typography>
  );
}

function animateValue(value: string, setValue: (value: string) => void) {
  if (value === "1:1") {
    setValue("1");
  
    window.setTimeout(() => {
      setValue("1:");
    }, 250);
  
    window.setTimeout(() => {
      setValue("1:1");
    }, 500);
  
    return;
  }
  
  if (value === "24/7") {
    setValue("24");
  
    window.setTimeout(() => {
      setValue("24/");
    }, 250);
  
    window.setTimeout(() => {
      setValue("24/7");
    }, 500);
  
    return;
  }

  const numericMatch = value.match(/^(\d+)(.*)$/);

  if (!numericMatch) {
    setValue(value);
    return;
  }

  const target = Number(numericMatch[1]);

  const suffix = numericMatch[2] ?? "";

  const duration = 1000;
  const startTime = performance.now();

  function update(currentTime: number) {
    const progress = Math.min((currentTime - startTime) / duration, 1);

    const eased = 1 - Math.pow(1 - progress, 3);

    const current = Math.round(target * eased);

    setValue(`${current}${suffix}`);

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}
