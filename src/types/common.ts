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

/** One building block inside a content section. Rendered by GuideSections. */
export type ContentBlock =
  | { type: "paragraph"; text: LocalizedText }
  | { type: "list"; items: LocalizedStringList }
  | { type: "steps"; items: LocalizedStringList }
  | {
      type: "table";
      caption: LocalizedText;
      head: LocalizedStringList;
      rows: readonly LocalizedStringList[];
    }
  /** A weak line next to a stronger version of it. */
  | { type: "compare"; before: LocalizedText; after: LocalizedText }
  | { type: "note"; text: LocalizedText }
  | {
      type: "links";
      items: readonly { href: string; label: LocalizedText }[];
    };

export interface ContentSection {
  /** Used as the anchor, so keep it unique on the page. */
  id: string;
  heading: LocalizedText;
  blocks: readonly ContentBlock[];
}

export interface FaqItem {
  question: LocalizedText;
  answer: LocalizedText;
}

export interface SourceLink {
  label: LocalizedText;
  url: string;
}

/** In-depth content any published entity can carry. */
export interface GuideContent {
  guide?: readonly ContentSection[];
  faqs?: readonly FaqItem[];
  sources?: readonly SourceLink[];
}
