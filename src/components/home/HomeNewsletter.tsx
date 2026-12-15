"use client";

import {
  ArrowRight,
  CheckCircle2,
  Mail,
} from "lucide-react";
import {
  type FormEvent,
  useState,
} from "react";

import { Typography } from "@/components/ui/Typography";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

interface HomeNewsletterProps {
  locale: "en" | "ar";
  eyebrow: string;
  title: string;
  description: string;
  emailLabel: string;
  emailPlaceholder: string;
  submitLabel: string;
  submittingLabel: string;
  successTitle: string;
  successDescription: string;
  invalidEmailMessage: string;
  privacyMessage: string;
}

export function HomeNewsletter({
  locale,
  eyebrow,
  title,
  description,
  emailLabel,
  emailPlaceholder,
  submitLabel,
  submittingLabel,
  successTitle,
  successDescription,
  invalidEmailMessage,
  privacyMessage,
}: Readonly<HomeNewsletterProps>) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  function isValidEmail(
    value: string
  ) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      value
    );
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const normalizedEmail = email.trim();

    if (!isValidEmail(normalizedEmail)) {
      setError(invalidEmailMessage);
      return;
    }

    setError("");
setIsSubmitting(true);

try {
  const response = await fetch(
    "/api/newsletter",
    {
      method: "POST",

      headers: {
        "Content-Type":
          "application/json",
      },

      body: JSON.stringify({
        email: normalizedEmail,
        locale,
      }),
    }
  );

  const result =
    (await response.json()) as {
      success?: boolean;
      error?: string;
    };

  if (!response.ok) {
    setError(
      result.error ??
        invalidEmailMessage
    );

    return;
  }

  trackEvent("newsletter_subscribed", {
    locale,
  });

  setIsSubmitted(true);
  setEmail("");
} catch {
  setError(
    locale === "ar"
      ? "تعذر الاشتراك حالياً. يرجى المحاولة مرة أخرى."
      : "Subscription could not be completed. Please try again."
  );
} finally {
  setIsSubmitting(false);
}
  }

  return (
    <section
      aria-labelledby="newsletter-title"
      className="overflow-x-clip bg-[var(--background-page)] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div
        className={cn(
          "mx-auto max-w-7xl overflow-hidden",
          "rounded-[var(--radius-xl)]",
          "bg-[var(--color-primary)]",
          "text-white"
        )}
      >
        <div className="relative px-6 py-12 sm:px-10 lg:px-16 lg:py-16">
          <div
            aria-hidden="true"
            className="absolute -end-20 -top-24 h-64 w-64 rounded-full bg-white/10"
          />

          <div
            aria-hidden="true"
            className="absolute -bottom-32 -start-16 h-72 w-72 rounded-full bg-white/5"
          />

          <div className="relative grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2">
                <Mail
                  aria-hidden="true"
                  className="h-4 w-4"
                />

                <Typography
                  variant="label"
                  className="text-white"
                >
                  {eyebrow}
                </Typography>
              </div>

              <Typography
  id="newsletter-title"
  as="h2"
  variant="heading2"
  className="mt-5 text-balance text-white"
>
  {title}
</Typography>

              <Typography
                variant="bodyLarge"
                className="mt-4 max-w-xl text-white/80"
              >
                {description}
              </Typography>
            </div>

            <div className="min-w-0 rounded-[var(--radius-xl)] bg-white p-5 text-[var(--text-primary)] shadow-lg sm:p-8">
              {isSubmitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex min-h-48 flex-col items-center justify-center text-center"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <CheckCircle2
                      aria-hidden="true"
                      className="h-7 w-7"
                    />
                  </div>

                  <Typography
                    as="h3"
                    variant="heading4"
                    className="mt-5"
                  >
                    {successTitle}
                  </Typography>

                  <Typography
                    tone="secondary"
                    className="mt-3"
                  >
                    {successDescription}
                  </Typography>
                </div>
              ) : (
                <form
                  noValidate
                  onSubmit={handleSubmit}
                >
                  <label
                    htmlFor="newsletter-email"
                    className="block text-sm font-semibold text-[var(--text-primary)]"
                  >
                    {emailLabel}
                  </label>

                  <div className="mt-3">
                    <input
                      id="newsletter-email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      value={email}
                      disabled={isSubmitting}
                      aria-invalid={Boolean(error)}
                      aria-describedby={
                        error
                          ? "newsletter-email-error"
                          : "newsletter-privacy"
                      }
                      placeholder={emailPlaceholder}
                      onChange={(event) => {
                        setEmail(event.target.value);

                        if (error) {
                          setError("");
                        }
                      }}
                      className={cn(
                        "h-12 w-full rounded-[var(--radius-lg)] border px-4",
                        "bg-white text-[var(--text-primary)]",
                        "outline-none transition",
                        "placeholder:text-[var(--text-muted)]",
                        "focus:border-[var(--color-primary)]",
                        "focus:ring-4 focus:ring-[var(--color-primary-light)]",
                        "disabled:cursor-not-allowed disabled:opacity-60",
                        error
                          ? "border-red-500"
                          : "border-[var(--border-color)]"
                      )}
                    />
                  </div>

                  {error ? (
                    <p
                      id="newsletter-email-error"
                      role="alert"
                      className="mt-2 text-sm text-red-600"
                    >
                      {error}
                    </p>
                  ) : null}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={cn(
                      "mt-4 inline-flex h-12 w-full items-center justify-center gap-2",
                      "rounded-[var(--radius-lg)]",
                      "bg-[var(--color-primary)] px-5",
                      "font-semibold text-white",
                      "transition hover:opacity-90",
                      "focus-visible:outline-none",
                      "focus-visible:ring-4",
                      "focus-visible:ring-[var(--color-primary-light)]",
                      "disabled:cursor-not-allowed disabled:opacity-60"
                    )}
                  >
                    <span>
                      {isSubmitting
                        ? submittingLabel
                        : submitLabel}
                    </span>

                    {!isSubmitting ? (
                      <ArrowRight
                      aria-hidden="true"
                      focusable="false"
                      className="h-4 w-4 rtl:rotate-180"
                    />
                    ) : null}
                  </button>

                  <p
                    id="newsletter-privacy"
                    className="mt-4 text-center text-xs leading-5 text-[var(--text-muted)]"
                  >
                    {privacyMessage}
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}