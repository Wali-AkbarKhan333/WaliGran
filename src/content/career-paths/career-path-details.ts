import type {
  FaqItem,
  ContentSection,
  LocalizedText,
  SourceLink,
} from "@/types/common";

/** One moment in an example working day. */
export interface WorkdayMoment {
  time: LocalizedText;
  task: LocalizedText;
}

/** One stage of the learning plan, ending in something finished. */
export interface LearningStage {
  title: LocalizedText;
  learn: LocalizedText;
  build: LocalizedText;
  ready: LocalizedText;
}

export interface RelatedLink {
  href: string;
  title: LocalizedText;
  description: LocalizedText;
}

/** Everything on a career path page beyond the shared entity fields. */
export interface CareerPathDetails {
  heading: LocalizedText;
  intro: LocalizedText;
  workdayTitle: LocalizedText;
  workdayNote: LocalizedText;
  workday: readonly WorkdayMoment[];
  planTitle: LocalizedText;
  planNote: LocalizedText;
  stages: readonly LearningStage[];
  guide: readonly ContentSection[];
  faqs: readonly FaqItem[];
  sources: readonly SourceLink[];
  related: readonly RelatedLink[];
  ctaTitle: LocalizedText;
  ctaDescription: LocalizedText;
  whatsapp: LocalizedText;
}
