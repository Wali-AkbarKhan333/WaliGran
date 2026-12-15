import type { ReactNode } from "react";

import type { Locale } from "@/types/common";

/*
 * Hero drawings. Each follows one thing through its sector, and the five
 * numbers match the five stops listed below the hero. Drawings mirror in
 * Arabic, numbers do not.
 */

interface SceneProps {
  locale: Locale;
}

const ink = "#14283c";

function Scene({
  viewBox,
  children,
}: Readonly<{ viewBox: string; children: ReactNode }>) {
  return (
    <svg
      aria-hidden="true"
      viewBox={viewBox}
      fill="none"
      className="mx-auto h-auto w-full max-w-xl rtl:-scale-x-100"
    >
      {children}
    </svg>
  );
}

function Stop({
  x,
  y,
  number,
  locale,
}: Readonly<{ x: number; y: number; number: number; locale: Locale }>) {
  return (
    <g transform={`translate(${x} ${y}) scale(${locale === "ar" ? -1 : 1} 1)`}>
      <circle r="17" fill="#f59e0b" stroke="#0a2a48" strokeWidth="4" />
      <text
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="18"
        fontWeight="700"
        fill="#1b1304"
      >
        {number}
      </text>
    </g>
  );
}

/** The route itself: a quiet track with an amber pulse moving along it. */
function Route({ d }: Readonly<{ d: string }>) {
  return (
    <>
      <path d={d} stroke="#4f83ad" strokeWidth="4" strokeLinecap="round" />
      <path
        className="flow-line"
        d={d}
        stroke="#f59e0b"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </>
  );
}

/** Card, terminal, national network, bank, ledger. */
function FinanceScene({ locale }: Readonly<SceneProps>) {
  return (
    <Scene viewBox="0 0 560 470">
      <Route d="M120 110 H440 C 530 110 530 350 440 350 H110" />

      {/* 1 card */}
      <g transform="rotate(-8 95 110)">
        <rect x="20" y="60" width="150" height="96" rx="14" fill="#cfe5f6" />
        <rect x="20" y="80" width="150" height="20" fill={ink} />
        <rect x="36" y="118" width="32" height="22" rx="5" fill="#f59e0b" />
        <rect x="100" y="126" width="52" height="8" rx="4" fill="#7fa3bf" />
      </g>

      {/* 2 terminal */}
      <rect x="222" y="34" width="100" height="156" rx="18" fill="#fff" />
      <rect x="236" y="50" width="72" height="42" rx="8" fill="#0f4c81" />
      {/* The tick keeps its direction when the drawing is mirrored. */}
      <path
        d="M-12 0 l8 9 16 -18"
        transform={`translate(272 71) scale(${locale === "ar" ? -1 : 1} 1)`}
        stroke="#c5e8d5"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {[108, 130, 152].map((y) =>
        [238, 264, 290].map((x) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="18" height="13" rx="4" fill="#c8dbea" />
        ))
      )}

      {/* 3 network hub */}
      <g stroke="#cfe5f6" strokeWidth="5">
        <path d="M478 230 L420 178 M478 230 L540 178 M478 230 L420 282 M478 230 L540 282" />
      </g>
      <circle cx="478" cy="230" r="40" fill="#2f78b7" stroke="#fff" strokeWidth="6" />
      {[
        [420, 178],
        [540, 178],
        [420, 282],
        [540, 282],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="14" fill="#fff" />
      ))}
      <path d="M460 222 h30 l-8 -8 M496 240 h-30 l8 8" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />

      {/* 4 bank */}
      <path d="M252 326 L320 284 L388 326 Z" fill="#ffdc94" />
      <rect x="262" y="330" width="116" height="10" fill="#ffdc94" />
      {[270, 296, 322, 348].map((x) => (
        <rect key={x} x={x} y="344" width="20" height="58" fill="#ffdc94" />
      ))}
      <rect x="252" y="406" width="136" height="16" rx="3" fill="#ffdc94" />

      {/* 5 ledger */}
      <rect x="34" y="276" width="140" height="160" rx="14" fill="#c5e8d5" />
      <path d="M104 290 V422" stroke="#0c2b1d" strokeOpacity=".35" strokeWidth="4" />
      {[308, 332, 356, 380, 404].map((y, index) => (
        <g key={y}>
          <rect x="48" y={y} width={[42, 34, 44, 30, 42][index]} height="8" rx="4" fill="#0c2b1d" />
          <rect x="118" y={y} width={[42, 34, 44, 30, 42][index]} height="8" rx="4" fill="#2f855a" />
        </g>
      ))}

      <Stop x={34} y={50} number={1} locale={locale} />
      <Stop x={322} y={40} number={2} locale={locale} />
      <Stop x={478} y={174} number={3} locale={locale} />
      <Stop x={388} y={290} number={4} locale={locale} />
      <Stop x={174} y={280} number={5} locale={locale} />
    </Scene>
  );
}

