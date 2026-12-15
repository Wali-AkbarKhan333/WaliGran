import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { Section } from "@/components/layout/Section";
import { LinkRows } from "@/components/page/LinkRows";
import { PageHero } from "@/components/page/PageHero";
import { QuickLinks } from "@/components/search/quick-links";
import { SearchBox } from "@/components/search/search-box";
import { Link } from "@/i18n/navigation";
import { searchGlobalContent } from "@/lib/global-search";
import { normalizeLocale } from "@/lib/localization";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/common";
import type { GlobalSearchResult, SearchResultType } from "@/types/search";

interface SearchPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    q?: string | string[];
    type?: string | string[];
  }>;
}

const searchTypes: readonly SearchResultType[] = [
  "solution",
  "career-path",
  "career-tool",
  "resource",
  "company",
  "university",
  "city",
  "industry",
];

export async function generateMetadata({
  params,
}: SearchPageProps): Promise<Metadata> {
  const locale = normalizeLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "SearchPage.metadata" });

  return {
    title: t("title"),
    description: t("description"),
    robots: { index: false, follow: true },
  };
}

export default async function SearchPage({
  params,
  searchParams,
}: Readonly<SearchPageProps>) {
  const locale = normalizeLocale((await params).locale);

  setRequestLocale(locale);

  const { q, type } = await searchParams;
  const query = single(q).trim().slice(0, 100);
  const selectedType = searchTypes.find((entry) => entry === single(type));

  const { results, isPartial } = await search(query, locale);
  const visible = selectedType
    ? results.filter((result) => result.type === selectedType)
    : results;

  // Only offer types that have something to show.
  const foundTypes = searchTypes.filter((entry) =>
    results.some((result) => result.type === entry)
  );

  const t = await getTranslations({ locale, namespace: "SearchPage" });
  const resultT = await getTranslations({ locale, namespace: "SearchResults" });

  return (
    <main>
      <PageHero
        locale={locale}
        crumbs={[{ label: t("crumb"), href: "/search" }]}
        title={t("title")}
        description={t("description")}
        actions={<SearchBox key={query} locale={locale} query={query} />}
        className="[&_h1]:text-[clamp(2rem,3.6vw,3rem)]"
      />

      <Section spacing="sm">
        {visible.length > 0 ? (
          <>
            <h2 className="text-balance text-2xl font-bold sm:text-3xl">
              {resultT("count", { count: visible.length, query })}
            </h2>
            {isPartial ? (
              <p className="mt-3 text-lg text-[var(--text-secondary)]">
                {resultT("partial", { query })}
              </p>
            ) : null}

            {foundTypes.length > 1 ? (
              <nav aria-label={resultT("filterLabel")} className="mt-6">
                <ul className="flex flex-wrap gap-2">
                  <li>
                    <FilterLink query={query} isActive={!selectedType}>
                      {resultT("all")}
                    </FilterLink>
                  </li>
                  {foundTypes.map((entry) => (
                    <li key={entry}>
                      <FilterLink
                        query={query}
                        type={entry}
                        isActive={selectedType === entry}
                      >
                        {resultT(`types.${entry}`)}
                      </FilterLink>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}

            <div className="mt-8">
              <LinkRows
                items={visible.map((result) => ({
                  // LinkRows adds the language to the address itself.
                  href: result.href.replace(`/${locale}`, ""),
                  title: result.title,
                  description: result.description,
                  meta: resultT(`types.${result.type}`),
                }))}
              />
            </div>
          </>
        ) : (
          <>
            {query ? (
              <div className="mb-12 max-w-3xl">
                <h2 className="text-balance text-2xl font-bold sm:text-3xl">
                  {query.length < 2
                    ? resultT("tooShort")
                    : selectedType
                      ? resultT("noneInType", {
                          type: resultT(`types.${selectedType}`),
                          query,
                        })
                      : resultT("noneTitle", { query })}
                </h2>
                {selectedType && results.length > 0 ? (
                  <Link
                    href={{ pathname: "/search", query: { q: query } }}
                    className="mt-3 inline-flex min-h-11 items-center text-lg font-semibold text-[var(--color-primary)] underline underline-offset-4"
                  >
                    {resultT("showAll")}
                  </Link>
                ) : (
                  <p className="mt-3 text-lg leading-8 text-[var(--text-secondary)]">
                    {resultT("noneDescription")}
                  </p>
                )}
              </div>
            ) : null}

            <h2 className="text-xl font-bold">{resultT("popularTitle")}</h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {(resultT.raw("popular") as string[]).map((term) => (
                <li key={term}>
                  <Link
                    href={{ pathname: "/search", query: { q: term } }}
                    className="inline-flex min-h-11 items-center rounded-full bg-[#cfe5f6] px-5 text-lg font-semibold text-[#0b2740] hover:bg-[#ffdc94] hover:text-[#1b1304] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2"
                  >
                    {term}
                  </Link>
                </li>
              ))}
            </ul>

            <h2 className="mb-5 mt-12 text-xl font-bold">
              {resultT("startTitle")}
            </h2>
            <QuickLinks locale={locale} />
          </>
        )}
      </Section>
    </main>
  );
}

function FilterLink({
  query,
  type,
  isActive,
  children,
}: Readonly<{
  query: string;
  type?: SearchResultType;
  isActive: boolean;
  children: React.ReactNode;
}>) {
  return (
    <Link
      href={{
        pathname: "/search",
        query: type ? { q: query, type } : { q: query },
      }}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "inline-flex min-h-11 items-center rounded-full border px-5 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2",
        isActive
          ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
          : "border-[var(--gray-400)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
      )}
    >
      {children}
    </Link>
  );
}

/**
 * Looks for the whole phrase first. If nothing contains it, falls back to its
 * separate words and puts the pages that match the most words on top.
 */
async function search(
  query: string,
  locale: Locale
): Promise<{ results: readonly GlobalSearchResult[]; isPartial: boolean }> {
  const find = (text: string) =>
    searchGlobalContent({ query: text, locale, limit: 160 });

  const exact = await find(query);
  const words = [...new Set(query.split(/\s+/))].filter(
    (word) => word.length > 2
  );

  if (exact.length > 0 || words.length < 2) {
    return { results: exact, isPartial: false };
  }

  const matches = new Map<string, { result: GlobalSearchResult; hits: number }>();

  for (const found of await Promise.all(words.map(find))) {
    for (const result of found) {
      const entry = matches.get(result.href);

      matches.set(result.href, { result, hits: (entry?.hits ?? 0) + 1 });
    }
  }

  const ranked = [...matches.values()].sort((a, b) => b.hits - a.hits);

  return {
    results: ranked.slice(0, 20).map((entry) => entry.result),
    isPartial: ranked.length > 0,
  };
}

function single(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value) ?? "";
}
