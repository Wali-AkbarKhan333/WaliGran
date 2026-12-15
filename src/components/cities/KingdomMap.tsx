import {
  createProjection,
  MAP_WIDTH,
} from "@/components/cities/map-projection";
import type { Position } from "@/content/cities/city-place";
import type { Locale, LocalizedText } from "@/types/common";

/*
 * Heavily simplified silhouette, used only to place the three cities.
 * It is not a border map.
 */
const outline: readonly Position[] = [
  [42.78, 16.35],
  [42.35, 17.08],
  [41.75, 17.83],
  [41.22, 18.67],
  [40.94, 19.49],
  [40.25, 20.17],
  [39.14, 21.29],
  [39.02, 21.99],
  [39.07, 22.58],
  [38.49, 23.69],
  [37.48, 24.29],
  [37.15, 24.86],
  [36.64, 25.83],
  [35.64, 27.38],
  [35.13, 28.06],
  [34.63, 28.06],
  [34.96, 29.36],
  [36.07, 29.2],
  [37.5, 30.0],
  [38.0, 30.51],
  [37.0, 31.51],
  [39.0, 32.01],
  [40.4, 31.89],
  [41.89, 31.19],
  [44.71, 29.18],
  [46.57, 29.1],
  [47.46, 29.0],
  [47.71, 28.53],
  [48.42, 28.55],
  [48.81, 27.69],
  [49.47, 27.11],
  [50.15, 26.69],
  [50.21, 26.28],
  [50.11, 25.94],
  [50.53, 25.33],
  [50.81, 24.75],
  [51.39, 24.63],
  [51.62, 24.01],
  [52.0, 23.0],
  [55.01, 22.5],
  [55.67, 22.0],
  [55.0, 20.0],
  [52.0, 19.0],
  [49.12, 18.62],
  [47.47, 17.12],
  [45.4, 17.33],
  [43.38, 17.58],
];

const cities: readonly {
  name: LocalizedText;
  position: Position;
  side: "left" | "right";
  color: string;
}[] = [
  {
    name: { en: "Riyadh", ar: "الرياض" },
    position: [46.71, 24.63],
    side: "right",
    color: "#ffdc94",
  },
  {
    name: { en: "Jeddah", ar: "جدة" },
    position: [39.19, 21.49],
    side: "right",
    color: "#cfe5f6",
  },
  {
    name: { en: "Dammam", ar: "الدمام" },
    position: [50.1, 26.43],
    side: "left",
    color: "#c5e8d5",
  },
];

interface KingdomMapProps {
  locale: Locale;
  label: string;
  note: string;
}

/** The three guide cities on a simplified outline of the Kingdom. */
export function KingdomMap({ locale, label, note }: Readonly<KingdomMapProps>) {
  const { height, path, project } = createProjection([34.2, 15.9, 56, 32.5]);

  return (
    <figure className="mx-auto w-full max-w-lg">
      <svg
        role="img"
        aria-label={label}
        viewBox={`0 0 ${MAP_WIDTH} ${height}`}
        className="h-auto w-full"
        style={{ direction: "ltr" }}
      >
        <path
          d={`${path(outline)} Z`}
          fill="#0f4c81"
          stroke="#0f4c81"
          strokeWidth="10"
          strokeLinejoin="round"
        />

        {cities.map((city) => {
          const [x, y] = project(city.position);
          const isRight = city.side === "right";

          return (
            <g key={city.name.en}>
              <circle cx={x} cy={y} r="24" fill={city.color} opacity="0.25" />
              <circle cx={x} cy={y} r="12" fill={city.color} />
              <text
                x={isRight ? x + 32 : x - 32}
                y={y + 9}
                textAnchor={isRight ? "start" : "end"}
                fontSize="26"
                fontWeight="700"
                fill="#fff"
              >
                {city.name[locale]}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="text-base text-[#a9c6e0]">{note}</figcaption>
    </figure>
  );
}
