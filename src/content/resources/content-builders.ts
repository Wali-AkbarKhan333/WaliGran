import type {
  ContentBlock,
  ContentSection,
  FaqItem,
  LocalizedText,
  SourceLink,
} from "@/types/common";
import type { Resource, ResourceCategory, ResourceFormat } from "@/types/resource";

/** Short builders so articles read as text. English always comes first. */
export const t = (en: string, ar: string): LocalizedText => ({ en, ar });

export const p = (en: string, ar: string): ContentBlock => ({
  type: "paragraph",
  text: { en, ar },
});

export const note = (en: string, ar: string): ContentBlock => ({
  type: "note",
  text: { en, ar },
});

export const list = (
  en: readonly string[],
  ar: readonly string[]
): ContentBlock => ({ type: "list", items: { en, ar } });

export const steps = (
  en: readonly string[],
  ar: readonly string[]
): ContentBlock => ({ type: "steps", items: { en, ar } });

export const compare = (
  before: LocalizedText,
  after: LocalizedText
): ContentBlock => ({ type: "compare", before, after });

export const links = (
  ...items: readonly (readonly [href: string, en: string, ar: string])[]
): ContentBlock => ({
  type: "links",
  items: items.map(([href, en, ar]) => ({ href, label: { en, ar } })),
});

export const table = (
  caption: LocalizedText,
  head: readonly [en: readonly string[], ar: readonly string[]],
  ...rows: readonly (readonly [en: readonly string[], ar: readonly string[]])[]
): ContentBlock => ({
  type: "table",
  caption,
  head: { en: head[0], ar: head[1] },
  rows: rows.map(([en, ar]) => ({ en, ar })),
});

export const section = (
  id: string,
  en: string,
  ar: string,
  ...blocks: readonly ContentBlock[]
): ContentSection => ({ id, heading: { en, ar }, blocks });

export const faq = (
  question: LocalizedText,
  answer: LocalizedText
): FaqItem => ({ question, answer });

export const source = (url: string, en: string, ar: string): SourceLink => ({
  url,
  label: { en, ar },
});

const categoryLabels: Partial<Record<ResourceCategory, LocalizedText>> = {
  "cv-and-applications": t("CV and applications", "السيرة الذاتية والتقديم"),
  interviews: t("Interviews", "المقابلات"),
  "professional-branding": t("LinkedIn profile", "ملف لينكدإن"),
  "job-search": t("Job search", "البحث عن عمل"),
  "career-planning": t("First experience", "الخبرة الأولى"),
};

const formatLabels: Partial<Record<ResourceFormat, LocalizedText>> = {
  article: t("Article", "مقال"),
  guide: t("Guide", "دليل"),
};

function blockText(block: ContentBlock, locale: "en" | "ar"): string {
  switch (block.type) {
    case "paragraph":
    case "note":
      return block.text[locale];
    case "list":
    case "steps":
      return block.items[locale].join(" ");
    case "table":
      return [block.head, ...block.rows]
        .flatMap((row) => row[locale])
        .join(" ");
    case "compare":
      return `${block.before[locale]} ${block.after[locale]}`;
    case "links":
      return block.items.map((item) => item.label[locale]).join(" ");
  }
}

type ArticleInput = Omit<
  Resource,
  | "status"
  | "sections"
  | "guide"
  | "author"
  | "categoryLabel"
  | "formatLabel"
  | "readingTimeMinutes"
  | "industryIds"
  | "reviewedAt"
> & { guide: readonly ContentSection[]; reviewedAt?: string };

/** Average adult reading speed for this kind of text. */
const WORDS_PER_MINUTE = 200;

/**
 * Completes an article. Reading time and the plain `sections` that site search
 * reads are both worked out from the guide, so they cannot drift from it.
 */
export function article(input: ArticleInput): Resource {
  const sections = input.guide.map(({ id, heading, blocks }) => ({
    id,
    heading,
    content: t(
      blocks.map((block) => blockText(block, "en")).join(" "),
      blocks.map((block) => blockText(block, "ar")).join(" ")
    ),
  }));

  const words = (locale: "en" | "ar") =>
    [
      input.introduction[locale],
      ...input.keyTakeaways[locale],
      ...sections.map((item) => `${item.heading[locale]} ${item.content[locale]}`),
      ...(input.faqs ?? []).map(
        (item) => `${item.question[locale]} ${item.answer[locale]}`
      ),
    ]
      .join(" ")
      .split(/\s+/).length;

  return {
    ...input,
    status: "published",
    categoryLabel: categoryLabels[input.category] ?? t("Guide", "دليل"),
    formatLabel: formatLabels[input.format] ?? t("Guide", "دليل"),
    sections,
    author: {
      id: "author-waligran-editorial",
      name: t("Wali Gran Editorial Team", "فريق تحرير واليجران"),
      role: t("Career Content Team", "فريق المحتوى المهني"),
    },
    readingTimeMinutes: Math.ceil(
      Math.max(words("en"), words("ar")) / WORDS_PER_MINUTE
    ),
    industryIds: [],
    reviewedAt: input.reviewedAt ?? input.publishedAt,
  };
}