/** Solar field and gas well, plant, pylons, substation, home. */
function EnergyScene({ locale }: Readonly<SceneProps>) {
  return (
    <Scene viewBox="0 0 560 470">
      <circle cx="96" cy="92" r="42" fill="#f59e0b" />

      {/* Far and near dunes */}
      <path d="M0 250 C 90 196 180 232 280 208 C 390 182 460 224 560 196 V 300 H0 Z" fill="#14507f" />
      <path d="M0 300 C 130 262 250 300 360 280 C 440 266 500 282 560 272 V 440 a30 30 0 0 1 -30 30 H30 a30 30 0 0 1 -30 -30 Z" fill="#ffdc94" />

      {/* 3 pylons, behind the plant */}
      {[
        [300, 108, 1],
        [420, 128, 0.82],
      ].map(([x, y, scale]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${scale})`} stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-26 180 L-8 34 L0 0 L8 34 L26 180 M-38 48 H38 M-30 80 H30 M-21 140 L13 76 M21 140 L-13 76" />
        </g>
      ))}
      <Route d="M164 372 C 196 372 214 340 214 300 V 240 C 216 200 240 176 262 156 C 300 190 350 188 389 167 C 420 190 440 188 451 167 C 480 230 500 250 506 300 C 510 352 480 372 438 372 H 352" />

      {/* 2 plant */}
      <path d="M128 300 L140 170 H176 L188 300 Z" fill="#cfe5f6" />
      <path d="M140 170 h36 l-2 20 h-32 Z" fill="#2f78b7" />
      <rect x="176" y="236" width="76" height="66" rx="5" fill="#fff" />
      {[190, 212, 234].map((x) => (
        <rect key={x} x={x - 4} y="252" width="13" height="18" rx="2" fill="#0f4c81" />
      ))}

      {/* 1 solar field */}
      {[
        [26, 336],
        [96, 356],
        [26, 392],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <path d={`M${x + 34} ${y + 36} v18`} stroke={ink} strokeWidth="5" />
          <path d={`M${x + 12} ${y} h58 l-12 38 h-58 Z`} fill="#0f4c81" stroke="#fff" strokeWidth="3" />
          <path d={`M${x + 31} ${y} l-12 38 M${x + 50} ${y} l-12 38 M${x + 6} ${y + 19} h58`} stroke="#8db5d3" strokeWidth="2" />
        </g>
      ))}

      {/* 4 substation */}
      <rect x="430" y="326" width="96" height="70" rx="8" fill="#2f855a" />
      <path d="M482 338 l-14 24 h14 l-6 22 l20 -28 h-14 l8 -18 Z" fill="#ffdc94" />
      <path d="M446 326 v-16 M510 326 v-16" stroke={ink} strokeWidth="6" strokeLinecap="round" />

      {/* 5 home */}
      <path d="M220 352 L288 304 L356 352 Z" fill="#0f4c81" />
      <rect x="234" y="350" width="108" height="84" fill="#fff" />
      <rect x="248" y="366" width="30" height="28" rx="3" fill="#f59e0b" />
      <rect x="298" y="376" width="30" height="58" rx="3" fill={ink} />

      <Stop x={28} y={334} number={1} locale={locale} />
      <Stop x={252} y={240} number={2} locale={locale} />
      <Stop x={300} y={100} number={3} locale={locale} />
      <Stop x={526} y={326} number={4} locale={locale} />
      <Stop x={234} y={322} number={5} locale={locale} />
    </Scene>
  );
}

/** Five stacked layers, with the request passing down through all of them. */
function TechnologyScene({ locale }: Readonly<SceneProps>) {
  const layer = (y: number) =>
    `M280 ${y} L500 ${y + 62} L280 ${y + 124} L60 ${y + 62} Z`;
  const side = (y: number) =>
    `M60 ${y + 62} L280 ${y + 124} L500 ${y + 62} v16 L280 ${y + 140} L60 ${y + 78} Z`;
  const layers = [
    { y: 316, top: "#14507f", edge: "#0f3d63" },
    { y: 244, top: "#2f855a", edge: "#1f6142" },
    { y: 172, top: "#ffdc94", edge: "#dfae4c" },
    { y: 100, top: "#8fbfe0", edge: "#5f95bc" },
    { y: 28, top: "#ffffff", edge: "#c8dbea" },
  ] as const;

  return (
    <Scene viewBox="0 0 560 480">
      {layers.map(({ y, top, edge }) => (
        <g key={y}>
          <path d={side(y)} fill={edge} />
          <path d={layer(y)} fill={top} />
        </g>
      ))}

      {/* 1 the booking screen, drawn flat on the top layer */}
      <g transform="matrix(.87 .245 -.87 .245 280 28)">
        <rect x="26" y="26" width="200" height="200" rx="18" fill="#eaf3fb" />
        <rect x="46" y="48" width="112" height="20" rx="8" fill={ink} />
        {[0, 1, 2].map((column) =>
          [0, 1].map((row) => (
            <rect
              key={`${column}-${row}`}
              x={46 + column * 56}
              y={88 + row * 44}
              width="46"
              height="34"
              rx="7"
              fill={column === 1 && row === 1 ? "#2f855a" : "#c8dbea"}
            />
          ))
        )}
        <rect x="46" y="182" width="158" height="26" rx="9" fill="#f59e0b" />
      </g>

      <Route d="M280 96 V 452" />
      <circle cx="280" cy="96" r="11" fill="#f59e0b" stroke="#fff" strokeWidth="4" />

      {layers.map(({ y }, index) => (
        <Stop
          key={y}
          x={60}
          y={y + 70}
          number={5 - index}
          locale={locale}
        />
      ))}
    </Scene>
  );
}

export const industryScenes = {
  technology: TechnologyScene,
  energy: EnergyScene,
  finance: FinanceScene,
} as const;
