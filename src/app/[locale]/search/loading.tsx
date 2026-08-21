import { LoaderCircle } from "lucide-react";

export default function SearchLoading() {
  return (
    <main>
      <section className="border-b border-[var(--border-color)] bg-[var(--background-section)]">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="h-4 w-36 animate-pulse rounded bg-[var(--border-color)]" />
          <div className="mt-4 h-12 max-w-2xl animate-pulse rounded bg-[var(--border-color)]" />
          <div className="mt-5 h-6 max-w-3xl animate-pulse rounded bg-[var(--border-color)]" />
        </div>
      </section>

      <section className="mx-auto flex min-h-72 w-full max-w-6xl items-center justify-center px-4 py-14 sm:px-6 lg:px-8">
        <div
          role="status"
          className="flex items-center gap-3 text-[var(--text-secondary)]"
        >
          <LoaderCircle
            aria-hidden="true"
            className="h-6 w-6 animate-spin text-[var(--color-primary)]"
          />

          <span>Loading search...</span>
        </div>
      </section>
    </main>
  );
}
