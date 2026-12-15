import type { CityPlace } from "@/content/cities/city-place";
import { dammamPlace } from "@/content/cities/dammam";
import { jeddahPlace } from "@/content/cities/jeddah";
import { riyadhPlace } from "@/content/cities/riyadh";

/** Page-only content by city slug. */
export const cityPlaces: Partial<Record<string, CityPlace>> = {
  riyadh: riyadhPlace,
  jeddah: jeddahPlace,
  dammam: dammamPlace,
};
