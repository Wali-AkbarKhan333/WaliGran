import type { Position } from "@/content/cities/city-place";

export const MAP_WIDTH = 480;

const KM_PER_DEGREE = 111.2;

/** Equal-scale projection: good enough for a region, and north stays up. */
export function createProjection([west, south, east, north]: readonly [
  number,
  number,
  number,
  number,
]) {
  const squeeze = Math.cos((((south + north) / 2) * Math.PI) / 180);
  const scale = MAP_WIDTH / ((east - west) * squeeze);
  const round = (value: number) => Math.round(value * 10) / 10;

  const project = ([longitude, latitude]: Position) =>
    [
      round((longitude - west) * squeeze * scale),
      round((north - latitude) * scale),
    ] as const;

  return {
    height: round((north - south) * scale),
    project,
    path: (points: readonly Position[]) =>
      points
        .map((point, index) => `${index ? "L" : "M"}${project(point).join(" ")}`)
        .join(" "),
    pixelsPerKm: scale / KM_PER_DEGREE,
  };
}
