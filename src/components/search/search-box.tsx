import { Search } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { messages } from "@/messages";
import type { Locale } from "@/types/common";

interface SearchBoxProps {
  locale: Locale;
  query?: string;
}

/** Plain GET form, so search works before (or without) JavaScript. */
export function SearchBox({ locale, query = "" }: Readonly<SearchBoxProps>) {
  const copy = messages[locale].SearchForm;

  return (
    <form
      role="search"
      action={`/${locale}/search`}
      className="w-full max-w-2xl"
    >
      <label htmlFor="site-search" className="mb-2 block font-semibold">
        {copy.label}
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="site-search"
          type="search"
          name="q"
          defaultValue={query}
          minLength={2}
          required
          autoComplete="off"
          placeholder={copy.placeholder}
          className="min-h-13 w-full min-w-0 flex-1 rounded-[var(--radius-md)] border-2 border-white bg-white px-4 text-lg text-[var(--text-primary)] placeholder:text-[var(--gray-500)] focus:border-[var(--color-accent)] focus:outline-none"
        />
        <Button
          type="submit"
          variant="accent"
          size="lg"
          leadingIcon={<Search className="h-5 w-5" />}
        >
          {copy.action}
        </Button>
      </div>
    </form>
  );
}
