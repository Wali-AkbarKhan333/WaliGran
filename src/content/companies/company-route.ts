import type { LocalizedStringList, LocalizedText } from "@/types/common";

/** One way in: who you are, and the employer's programme or route for you. */
export interface CompanyDoor {
  who: LocalizedText;
  route: LocalizedText;
}

/** A named selection route and its stops, in order. */
export interface SelectionLine {
  name: LocalizedText;
  stops: LocalizedStringList;
}

/** What the company page shows beyond the shared Company entity. */
export interface CompanyRoute {
  title: LocalizedText;
  intro: LocalizedText;
  /** The employer's own application site. */
  portal: { url: string; display: string };
  doorsTitle: LocalizedText;
  doors: readonly CompanyDoor[];
  independence: LocalizedText;
  stagesTitle: LocalizedText;
  stagesIntro: LocalizedText;
  lines: readonly SelectionLine[];
  stagesNote: LocalizedText;
  relatedTitle: LocalizedText;
  related: readonly {
    href: string;
    title: LocalizedText;
    description: LocalizedText;
  }[];
  cta: { title: LocalizedText; description: LocalizedText };
  whatsappMessage: LocalizedText;
  /** One row of the comparison on the companies list page. */
  compare: {
    field: LocalizedText;
    student: LocalizedText;
    graduate: LocalizedText;
    grades: LocalizedText;
    places: LocalizedText;
  };
}
