"use client";

import { useEffect } from "react";

interface LocaleErrorPageProps {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
}

export default function LocaleErrorPage({
  error,
  reset,
}: Readonly<LocaleErrorPageProps>) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main>
      <h1>Something went wrong</h1>

      <p>An unexpected error occurred while loading this page.</p>

      <button type="button" onClick={reset}>
        Try again
      </button>
    </main>
  );
}