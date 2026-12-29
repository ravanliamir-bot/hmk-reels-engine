import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export type FoxCrowSceneId =
  | "crow_praise"
  | "cheese_drop"
  | "calm_vs_prove"
  | "empty_branch";

export interface HmkStoryFoxCrowSVGsProps {
  scene: FoxCrowSceneId;
  enterFrame?: number;
  width?: number;
  height?: number;
}

const PALETTE = {
  ivoryBg: "#FAF7F2",
  cardBorder: "#E5DDD3",
  ink: "#1C1917",
  inkSoft: "#44403C",
  muted: "#78716C",
  terracotta: "#D97757",
  terracottaSoft: "#F3D9CE",
  cheese: "#E6B85C",
  cheeseEdge: "#B8892D",
  branch: "#57493D",
  sage: "#6B8E78",
};

/**
 * Bespoke editorial inline SVGs for the «روباه و زاغ» narrative_story mode.
 * Zero neon/glow slop, Crisp Ivory / Terracotta contrast, safe bounds inside viewBox 0..900 x 0..640.
 */
export const HmkStoryFoxCrowSVGs: React.FC<HmkStoryFoxCrowSVGsProps> = ({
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

  const wavePhase = (local % 54) / 54;
  const waveScale = 1 + wavePhase * 0.45;
  const waveOpacity = interpolate(wavePhase, [0, 0.65, 1], [0.65, 0.2, 0]);
  const cheeseDropY = interpolate(local, [0, 48], [0, 185], {
    extrapolateRight: "clamp",
  });
  const foxWalkX = interpolate(local, [24, 90], [0, 95], {
    extrapolateLeft: "clamp",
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
        transform: `translateY(${interpolate(reveal, [0, 1], [20, 0])}px)`,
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
        <rect
          x="16"
          y="16"
          width="868"
          height="608"
          rx="28"
          fill={PALETTE.ivoryBg}
          stroke={PALETTE.cardBorder}
          strokeWidth="2.5"
        />

        {scene === "crow_praise" && (
          <g>
            {/* Tree trunk & branch */}
            <path
              d="M150 624 L150 180 Q150 120 220 120"
              stroke={PALETTE.branch}
              strokeWidth="28"
              strokeLinecap="round"
            />
            <path
              d="M150 250 Q320 225 495 235"
              stroke={PALETTE.branch}
              strokeWidth="18"
              strokeLinecap="round"
            />

            {/* Minimal crow holding cheese */}
            <g transform="translate(330, 130)">
              <ellipse cx="62" cy="68" rx="46" ry="30" fill={PALETTE.ink} />
              <circle cx="96" cy="40" r="21" fill={PALETTE.ink} />
              <path d="M114 36 L142 42 L114 48 Z" fill={PALETTE.inkSoft} />
              {/* Tail */}
              <path d="M22 72 L-16 98 L4 58 Z" fill={PALETTE.ink} />
              {/* Eye */}
              <circle cx="101" cy="36" r="3" fill={PALETTE.ivoryBg} />
              {/* Cheese slice in beak */}
              <polygon
                points="128,44 166,34 162,64"
                fill={PALETTE.cheese}
                stroke={PALETTE.cheeseEdge}
                strokeWidth="2"
              />
            </g>

            {/* Ground line */}
            <line
              x1="60"
              y1="528"
              x2="840"
              y2="528"
              stroke={PALETTE.cardBorder}
              strokeWidth="3"
            />

            {/* Subtle praise waves rising from fox */}
            <path
              d="M525 385 Q500 350 475 330"
              stroke={PALETTE.terracotta}
              strokeWidth="3"
              strokeLinecap="round"
              opacity={waveOpacity}
              transform={`translate(0, ${-wavePhase * 28})`}
            />
            <circle
              cx="545"
              cy="405"
              r={42 * waveScale}
              stroke={PALETTE.terracotta}
              strokeWidth="2.5"
              opacity={waveOpacity}
            />

            {/* Minimal fox looking up */}
            <g transform="translate(515, 392)">
              {/* Tail */}
              <path
                d="M110 92 Q185 88 212 36 Q165 44 128 74 Z"
                fill={PALETTE.terracotta}
              />
              {/* Body */}
              <path
                d="M28 136 L58 58 Q96 48 118 82 L124 136 Z"
                fill={PALETTE.terracotta}
              />
              {/* Head looking up-left */}
              <polygon points="10,40 46,16 68,54 32,68" fill={PALETTE.terracotta} />
              <polygon points="36,20 44,-4 56,22" fill={PALETTE.terracotta} />
              <circle cx="28" cy="39" r="3" fill={PALETTE.ink} />
              {/* Chest cream */}
              <path d="M58 64 Q76 74 74 110 L52 110 Z" fill={PALETTE.ivoryBg} />
            </g>

            {/* Editorial badge */}
            <rect x="64" y="62" width="186" height="52" rx="14" fill={PALETTE.terracotta} />
            <text
              x="157"
              y="98"
              textAnchor="middle"
              fill={PALETTE.ivoryBg}
              fontSize="26"
              fontWeight="800"
              fontFamily="Vazirmatn, sans-serif"
            >
              تعریف ظاهری
            </text>
          </g>
        )}

        {scene === "cheese_drop" && (
          <g>
            {/* Branch */}
            <path
              d="M90 225 Q290 205 495 215"
              stroke={PALETTE.branch}
              strokeWidth="18"
              strokeLinecap="round"
            />
            {/* Crow with open beak */}
            <g transform="translate(310, 112)">
              <ellipse cx="62" cy="68" rx="46" ry="30" fill={PALETTE.ink} />
              <circle cx="96" cy="40" r="21" fill={PALETTE.ink} />
              {/* Open beak */}
              <path d="M114 32 L144 24 L114 40 Z" fill={PALETTE.inkSoft} />
              <path d="M114 42 L144 54 L114 50 Z" fill={PALETTE.inkSoft} />
              <path d="M22 72 L-16 98 L4 58 Z" fill={PALETTE.ink} />
              <circle cx="101" cy="36" r="3" fill={PALETTE.ivoryBg} />
            </g>

            {/* Sound arcs of "قارقار" */}
            <path
              d="M468 128 Q488 148 468 168"
              stroke={PALETTE.muted}
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M486 118 Q514 148 486 178"
              stroke={PALETTE.muted}
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.7"
            />

            {/* Falling cheese slice */}
            <g transform={`translate(430, ${205 + cheeseDropY}) rotate(${cheeseDropY * 0.25})`}>
              <polygon
                points="0,0 44,-12 38,24"
                fill={PALETTE.cheese}
                stroke={PALETTE.cheeseEdge}
                strokeWidth="2.5"
              />
            </g>
            {/* Fall trajectory dash */}
            <line
              x1="448"
              y1="196"
              x2="448"
              y2="375"
              stroke={PALETTE.cheeseEdge}
              strokeWidth="2"
              strokeDasharray="6 8"
              opacity="0.55"
            />

            {/* Ground */}
            <line x1="60" y1="528" x2="840" y2="528" stroke={PALETTE.cardBorder} strokeWidth="3" />

            {/* Fox walking away */}
            <g transform={`translate(${495 + foxWalkX}, 394)`}>
              <path d="M110 92 Q185 88 212 36 Q165 44 128 74 Z" fill={PALETTE.terracotta} />
              <path d="M28 134 L58 58 Q96 48 118 82 L124 134 Z" fill={PALETTE.terracotta} />
              <polygon points="10,44 46,24 68,58 32,70" fill={PALETTE.terracotta} />
              <circle cx="28" cy="43" r="3" fill={PALETTE.ink} />
            </g>

            <text
              x="450"
              y="578"
              textAnchor="middle"
              fill={PALETTE.inkSoft}
              fontSize="26"
              fontWeight="700"
              fontFamily="Vazirmatn, sans-serif"
            >
              برای اثبات صدا، پنیر از دست رفت
            </text>
          </g>
        )}

        {scene === "calm_vs_prove" && (
          <g>
            <line
              x1="450"
              y1="92"
              x2="450"
              y2="548"
              stroke={PALETTE.cardBorder}
              strokeWidth="2.5"
              strokeDasharray="8 10"
            />

            {/* LEFT: Rushing to prove oneself */}
            <g transform="translate(230, 290)">
              <circle
                cx="0"
                cy="0"
                r={96 * waveScale}
                stroke={PALETTE.terracotta}
                strokeWidth="2.5"
                opacity={waveOpacity}
              />
              <circle
                cx="0"
                cy="0"
                r="78"
                fill={PALETTE.terracottaSoft}
                stroke={PALETTE.terracotta}
                strokeWidth="3"
              />
              <polygon
                points="-18,8 22,-8 16,28"
                fill="none"
                stroke={PALETTE.terracotta}
                strokeWidth="3"
                strokeDasharray="5 5"
              />
              <text
                x="0"
                y="132"
                textAnchor="middle"
                fill={PALETTE.terracotta}
                fontSize="28"
                fontWeight="800"
                fontFamily="Vazirmatn, sans-serif"
              >
                عجله برای اثبات
              </text>
              <text
                x="0"
                y="168"
                textAnchor="middle"
                fill={PALETTE.muted}
                fontSize="22"
                fontWeight="600"
                fontFamily="Vazirmatn, sans-serif"
              >
                از دست دادن تمرکز
              </text>
            </g>

            {/* RIGHT: Calmly holding what you have */}
            <g transform="translate(670, 290)">
              <circle
                cx="0"
                cy="0"
                r="78"
                fill="#EEF4F0"
                stroke={PALETTE.sage}
                strokeWidth="3"
              />
              <polygon
                points="-22,6 22,-10 16,26"
                fill={PALETTE.cheese}
                stroke={PALETTE.cheeseEdge}
                strokeWidth="2.5"
              />
              <text
                x="0"
                y="132"
                textAnchor="middle"
                fill={PALETTE.ink}
                fontSize="28"
                fontWeight="800"
                fontFamily="Vazirmatn, sans-serif"
              >
                نگه داشتن آرام
              </text>
              <text
                x="0"
                y="168"
                textAnchor="middle"
                fill={PALETTE.muted}
                fontSize="22"
                fontWeight="600"
                fontFamily="Vazirmatn, sans-serif"
              >
                بدون نیاز به نمایش
              </text>
            </g>
          </g>
        )}

        {scene === "empty_branch" && (
          <g>
            {/* Minimal quiet empty branch silhouette */}
            <path
              d="M90 365 Q340 315 620 330 Q740 336 810 302"
              stroke={PALETTE.branch}
              strokeWidth="20"
              strokeLinecap="round"
            />
            <path
              d="M420 326 Q470 265 540 240"
              stroke={PALETTE.branch}
              strokeWidth="12"
              strokeLinecap="round"
            />
            <circle cx="545" cy="238" r="10" fill={PALETTE.terracotta} opacity="0.85" />
            <text
              x="450"
              y="475"
              textAnchor="middle"
              fill={PALETTE.ink}
              fontSize="28"
              fontWeight="800"
              fontFamily="Vazirmatn, sans-serif"
            >
              برای ثابت کردن خودت، چی رو ول کردی؟
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};
