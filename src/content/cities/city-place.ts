import type { LocalizedText } from "@/types/common";

/** Longitude then latitude, in degrees. */
export type Position = readonly [longitude: number, latitude: number];

/** A named work area: one numbered dot on the map and one row below it. */
export interface WorkArea {
  name: LocalizedText;
  position: Position;
  /** Side of the dot the map label sits on. Maps are never mirrored. */
  labelSide: "left" | "right";
  /** Shorter name for the map when the full one is long. */
  mapLabel?: LocalizedText;
  /** What is there. */
  work: LocalizedText;
  /** Who should look there first. */
  fit: LocalizedText;
}

export interface CityMap {
  /** West, south, east, north. */
  bounds: readonly [number, number, number, number];
  /** Simplified sea area as a closed shape. Empty for inland cities. */
  sea: readonly Position[];
  seaLabel?: { text: LocalizedText; position: Position };
  /** Simplified rail or metro line. */
  line: { points: readonly Position[]; label: LocalizedText };
  alt: LocalizedText;
}

/** What the city page shows beyond the shared City entity. */
export interface CityPlace {
  map: CityMap;
  areasTitle: LocalizedText;
  areasIntro: LocalizedText;
  areas: readonly WorkArea[];
  relatedTitle: LocalizedText;
  related: readonly {
    href: string;
    title: LocalizedText;
    description: LocalizedText;
  }[];
  cta: { title: LocalizedText; description: LocalizedText };
  whatsappMessage: LocalizedText;
}
