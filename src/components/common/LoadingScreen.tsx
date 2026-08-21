import { LoaderCircle } from "lucide-react";

interface LoadingScreenProps {
  message?: string;
}

export function LoadingScreen({
  message = "Loading...",
}: Readonly<LoadingScreenProps>) {
  return (
    <main
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="flex min-h-[60vh] items-center justify-center px-4"
    >
      <div className="text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-[var(--radius-lg)] bg-[var(--color-primary)] text-white">
          <span
            aria-hidden="true"
            className="text-xl font-bold"
          >
            W
          </span>
        </div>

        <LoaderCircle
          aria-hidden="true"
          focusable="false"
          className="mx-auto mt-6 h-7 w-7 animate-spin text-[var(--color-primary)] motion-reduce:animate-none"
        />

        <p className="mt-4 text-base font-medium text-[var(--text-secondary)]">
          {message}
        </p>
      </div>
    </main>
  );
}