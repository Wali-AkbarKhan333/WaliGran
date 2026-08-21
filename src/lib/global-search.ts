import {
  careerPathRepository,
  careerToolRepository,
  cityRepository,
  companyRepository,
  industryRepository,
  resourceRepository,
  solutionRepository,
  universityRepository,
} from "@/data/repositories";
import type { Locale } from "@/types/common";
import type {
  GlobalSearchResult,
  SearchResultType,
} from "@/types/search";

export interface GlobalSearchOptions {
  query: string;
  locale: Locale;
  type?: SearchResultType | "all";
  limit?: number;
}

export async function searchGlobalContent({
  query,
  locale,
  type = "all",
  limit = 40,
}: GlobalSearchOptions): Promise<
  readonly GlobalSearchResult[]
> {
  const normalizedQuery = query.trim();

  if (normalizedQuery.length < 2) {
    return [];
  }

  const perTypeLimit = Math.max(
    1,
    Math.ceil(limit / 8)
  );

  const [
    careerPaths,
    careerTools,
    solutions,
    resources,
    industries,
    cities,
    companies,
    universities,
  ] = await Promise.all([
    shouldSearch(type, "career-path")
      ? careerPathRepository.getAll({
          search: normalizedQuery,
          limit: perTypeLimit,
        })
      : Promise.resolve([]),

    shouldSearch(type, "career-tool")
      ? careerToolRepository.getAll({
          search: normalizedQuery,
          limit: perTypeLimit,
        })
      : Promise.resolve([]),

    shouldSearch(type, "solution")
      ? solutionRepository.getAll({
          search: normalizedQuery,
          limit: perTypeLimit,
        })
      : Promise.resolve([]),

    shouldSearch(type, "resource")
      ? resourceRepository.getAll({
          search: normalizedQuery,
          limit: perTypeLimit,
        })
      : Promise.resolve([]),

    shouldSearch(type, "industry")
      ? industryRepository.getAll({
          search: normalizedQuery,
          limit: perTypeLimit,
        })
      : Promise.resolve([]),

    shouldSearch(type, "city")
      ? cityRepository.getAll({
          search: normalizedQuery,
          limit: perTypeLimit,
        })
      : Promise.resolve([]),

    shouldSearch(type, "company")
      ? companyRepository.getAll({
          search: normalizedQuery,
          limit: perTypeLimit,
        })
      : Promise.resolve([]),

    shouldSearch(type, "university")
      ? universityRepository.getAll({
          search: normalizedQuery,
          limit: perTypeLimit,
        })
      : Promise.resolve([]),
  ]);

  const results: GlobalSearchResult[] = [
    ...careerPaths.map((item) => ({
      id: item.id,
      slug: item.slug,
      type: "career-path" as const,
      title: item.title[locale],
      description: item.summary[locale],
      category:
        item.careerFamily.name[locale],
      href: `/${locale}/career-paths/${item.slug}`,
    })),

    ...careerTools.map((item) => ({
      id: item.id,
      slug: item.slug,
      type: "career-tool" as const,
      title: item.name[locale],
      description: item.summary[locale],
      category:
        item.categoryLabel[locale],
      href: `/${locale}/tools/${item.slug}`,
    })),

    ...solutions.map((item) => ({
      id: item.id,
      slug: item.slug,
      type: "solution" as const,
      title: item.title[locale],
      description: item.summary[locale],
      category:
        item.categoryLabel[locale],
      href: `/${locale}/solutions/${item.slug}`,
    })),

    ...resources.map((item) => ({
      id: item.id,
      slug: item.slug,
      type: "resource" as const,
      title: item.title[locale],
      description: item.summary[locale],
      category:
        item.categoryLabel[locale],
      href: `/${locale}/resources/${item.slug}`,
    })),

    ...industries.map((item) => ({
      id: item.id,
      slug: item.slug,
      type: "industry" as const,
      title: item.title[locale],
      description: item.summary[locale],
      category:
        item.categoryLabel[locale],
      href: `/${locale}/industries/${item.slug}`,
    })),

    ...cities.map((item) => ({
      id: item.id,
      slug: item.slug,
      type: "city" as const,
      title: item.title[locale],
      description: item.summary[locale],
      category:
        item.regionLabel[locale],
      href: `/${locale}/cities/${item.slug}`,
    })),

    ...companies.map((item) => ({
      id: item.id,
      slug: item.slug,
      type: "company" as const,
      title: item.name[locale],
      description: item.summary[locale],
      category:
        item.categoryLabel[locale],
      href: `/${locale}/companies/${item.slug}`,
    })),

    ...universities.map((item) => ({
      id: item.id,
      slug: item.slug,
      type: "university" as const,
      title: item.name[locale],
      description: item.summary[locale],
      category:
        item.categoryLabel[locale],
      href: `/${locale}/universities/${item.slug}`,
    })),
  ];

  return results
    .filter(
      (item) =>
        item.title.trim().length > 0 &&
        item.description.trim().length > 0
    )
    .sort((first, second) =>
      compareResults(
        first,
        second,
        normalizedQuery
      )
    )
    .slice(0, limit);
}

function shouldSearch(
  selectedType: SearchResultType | "all",
  resultType: SearchResultType
): boolean {
  return (
    selectedType === "all" ||
    selectedType === resultType
  );
}

function compareResults(
  first: GlobalSearchResult,
  second: GlobalSearchResult,
  query: string
): number {
  return (
    calculateRelevance(second, query) -
    calculateRelevance(first, query)
  );
}

function calculateRelevance(
  result: GlobalSearchResult,
  query: string
): number {
  const normalizedQuery =
    query.toLowerCase();

  const title =
    result.title.toLowerCase();

  const description =
    result.description.toLowerCase();

  const category =
    result.category?.toLowerCase() ?? "";

  let score = 0;

  if (title === normalizedQuery) {
    score += 100;
  }

  if (title.startsWith(normalizedQuery)) {
    score += 60;
  }

  if (title.includes(normalizedQuery)) {
    score += 40;
  }

  if (
    category.includes(normalizedQuery)
  ) {
    score += 20;
  }

  if (
    description.includes(normalizedQuery)
  ) {
    score += 10;
  }

  return score;
}
