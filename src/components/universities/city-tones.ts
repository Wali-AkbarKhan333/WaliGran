/** One panel colour per city, shared by the listing and the detail pages. */
const tones: Record<string, string> = {
  "city-jeddah": "bg-[#cfe5f6] text-[#0b2740]",
  "city-riyadh": "bg-[#ffdc94] text-[#1b1304]",
  "city-dammam": "bg-[#c5e8d5] text-[#0c2b1d]",
};

export function getCityTone(cityId: string): string {
  return tones[cityId] ?? "bg-[var(--background-sand)] text-[#1b1304]";
}

export const underlinedLink =
  "inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-xs)] font-semibold underline decoration-current/30 underline-offset-[6px] hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current";
