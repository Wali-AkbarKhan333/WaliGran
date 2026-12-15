"use client";

import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Link } from "@/i18n/navigation";

export const resultHostId = "tool-result";

interface ResultBandProps {
  title: string;
  description: string;
  /** Changes with every new result, so focus moves to the fresh one. */
  resultKey: unknown;
  children: ReactNode;
}

/**
 * Shows a result full width under the hero while the form stays in place
 * above it, so answers can be changed and checked again.
 */
export function ResultBand({
  title,
  description,
  resultKey,
  children,
}: Readonly<ResultBandProps>) {
  const [host, setHost] = useState<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    setHost(document.getElementById(resultHostId));
  }, []);

  useEffect(() => {
    if (host) {
      headingRef.current?.focus({ preventScroll: true });
      headingRef.current?.scrollIntoView({ block: "start" });
    }
  }, [host, resultKey]);

  if (!host) {
    return null;
  }

  return createPortal(
    <section
      aria-labelledby="tool-result-title"
      className="bg-[var(--background-sand)] py-14 sm:py-20"
    >
      <Container size="wide">
        <h2
          ref={headingRef}
          id="tool-result-title"
          tabIndex={-1}
          className="max-w-3xl scroll-mt-28 text-balance text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)] focus:outline-none"
        >
          {title}
        </h2>
        <p className="mt-4 max-w-[68ch] text-lg leading-8 text-[var(--gray-700)]">
          {description}
        </p>
        <div className="mt-10 space-y-12">{children}</div>
      </Container>
    </section>,
    host
  );
}

export function ResultHeading({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <h3 className="text-2xl font-bold leading-snug text-[var(--text-primary)]">
      {children}
    </h3>
  );
}

interface NumberedAdviceProps {
  items: readonly { title?: string; text: string }[];
}

export function NumberedAdvice({ items }: Readonly<NumberedAdviceProps>) {
  return (
    <ol className="mt-5 space-y-5">
      {items.map((item, index) => (
        <li key={item.text} className="flex gap-4">
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] font-bold text-white"
          >
            {index + 1}
          </span>
          <div className="max-w-[62ch] pt-1">
            {item.title ? (
              <p className="font-bold text-[var(--text-primary)]">{item.title}</p>
            ) : null}
            <p className="leading-7 text-[var(--gray-700)]">{item.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

interface NextMoveProps {
  copy: { title: string; text: string; action: string; alternative: string };
  href: string;
  alternativeHref: string;
}

/** The one service that fits this result, plus the next free tool. */
export function NextMove({
  copy,
  href,
  alternativeHref,
}: Readonly<NextMoveProps>) {
  return (
    <aside className="grid items-center gap-6 rounded-[2rem] bg-[#ffdc94] p-6 text-[#1b1304] sm:p-10 lg:grid-cols-[1.4fr_auto] lg:gap-12">
      <div>
        <h3 className="text-2xl font-bold leading-snug">{copy.title}</h3>
        <p className="mt-2 max-w-[60ch] text-lg leading-8">{copy.text}</p>
      </div>
      <div className="flex flex-col items-start gap-3">
        <ButtonLink
          href={href}
          size="lg"
          className="border-[#1b1304] bg-[#1b1304] hover:border-black hover:bg-black"
        >
          {copy.action}
        </ButtonLink>
        <Link
          href={alternativeHref}
          className="inline-flex min-h-11 items-center rounded-[var(--radius-xs)] font-semibold underline decoration-current/40 underline-offset-[6px] hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
        >
          {copy.alternative}
        </Link>
      </div>
    </aside>
  );
}
