import type { LocalizedText } from "@/types/common";

/** One stop on the route a payment, a unit of power or a tap takes. */
export interface TrailStop {
  title: LocalizedText;
  what: LocalizedText;
  roles: LocalizedText;
}

export interface RelatedLink {
  href: string;
  title: LocalizedText;
  description: LocalizedText;
}

/** Everything on an industry page beyond the shared entity fields. */
export interface IndustryDetails {
  heading: LocalizedText;
  intro: LocalizedText;
  trailTitle: LocalizedText;
  trailNote: LocalizedText;
  /** Five stops, numbered to match the hero drawing. */
  trail: readonly TrailStop[];
  related: readonly RelatedLink[];
  ctaTitle: LocalizedText;
  ctaDescription: LocalizedText;
  whatsapp: LocalizedText;
}
