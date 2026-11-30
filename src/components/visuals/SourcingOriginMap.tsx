import { motion, useReducedMotion } from "motion/react";

interface SourcingOriginMapProps {
  activeOriginId: string;
  onSelectOrigin: (id: string) => void;
}

interface OriginPlot {
  id: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
  distanceKm: string;
  arcPath: string;
}

// Projected coordinates on a refined 640x280 Europe -> Mediterranean -> Indian Ocean canvas
const GRASSE_ANCHOR = { x: 186, y: 76 };

const ORIGIN_PLOTS: OriginPlot[] = [
  {
    id: "grasse",
    label: "Grasse",
    sublabel: "Atelier Home",
    x: 186,
    y: 76,
    distanceKm: "0 km (Atelier)",
    arcPath: "",
  },
  {
    id: "florence",
    label: "Florence",
    sublabel: "Orris Butter",
    x: 232,
    y: 82,
    distanceKm: "340 km to Grasse",
    arcPath: `M 232 82 Q 210 52 ${GRASSE_ANCHOR.x} ${GRASSE_ANCHOR.y}`,
  },
  {
    id: "calabria",
    label: "Calabria",
    sublabel: "Winter Bergamot",
    x: 268,
    y: 118,
    distanceKm: "950 km to Grasse",
    arcPath: `M 268 118 Q 238 62 ${GRASSE_ANCHOR.x} ${GRASSE_ANCHOR.y}`,
  },
  {
    id: "madagascar",
    label: "Sambava",
    sublabel: "Black Vanilla",
    x: 504,
    y: 224,
    distanceKm: "7,740 km to Grasse",
    arcPath: `M 504 224 Q 366 96 ${GRASSE_ANCHOR.x} ${GRASSE_ANCHOR.y}`,
  },
];

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function SourcingOriginMap({
  activeOriginId,
  onSelectOrigin,
}: SourcingOriginMapProps) {
  const reduce = useReducedMotion() ?? false;
  const activePlot =
    ORIGIN_PLOTS.find((item) => item.id === activeOriginId) ?? ORIGIN_PLOTS[0];

  return (
    <div className="rounded-[24px] p-1.5 bezel-outer">
      <div className="rounded-[18px] bezel-inner p-5 sm:p-7 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-ivory-50/[0.08]">
          <div className="flex items-center gap-3">
            <span className="text-[11px] uppercase tracking-[0.2em] text-champagne-400">
              Harvest Route Telemetry
            </span>
          </div>
          <span className="font-mono text-xs text-ivory-200 tabular-nums">
            {activePlot.distanceKm}
          </span>
        </div>

        <div className="relative w-full aspect-[640/260] min-h-[210px] rounded-[14px] bg-obsidian-950 border border-ivory-50/[0.06] overflow-hidden">
          <svg
            viewBox="0 0 640 280"
            role="img"
            aria-label="Harvest routes from Grasse, Florence, Calabria, and Sambava to the Fluxora Atelier"
            className="w-full h-full"
          >
            {/* Subtle Latitude & Longitude Graticule */}
            <g stroke="rgba(244,241,234,0.05)" strokeWidth="0.75">
              {[56, 112, 168, 224].map((y) => (
                <line key={`lat-${y}`} x1="0" y1={y} x2="640" y2={y} />
              ))}
              {[80, 160, 240, 320, 400, 480, 560].map((x) => (
                <line key={`lon-${x}`} x1={x} y1="0" x2={x} y2="280" />
              ))}
            </g>

            {/* Minimalist Stylized Regional Land Contours */}
            <g
              fill="rgba(244,241,234,0.032)"
              stroke="rgba(244,241,234,0.09)"
              strokeWidth="0.8"
            >
              {/* Western Europe & Italian Peninsula */}
              <path d="M 96 42 L 154 24 L 222 30 L 266 56 L 244 86 L 274 114 L 260 124 L 226 88 L 194 82 L 160 94 L 122 92 L 96 68 Z" />
              {/* North & East Africa Horizon */}
              <path d="M 98 134 L 208 130 L 314 146 L 392 152 L 434 198 L 418 268 L 284 268 L 190 220 L 96 184 Z" />
              {/* Madagascar Island */}
              <path d="M 498 198 L 516 208 L 506 254 L 488 250 L 492 214 Z" />
            </g>

            {/* Subtle Static Reference Arcs */}
            {ORIGIN_PLOTS.filter((p) => p.arcPath).map((plot) => (
              <path
                key={`ref-${plot.id}`}
                d={plot.arcPath}
                fill="none"
                stroke="rgba(244,241,234,0.09)"
                strokeWidth="1"
                strokeDasharray="3 5"
              />
            ))}

            {/* Animated Champagne Geodesic Route to Grasse */}
            {activePlot.arcPath && (
              <motion.path
                key={`arc-${activePlot.id}`}
                d={activePlot.arcPath}
                fill="none"
                stroke="#D4A366"
                strokeWidth="1.75"
                strokeLinecap="round"
                initial={reduce ? false : { pathLength: 0, opacity: 0.3 }}
                animate={{ pathLength: 1, opacity: 0.95 }}
                transition={{ duration: 0.95, ease: EDITORIAL_EASE }}
              />
            )}

            {/* Origin Nodes */}
            {ORIGIN_PLOTS.map((plot) => {
              const isSelected = plot.id === activeOriginId;
              const isAtelier = plot.id === "grasse";
              const labelOffsetY = plot.id === "florence" ? -16 : plot.id === "madagascar" ? -16 : 22;
              const labelOffsetX = plot.id === "grasse" ? -14 : 0;

              return (
                <g
                  key={plot.id}
                  onClick={() => onSelectOrigin(plot.id)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={`Select ${plot.label} sourcing origin`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelectOrigin(plot.id);
                    }
                  }}
                >
                  {/* Active Pulse Halo */}
                  {isSelected && !reduce && (
                    <motion.circle
                      cx={plot.x}
                      cy={plot.y}
                      r={14}
                      fill="none"
                      stroke="#D4A366"
                      strokeWidth="1"
                      initial={{ scale: 0.6, opacity: 0.7 }}
                      animate={{ scale: 1.5, opacity: 0 }}
                      transition={{
                        duration: 2.2,
                        repeat: Infinity,
                        ease: "easeOut",
                      }}
                      style={{ transformOrigin: `${plot.x}px ${plot.y}px` }}
                    />
                  )}

                  {/* Outer Reticle */}
                  <circle
                    cx={plot.x}
                    cy={plot.y}
                    r={isSelected ? 7 : 5}
                    fill="#07070A"
                    stroke={isSelected || isAtelier ? "#D4A366" : "rgba(244,241,234,0.4)"}
                    strokeWidth={isSelected ? 1.5 : 1}
                  />

                  {/* Center Point */}
                  <circle
                    cx={plot.x}
                    cy={plot.y}
                    r={isSelected ? 2.8 : 2}
                    fill={isSelected || isAtelier ? "#E6C28F" : "#A5A096"}
                  />

                  {/* City Caption */}
                  <text
                    x={plot.x + labelOffsetX}
                    y={plot.y + labelOffsetY}
                    textAnchor="middle"
                    fill={isSelected ? "#F4F1EA" : "#A5A096"}
                    fontSize="10"
                    fontFamily="Outfit, sans-serif"
                    letterSpacing="0.16em"
                    className="uppercase select-none"
                  >
                    {plot.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
}
