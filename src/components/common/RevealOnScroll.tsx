"use client";

import {
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

import { cn } from "@/lib/utils";

interface RevealOnScrollProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  threshold?: number;
  once?: boolean;
}

export function RevealOnScroll({
  children,
  className,
  delay = 0,
  threshold = 0.2,
  once = true,
}: Readonly<RevealOnScrollProps>) {
  const ref =
    useRef<HTMLDivElement | null>(null);

  const [visible, setVisible] =
    useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return;
    }

    const observer =
      new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisible(true);

            if (once) {
              observer.disconnect();
            }
          } else if (!once) {
            setVisible(false);
          }
        },
        {
          threshold,
          rootMargin:
            "0px 0px -8% 0px",
        }
      );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [once, threshold]);

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-700 ease-out",
        "motion-reduce:transition-none",

        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-6 opacity-0",

        className
      )}
      style={{
        transitionDelay:
          visible
            ? `${delay}ms`
            : "0ms",
      }}
    >
      {children}
    </div>
  );
}