export type SearchResultType =
  | "career-path"
  | "career-tool"
  | "solution"
  | "resource"
  | "industry"
  | "city"
  | "company"
  | "university";

export interface GlobalSearchResult {
  id: string;
  slug: string;
  type: SearchResultType;

  title: string;
  description: string;
  category?: string;

  href: string;
}
