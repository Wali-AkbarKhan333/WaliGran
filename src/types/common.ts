export type Locale = "ar" | "en";

export interface LocalizedText {
  ar: string;
  en: string;
}

export interface LocalizedStringList {
  ar: readonly string[];
  en: readonly string[];
}

export type PublicationStatus =
  | "draft"
  | "review"
  | "published"
  | "archived";

export interface SeoFields {
  title: LocalizedText;
  description: LocalizedText;
  keywords?: LocalizedStringList;
}

export interface EntityReference {
  id: string;
  slug: string;
  name: LocalizedText;
}