import {
  majorFits,
  sectorSlugs,
  type SectorSlug,
} from "@/content/industries/comparison";
import type { Locale } from "@/types/common";

const width = 460;
const rowHeight = 66;
const sectorHeight = 112;
const sectorGap = 30;

const tones: Readonly<Record<SectorSlug, { fill: string; ink: string }>> = {
  technology: { fill: "#cfe5f6", ink: "#0b2740" },
  energy: { fill: "#ffdc94", ink: "#1b1304" },
  finance: { fill: "#c5e8d5", ink: "#0c2b1d" },
};

interface DegreeMapProps {
  locale: Locale;
  sectorNames: Readonly<Record<SectorSlug, string>>;
}

/**
 * Six degrees joined to the sectors that commonly hire them. The table under
 * the hero holds the same information in words.
 */
export function DegreeMap({ locale, sectorNames }: Readonly<DegreeMapProps>) {
  const isArabic = locale === "ar";
  // Positions mirror for Arabic while the words stay readable.
  const at = (x: number) => (isArabic ? width - x : x);
  const majorY = (index: number) => index * rowHeight + 27;
  const sectorY = (index: number) =>
    index * (sectorHeight + sectorGap) + sectorHeight / 2;

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${width} 396`}
      fill="none"
      className="mx-auto h-auto w-full max-w-xl"
    >
      {majorFits.map((item, row) => {
        const used = sectorSlugs.filter((slug) => item.fits[slug]);

        return used.map((slug, order) => {
          const from = majorY(row) + (order - (used.length - 1) / 2) * 12;
          const to = sectorY(sectorSlugs.indexOf(slug)) + (row - 2.5) * 14;

          return (
            <path
              key={`${item.short.en}-${slug}`}
              d={`M${at(184)} ${from} C ${at(245)} ${from} ${at(255)} ${to} ${at(318)} ${to}`}
              stroke={tones[slug].fill}
              strokeWidth="5"
              strokeLinecap="round"
            />
          );
        });
      })}

      {majorFits.map((item, row) => (
        <g key={item.short.en}>
          <rect
            x={Math.min(at(0), at(184))}
            y={majorY(row) - 25}
            width="184"
            height="50"
            rx="16"
            fill="#fff"
          />
          <text
            x={at(92)}
            y={majorY(row)}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="19.5"
            fontWeight="600"
            fill="#14283c"
          >
            {item.short[locale]}
          </text>
        </g>
      ))}

      {sectorSlugs.map((slug, index) => (
        <g key={slug}>
          <rect
            x={Math.min(at(318), at(460))}
            y={sectorY(index) - sectorHeight / 2}
            width="142"
            height={sectorHeight}
            rx="26"
            fill={tones[slug].fill}
          />
          <text
            x={at(389)}
            y={sectorY(index)}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="23"
            fontWeight="700"
            fill={tones[slug].ink}
          >
            {sectorNames[slug]}
          </text>
        </g>
      ))}
    </svg>
  );
}
