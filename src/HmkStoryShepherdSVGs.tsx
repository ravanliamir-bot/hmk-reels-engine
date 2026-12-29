import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export type ShepherdSceneId =
  | "shepherd_cry"
  | "wolf_closed_doors"
  | "ignored_vs_crisis"
  | "empty_bench";

export interface HmkStoryShepherdSVGsProps {
  scene: ShepherdSceneId;
  enterFrame?: number;
  width?: number;
  height?: number;
}

const PALETTE = {
  bgDeep: "#0F172A",
  slateMid: "#1E293B",
  slateSoft: "#334155",
  slateMuted: "#64748B",
  ivory: "#F8FAFC",
  ivorySoft: "#CBD5E1",
  terracotta: "#D97757",
  amberSoft: "#E9B872",
  ridgeDark: "#141E30",
};

/**
 * Bespoke editorial inline SVGs for the "چوپان دروغگو" narrative_story mode.
 * Zero neon/glow slop, Calm Slate Clinical contrast, safe bounds inside viewBox 0..900 x 0..640.
 */
export const HmkStoryShepherdSVGs: React.FC<HmkStoryShepherdSVGsProps> = ({
  scene,
  enterFrame = 0,
  width = 900,
  height = 640,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - enterFrame);

  const reveal = spring({
    frame: local,
    fps,
    config: { damping: 18, stiffness: 120, mass: 0.9 },
  });

  const pulse = (local % 48) / 48;
  const ringScale = 1 + pulse * 0.42;
  const ringOpacity = interpolate(pulse, [0, 0.7, 1], [0.55, 0.18, 0]);
  const crowdShift = interpolate(local, [0, 60], [52, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      dir="rtl"
      lang="fa"
      style={{
        width,
        height,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: interpolate(reveal, [0, 1], [0, 1]),
        transform: `translateY(${interpolate(reveal, [0, 1], [24, 0])}px)`,
        fontFamily: "Vazirmatn, sans-serif",
      }}
    >
      <svg
        width={width}
        height={height}
        viewBox="0 0 900 640"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Subtle editorial frame */}
        <rect
          x="16"
          y="16"
          width="868"
          height="608"
          rx="28"
          fill={PALETTE.ridgeDark}
          stroke={PALETTE.slateSoft}
          strokeWidth="2"
        />

        {scene === "shepherd_cry" && (
          <g>
            {/* Distant hills */}
            <path
              d="M16 460 Q240 370 460 430 T884 390 L884 624 L16 624 Z"
              fill={PALETTE.slateMid}
            />
            <path
              d="M16 510 Q320 460 600 500 T884 480 L884 624 L16 624 Z"
              fill={PALETTE.bgDeep}
            />

            {/* Soundwave alert rings */}
            <circle
              cx="305"
              cy="260"
              r={58 * ringScale}
              stroke={PALETTE.terracotta}
              strokeWidth="3"
              opacity={ringOpacity}
            />
            <circle
              cx="305"
              cy="260"
              r={96 * (1 + ((local + 18) % 48) / 48 * 0.35)}
              stroke={PALETTE.amberSoft}
              strokeWidth="2"
              opacity={0.28}
            />

            {/* Shepherd silhouette + staff */}
            <g transform="translate(220, 210)">
              <circle cx="52" cy="36" r="24" fill={PALETTE.ivory} />
              <path
                d="M28 70 Q52 58 76 70 L88 188 L64 188 L56 122 L48 188 L24 188 Z"
                fill={PALETTE.ivory}
              />
              {/* Staff */}
              <path
                d="M108 42 Q122 10 138 38 L126 268"
                stroke={PALETTE.amberSoft}
                strokeWidth="7"
                strokeLinecap="round"
                fill="none"
              />
              {/* Megaphone cone */}
              <path
                d="M78 72 L128 46 L128 96 Z"
                fill={PALETTE.terracotta}
              />
            </g>

            {/* Distant rushing crowd silhouettes */}
            <g transform={`translate(${crowdShift}, 0)`}>
              {[
                { x: 560, y: 398, s: 0.9 },
                { x: 625, y: 386, s: 1.0 },
                { x: 695, y: 404, s: 0.85 },
                { x: 755, y: 392, s: 0.92 },
              ].map((p, idx) => (
                <g key={idx} transform={`translate(${p.x}, ${p.y}) scale(${p.s})`}>
                  <circle cx="16" cy="14" r="11" fill={PALETTE.ivorySoft} opacity="0.82" />
                  <path
                    d="M4 32 L28 32 L34 86 L18 86 L14 60 L6 86 L-4 86 Z"
                    fill={PALETTE.ivorySoft}
                    opacity="0.78"
                  />
                </g>
              ))}
              {/* Motion direction dashes */}
              <line x1="520" y1="430" x2="552" y2="430" stroke={PALETTE.terracotta} strokeWidth="3" strokeLinecap="round" />
              <line x1="502" y1="448" x2="544" y2="448" stroke={PALETTE.amberSoft} strokeWidth="2.5" strokeLinecap="round" />
            </g>

            {/* Editorial label */}
            <rect x="64" y="64" width="160" height="54" rx="14" fill={PALETTE.terracotta} />
            <text
              x="144"
              y="101"
              textAnchor="middle"
              fill={PALETTE.ivory}
              fontSize="28"
              fontWeight="800"
              fontFamily="Vazirmatn, sans-serif"
            >
              «گرگ!»
            </text>
          </g>
        )}

        {scene === "wolf_closed_doors" && (
          <g>
            {/* Quiet ridge */}
            <path
              d="M16 320 L210 210 L380 310 L560 280 L884 350 L884 624 L16 624 Z"
              fill={PALETTE.slateMid}
            />

            {/* Wolf silhouette on ridge */}
            <g transform="translate(155, 132)">
              <path
                d="M18 96 L48 64 L78 58 L98 22 L112 46 L132 24 L138 56 L168 72 L154 96 L144 134 L126 134 L124 100 L90 100 L82 136 L64 136 L62 104 L30 112 Z"
                fill={PALETTE.ivory}
              />
              <circle cx="122" cy="58" r="3.5" fill={PALETTE.terracotta} />
            </g>

            {/* Quiet village houses with closed doors/windows */}
            {[
              { x: 480, y: 360, w: 120, h: 120 },
              { x: 635, y: 340, w: 145, h: 140 },
            ].map((h, i) => (
              <g key={i}>
                <polygon
                  points={`${h.x - 14},${h.y} ${h.x + h.w / 2},${h.y - 54} ${h.x + h.w + 14},${h.y}`}
                  fill={PALETTE.slateSoft}
                />
                <rect
                  x={h.x}
                  y={h.y}
                  width={h.w}
                  height={h.h}
                  rx="6"
                  fill={PALETTE.bgDeep}
                  stroke={PALETTE.slateMuted}
                  strokeWidth="2.5"
                />
                {/* Closed door */}
                <rect
                  x={h.x + h.w / 2 - 18}
                  y={h.y + h.h - 56}
                  width="36"
                  height="56"
                  rx="4"
                  fill={PALETTE.slateSoft}
                />
                <circle cx={h.x + h.w / 2 + 10} cy={h.y + h.h - 28} r="3" fill={PALETTE.slateMuted} />
                {/* Dark closed windows */}
                <rect x={h.x + 18} y={h.y + 24} width="26" height="26" rx="3" fill={PALETTE.slateMid} stroke={PALETTE.slateMuted} strokeWidth="1.5" />
                <rect x={h.x + h.w - 44} y={h.y + 24} width="26" height="26" rx="3" fill={PALETTE.slateMid} stroke={PALETTE.slateMuted} strokeWidth="1.5" />
              </g>
            ))}

            {/* Quiet horizon ground */}
            <rect x="16" y="480" width="868" height="144" fill={PALETTE.bgDeep} opacity="0.9" />
            <text
              x="450"
              y="556"
              textAnchor="middle"
              fill={PALETTE.ivorySoft}
              fontSize="26"
              fontWeight="600"
              fontFamily="Vazirmatn, sans-serif"
            >
              بار سوم: هیچ دری باز نشد
            </text>
          </g>
        )}

        {scene === "ignored_vs_crisis" && (
          <g>
            {/* Divider line */}
            <line
              x1="450"
              y1="96"
              x2="450"
              y2="544"
              stroke={PALETTE.slateSoft}
              strokeWidth="2"
              strokeDasharray="8 10"
            />

            {/* LEFT: Crisis / Pulse Ring */}
            <g transform="translate(230, 300)">
              <circle
                cx="0"
                cy="0"
                r={104 * ringScale}
                stroke={PALETTE.terracotta}
                strokeWidth="3"
                opacity={ringOpacity}
              />
              <circle
                cx="0"
                cy="0"
                r="82"
                fill={PALETTE.slateMid}
                stroke={PALETTE.terracotta}
                strokeWidth="3"
              />
              <circle cx="0" cy="-22" r="20" fill={PALETTE.ivory} />
              <path d="M-28 42 Q0 2 28 42 Z" fill={PALETTE.ivory} />
              <text
                x="0"
                y="138"
                textAnchor="middle"
                fill={PALETTE.terracotta}
                fontSize="30"
                fontWeight="800"
                fontFamily="Vazirmatn, sans-serif"
              >
                بحران / قهر
              </text>
            </g>

            {/* RIGHT: Quiet ignored figure */}
            <g transform="translate(670, 300)" opacity="0.52">
              <circle
                cx="0"
                cy="0"
                r="82"
                fill={PALETTE.bgDeep}
                stroke={PALETTE.slateMuted}
                strokeWidth="2"
                strokeDasharray="6 6"
              />
              <circle cx="0" cy="-22" r="20" fill={PALETTE.ivorySoft} />
              <path d="M-26 42 Q0 8 26 42 Z" fill={PALETTE.ivorySoft} />
              <text
                x="0"
                y="138"
                textAnchor="middle"
                fill={PALETTE.slateMuted}
                fontSize="28"
                fontWeight="700"
                fontFamily="Vazirmatn, sans-serif"
              >
                حالت عادی (نادیده)
              </text>
            </g>
          </g>
        )}

        {scene === "empty_bench" && (
          <g>
            {/* Calm quiet room / warm window light */}
            <rect x="330" y="96" width="240" height="210" rx="14" fill={PALETTE.slateMid} stroke={PALETTE.slateMuted} strokeWidth="2" />
            <line x1="450" y1="96" x2="450" y2="306" stroke={PALETTE.slateSoft} strokeWidth="2" />
            <line x1="330" y1="200" x2="570" y2="200" stroke={PALETTE.slateSoft} strokeWidth="2" />
            {/* Soft warm glow rectangle (subtle, non-neon) */}
            <polygon points="340,306 560,306 640,496 260,496" fill={PALETTE.amberSoft} opacity="0.06" />

            {/* Minimal empty bench */}
            <g transform="translate(275, 410)">
              <rect x="0" y="0" width="350" height="18" rx="6" fill={PALETTE.ivorySoft} />
              <rect x="18" y="18" width="14" height="66" rx="4" fill={PALETTE.slateMuted} />
              <rect x="318" y="18" width="14" height="66" rx="4" fill={PALETTE.slateMuted} />
              <rect x="0" y="-44" width="350" height="12" rx="5" fill={PALETTE.slateMuted} />
              <rect x="26" y="-32" width="10" height="32" fill={PALETTE.slateSoft} />
              <rect x="314" y="-32" width="10" height="32" fill={PALETTE.slateSoft} />
            </g>

            {/* Quiet floor line */}
            <line x1="120" y1="496" x2="780" y2="496" stroke={PALETTE.slateSoft} strokeWidth="2" />
            <text
              x="450"
              y="558"
              textAnchor="middle"
              fill={PALETTE.ivory}
              fontSize="28"
              fontWeight="700"
              fontFamily="Vazirmatn, sans-serif"
            >
              وقتی همه‌چیز آرومه، کی بهش سر می‌زنه؟
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};
