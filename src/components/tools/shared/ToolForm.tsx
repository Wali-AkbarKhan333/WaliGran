"use client";

import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/Button";
import type { ToolSharedCopy } from "@/components/tools/shared/copy";

/** Field id to message. Keys must be element ids so the first can be focused. */
export type FieldErrors = Record<string, string>;

export interface ToolFormStep {
  title: string;
  description?: string;
  validate?: () => FieldErrors;
  render: (errors: FieldErrors) => ReactNode;
}

interface ToolFormProps {
  copy: ToolSharedCopy["form"];
  steps: readonly ToolFormStep[];
  submitLabel: string;
  busyLabel: string;
  errorMessage: string;
  onSubmit: () => Promise<void>;
}

/** Step-by-step form shared by every tool. Answers live in the parent. */
export function ToolForm({
  copy,
  steps,
  submitLabel,
  busyLabel,
  errorMessage,
  onSubmit,
}: Readonly<ToolFormProps>) {
  const [stepIndex, setStepIndex] = useState(0);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "busy" | "failed">("idle");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const hasMoved = useRef(false);

  const step = steps[stepIndex];
  const isLast = stepIndex === steps.length - 1;

  useEffect(() => {
    if (hasMoved.current) {
      headingRef.current?.focus({ preventScroll: true });
      headingRef.current?.scrollIntoView({ block: "nearest" });
    }
  }, [stepIndex]);

  function goTo(index: number) {
    hasMoved.current = true;
    setErrors({});
    setStatus("idle");
    setStepIndex(index);
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    if (status === "busy") {
      return;
    }

    const found = step.validate?.() ?? {};
    const firstInvalidId = Object.keys(found)[0];
    setErrors(found);

    if (firstInvalidId) {
      document.getElementById(firstInvalidId)?.focus();
      return;
    }

    if (!isLast) {
      goTo(stepIndex + 1);
      return;
    }

    setStatus("busy");

    try {
      await onSubmit();
      setStatus("idle");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {steps.length > 1 ? (
        <div className="mb-5">
          <p className="text-[var(--text-secondary)]">
            {copy.step} {stepIndex + 1} {copy.of} {steps.length}
          </p>
          <div aria-hidden="true" className="mt-2 flex gap-1.5">
            {steps.map((item, index) => (
              <span
                key={item.title}
                className={
                  index <= stepIndex
                    ? "h-1.5 flex-1 rounded-full bg-[var(--color-primary)]"
                    : "h-1.5 flex-1 rounded-full bg-[var(--gray-200)]"
                }
              />
            ))}
          </div>
        </div>
      ) : null}

      <h2
        ref={headingRef}
        tabIndex={-1}
        className="scroll-mt-28 text-2xl font-bold leading-snug text-[var(--text-primary)] focus:outline-none"
      >
        {step.title}
      </h2>
      {step.description ? (
        <p className="mt-1 text-[var(--text-secondary)]">{step.description}</p>
      ) : null}

      <div className="mt-5 space-y-5">{step.render(errors)}</div>

      {status === "failed" ? (
        <p
          role="alert"
          className="mt-5 rounded-[var(--radius-md)] bg-red-50 px-4 py-3 font-medium text-red-800"
        >
          {errorMessage}
        </p>
      ) : null}

      <div className="mt-6 flex flex-wrap gap-3">
        {stepIndex > 0 ? (
          <Button
            variant="outline"
            size="lg"
            className="border-[var(--gray-300)]"
            disabled={status === "busy"}
            onClick={() => goTo(stepIndex - 1)}
          >
            {copy.back}
          </Button>
        ) : null}
        <Button
          type="submit"
          size="lg"
          className="min-w-40 flex-1"
          isLoading={status === "busy"}
          loadingText={busyLabel}
        >
          {isLast ? submitLabel : copy.next}
        </Button>
      </div>
    </form>
  );
}
