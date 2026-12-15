/*
 * Decorative, text-free illustrations for the homepage service panels.
 * Movement is CSS only (see "Service panel illustrations" in globals.css)
 * and stops for visitors who prefer reduced motion.
 */

const svgProps = {
  "aria-hidden": true,
  viewBox: "0 0 400 300",
  className: "h-auto w-full",
  fill: "none",
} as const;

/** Applications: one CV sent to several employers, each confirmed. */
export function ApplicationsIllustration() {
  const routes = [
    "M150 130 C 200 130 200 62 246 62",
    "M150 150 H 246",
    "M150 170 C 200 170 200 238 246 238",
  ];

  return (
    <svg {...svgProps}>
      <g stroke="#fff" strokeOpacity="0.35" strokeWidth="3">
        {routes.map((route) => (
          <path key={route} d={route} />
        ))}
      </g>
      <g stroke="#f59e0b" strokeWidth="6" strokeLinecap="round">
        {routes.map((route, index) => (
          <path
            key={route}
            className={`flow-line flow-line-${index + 1}`}
            d={route}
          />
        ))}
      </g>

      <rect x="22" y="66" width="128" height="168" rx="12" fill="#fff" />
      <circle cx="50" cy="96" r="14" fill="#f59e0b" />
      <rect x="74" y="86" width="58" height="9" rx="4.5" fill="#14283c" />
      <rect x="74" y="101" width="40" height="6" rx="3" fill="#8db5d3" />
      {[128, 144, 160, 184, 200].map((y, index) => (
        <rect
          key={y}
          x="38"
          y={y}
          width={[92, 78, 60, 88, 52][index]}
          height="6"
          rx="3"
          fill="#c8dbea"
        />
      ))}

      {[62, 150, 238].map((y, index) => (
        <g key={y}>
          <rect x="246" y={y - 34} width="128" height="68" rx="12" fill={index === 1 ? "#a9d0f0" : "#fff"} />
          <path
            d={`M262 ${y + 18} V ${y - 14} H 290 V ${y + 18} Z`}
            fill="#0f4c81"
          />
          <path
            d={`M269 ${y - 5} h 5 M278 ${y - 5} h 5 M269 ${y + 5} h 5 M278 ${y + 5} h 5`}
            stroke="#fff"
            strokeWidth="4"
          />
          <rect x="300" y={y - 10} width="34" height="7" rx="3.5" fill="#14283c" />
          <rect x="300" y={y + 4} width="24" height="6" rx="3" fill="#7fa3bf" />
          <g className={`review-tick review-tick-${index + 1}`}>
            <circle cx="354" cy={y} r="12" fill="#2f855a" />
            <path
              d={`M348 ${y} l 4 5 l 8 -9`}
              stroke="#fff"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </g>
      ))}
    </svg>
  );
}

/** Profile: a professional profile whose sections are improved one by one. */
export function ProfileIllustration() {
  return (
    <svg {...svgProps}>
      <rect x="66" y="26" width="268" height="250" rx="16" fill="#fff" />
      <path d="M66 42 a16 16 0 0 1 16 -16 H 318 a16 16 0 0 1 16 16 V 92 H 66 Z" fill="#0f4c81" />
      <path d="M220 92 L 268 48 L 334 92 Z" fill="#2f78b7" />

      <circle cx="122" cy="98" r="36" fill="#fff" />
      <circle cx="122" cy="98" r="29" fill="#ffdc94" />
      <circle cx="122" cy="90" r="11" fill="#14283c" />
      <path d="M102 118 a20 18 0 0 1 40 0 Z" fill="#14283c" />
      <path
        className="route-draw"
        pathLength="1"
        d="M122 64 a34 34 0 1 1 -0.1 0"
        stroke="#2f855a"
        strokeWidth="6"
        strokeLinecap="round"
      />

      <rect x="90" y="148" width="128" height="12" rx="6" fill="#14283c" />
      <rect x="90" y="168" width="170" height="8" rx="4" fill="#8aa5bb" />
      <rect x="90" y="196" width="150" height="8" rx="4" fill="#c8d7e3" />
      <rect x="90" y="211" width="118" height="8" rx="4" fill="#c8d7e3" />
      <rect x="90" y="236" width="56" height="20" rx="10" fill="#cfe5f6" />
      <rect x="154" y="236" width="72" height="20" rx="10" fill="#cfe5f6" />

      {[162, 207, 246].map((y, index) => (
        <g key={y} className={`review-tick review-tick-${index + 1}`}>
          <circle cx="300" cy={y} r="14" fill="#2f855a" />
          <path
            d={`M293 ${y} l 5 6 l 9 -11`}
            stroke="#fff"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ))}
    </svg>
  );
}

/** Interview: a question, an answer, and the feedback on it. */
export function InterviewIllustration() {
  return (
    <svg {...svgProps}>
      <path d="M44 44 h 190 a14 14 0 0 1 14 14 v 52 a14 14 0 0 1 -14 14 H 92 l -26 24 v -24 H 44 a14 14 0 0 1 -14 -14 V 58 a14 14 0 0 1 14 -14 Z" fill="#fff" />
      <rect x="52" y="66" width="150" height="10" rx="5" fill="#14283c" />
      <rect x="52" y="88" width="104" height="10" rx="5" fill="#9db4c6" />

      <path d="M166 160 h 190 a14 14 0 0 1 14 14 v 58 a14 14 0 0 1 -14 14 h -22 v 24 l -26 -24 H 166 a14 14 0 0 1 -14 -14 v -58 a14 14 0 0 1 14 -14 Z" fill="#1f6b48" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((bar) => (
        <rect
          key={bar}
          className={`voice-bar voice-bar-${(bar % 3) + 1}`}
          x={178 + bar * 14}
          y="183"
          width="7"
          height="40"
          rx="3.5"
          fill="#fff"
        />
      ))}
      <g className="review-tick review-tick-4">
        <circle cx="338" cy="203" r="16" fill="#f59e0b" />
        <path
          d="M330 203 l 6 7 l 11 -13"
          stroke="#1b1304"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

/** Direction: several routes, one of them chosen. */
export function DirectionIllustration() {
  const route = "M44 238 C 120 238 120 150 190 150 S 270 70 346 70";

  return (
    <svg {...svgProps}>
      <g stroke="#8db5d3" strokeWidth="6" strokeLinecap="round" strokeDasharray="2 14">
        <path d="M190 150 C 250 150 270 150 346 154" />
        <path d="M190 150 C 250 150 260 232 346 236" />
      </g>
      <circle cx="346" cy="154" r="14" fill="#fff" stroke="#8db5d3" strokeWidth="5" />
      <circle cx="346" cy="236" r="14" fill="#fff" stroke="#8db5d3" strokeWidth="5" />

      <path className="route-draw" pathLength="1" d={route} stroke="#0f4c81" strokeWidth="8" strokeLinecap="round" />
      <circle cx="44" cy="238" r="13" fill="#0f4c81" />
      <circle cx="190" cy="150" r="13" fill="#0f4c81" />
      <path d="M346 70 V 22 L 384 36 L 346 50" fill="#f59e0b" stroke="#14283c" strokeWidth="5" strokeLinejoin="round" />
      <circle cx="346" cy="70" r="13" fill="#14283c" />
      <circle
        className="route-traveller"
        r="11"
        fill="#f59e0b"
        stroke="#fff"
        strokeWidth="4"
        style={{ offsetPath: `path("${route}")` }}
      />
    </svg>
  );
}
