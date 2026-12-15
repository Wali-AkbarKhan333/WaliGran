import {
  createProjection,
  MAP_WIDTH,
} from "@/components/cities/map-projection";
import type { CityPlace } from "@/content/cities/city-place";
import type { Locale } from "@/types/common";

interface CityMapFigureProps {
  locale: Locale;
  place: CityPlace;
  note: string;
}

/** Work areas of one city at their real relative positions. Never mirrored. */
export function CityMapFigure({
  locale,
  place,
  note,
}: Readonly<CityMapFigureProps>) {
  const { map, areas } = place;
  const { height, path, pixelsPerKm, project } = createProjection(map.bounds);
  const scaleKm = pixelsPerKm > 4 ? 10 : 20;
  const scaleWidth = scaleKm * pixelsPerKm;

  return (
    <figure className="mx-auto w-full max-w-lg">
      <svg
        role="img"
        aria-label={map.alt[locale]}
        viewBox={`0 0 ${MAP_WIDTH} ${height}`}
        className="h-auto w-full rounded-[2rem] bg-[#f4ead8]"
        style={{ direction: "ltr" }}
        fontSize="21"
        fill="#0a2a48"
      >
        {map.sea.length > 0 ? (
          <path d={`${path(map.sea)} Z`} fill="#a9cfea" />
        ) : null}

        <path
          d={path(map.line.points)}
          fill="none"
          stroke="#0f4c81"
          strokeWidth="4"
          strokeLinejoin="round"
          strokeLinecap="round"
          strokeDasharray="1 9"
        />

        {map.seaLabel ? (
          <text
            x={project(map.seaLabel.position)[0]}
            y={project(map.seaLabel.position)[1]}
            textAnchor="middle"
            fill="#0f4c81"
          >
            {map.seaLabel.text[locale]}
          </text>
        ) : null}

        {areas.map((area, index) => {
          const [x, y] = project(area.position);
          const isRight = area.labelSide === "right";

          return (
            <g key={area.name.en}>
              <circle
                cx={x}
                cy={y}
                r="15"
                fill="#f59e0b"
                stroke="#0a2a48"
                strokeWidth="2.5"
              />
              <text
                x={x}
                y={y + 6.5}
                textAnchor="middle"
                fontSize="18"
                fontWeight="700"
                fill="#1b1304"
              >
                {index + 1}
              </text>
              <text
                x={isRight ? x + 23 : x - 23}
                y={y + 7}
                textAnchor={isRight ? "start" : "end"}
                fontWeight="700"
              >
                {(area.mapLabel ?? area.name)[locale]}
              </text>
            </g>
          );
        })}

        <g transform={`translate(28 ${height - 22})`}>
          <path
            d={`M0 -7 V0 H${scaleWidth} V-7`}
            fill="none"
            stroke="#0a2a48"
            strokeWidth="2.5"
          />
          <text x={scaleWidth / 2} y="-9" textAnchor="middle" fontSize="20">
            {`${scaleKm} ${locale === "ar" ? "كم" : "km"}`}
          </text>
        </g>
      </svg>

      <figcaption className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-base text-[#d5e5f3]">
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className="w-8 border-t-4 border-dotted border-[#a9cfea]"
          />
          {map.line.label[locale]}
        </span>
        <span>{note}</span>
      </figcaption>
    </figure>
  );
}
