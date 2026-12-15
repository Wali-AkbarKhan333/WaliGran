"use client";

import { useLocale } from "next-intl";
import { useEffect } from "react";

import { Section } from "@/components/layout/Section";
import { Button, ButtonLink } from "@/components/ui/Button";

interface LocaleErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

// Written here because translations are not sent to client components.
const copy = {
  en: {
    title: "This page did not load",
    description:
      "The problem is on our side. Try again. If it keeps happening, tell us which page it was and we will look into it.",
    retry: "Try again",
    home: "Go to the homepage",
    report: "Tell us about it",
  },
  ar: {
    title: "تعذر تحميل هذه الصفحة",
    description:
      "المشكلة من جهتنا. حاول مرة أخرى، وإذا تكررت فأخبرنا باسم الصفحة لنراجعها.",
    retry: "حاول مرة أخرى",
    home: "الصفحة الرئيسية",
    report: "أبلغنا عن المشكلة",
  },
};

export default function LocaleErrorPage({
  error,
  reset,
}: Readonly<LocaleErrorPageProps>) {
  const t = copy[useLocale() === "ar" ? "ar" : "en"];

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main>
      <Section className="bg-[var(--color-primary-deep)] text-white">
        <h1 className="max-w-[20ch] text-balance text-[clamp(2.125rem,4.4vw,3.75rem)] font-bold leading-[1.1]">
          {t.title}
        </h1>
        <p className="mt-5 max-w-[56ch] text-lg leading-8 text-[#d5e5f3]">
          {t.description}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button variant="accent" size="lg" onClick={reset}>
            {t.retry}
          </Button>
          <ButtonLink href="/" variant="onDark" size="lg">
            {t.home}
          </ButtonLink>
          <ButtonLink href="/contact" variant="onDark" size="lg">
            {t.report}
          </ButtonLink>
        </div>
      </Section>
    </main>
  );
}
