import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export type KokabSceneId =
  | "door_and_tray"
  | "textbook_laurel"
  | "surface_vs_pressure"
  | "teacup_empty_chair";

export interface HmkStoryKokabSVGsProps {
  scene: KokabSceneId;
  enterFrame?: number;
  width?: number;
  height?: number;
}

const PALETTE = {
  bgWarm: "#FDF4EE",
  borderWarm: "#E8CFC0",
  ink: "#2B1B14",
  inkSoft: "#5A3E32",
  muted: "#8C6D5E",
  terracotta: "#C85A32",
  terracottaSoft: "#F5D9CE",
  cream: "#FFFFFF",
  yolk: "#E6A94D",
  sage: "#5E7C6A",
};

/**
 * Bespoke editorial inline SVGs for the «کوکب خانم» narrative_story mode.
 * Zero neon/glow slop, Warm Terracotta editorial contrast, safe bounds inside viewBox 0..900 x 0..640.
 */
export const HmkStoryKokabSVGs: React.FC<HmkStoryKokabSVGsProps> = ({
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

  const knockPulse = (local % 44) / 44;
  const knockOpacity = interpolate(knockPulse, [0, 0.55, 1], [0.7, 0.2, 0]);
  const pressureShift = interpolate(local, [0, 60], [0, 8], {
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
          fill={PALETTE.bgWarm}
          stroke={PALETTE.borderWarm}
          strokeWidth="2.5"
        />

        {scene === "door_and_tray" && (
          <g>
            {/* Doorway on right */}
            <g transform="translate(600, 120)">
              <rect
                x="0"
                y="0"
                width="175"
                height="330"
                rx="12"
                fill={PALETTE.cream}
                stroke={PALETTE.terracotta}
                strokeWidth="4"
              />
              <rect
                x="18"
                y="22"
                width="139"
                height="135"
                rx="6"
                fill={PALETTE.terracottaSoft}
              />
              <circle cx="34" cy="186" r="8" fill={PALETTE.terracotta} />
              {/* Knock pulse rings */}
              <circle
                cx="88"
                cy="165"
                r={38 + knockPulse * 48}
                stroke={PALETTE.terracotta}
                strokeWidth="3"
                opacity={knockOpacity}
              />
            </g>

            {/* Instant neat tray on left */}
            <g transform="translate(95, 255)">
              <rect
                x="0"
                y="138"
                width="420"
                height="24"
                rx="12"
                fill={PALETTE.ink}
              />
              {/* Yogurt bowl */}
              <path
                d="M40 84 Q40 138 96 138 Q152 138 152 84 Z"
                fill={PALETTE.cream}
                stroke={PALETTE.inkSoft}
                strokeWidth="3"
              />
              <ellipse cx="96" cy="84" rx="56" ry="11" fill="#F8F5F0" stroke={PALETTE.inkSoft} strokeWidth="2" />
              {/* Butter dish */}
              <rect
                x="176"
                y="96"
                width="82"
                height="42"
                rx="6"
                fill={PALETTE.yolk}
                stroke={PALETTE.inkSoft}
                strokeWidth="2.5"
              />
              <rect x="166" y="130" width="102" height="10" rx="5" fill={PALETTE.cream} stroke={PALETTE.inkSoft} strokeWidth="2" />
              {/* Fried egg pan */}
              <circle
                cx="334"
                cy="106"
                r="48"
                fill={PALETTE.inkSoft}
              />
              <circle cx="334" cy="106" r="34" fill={PALETTE.cream} />
              <circle cx="334" cy="106" r="14" fill={PALETTE.yolk} />
            </g>

            {/* Editorial badge */}
            <rect x="64" y="62" width="212" height="52" rx="14" fill={PALETTE.terracotta} />
            <text
              x="170"
              y="98"
              textAnchor="middle"
              fill={PALETTE.cream}
              fontSize="26"
              fontWeight="800"
              fontFamily="Vazirmatn, sans-serif"
            >
              مهمون سرزده
            </text>

            <text
              x="450"
              y="550"
              textAnchor="middle"
              fill={PALETTE.inkSoft}
              fontSize="26"
              fontWeight="700"
              fontFamily="Vazirmatn, sans-serif"
            >
              ماست و کره و نیمرو، در چند دقیقه
            </text>
          </g>
        )}

        {scene === "textbook_laurel" && (
          <g>
            {/* Clean framed textbook badge */}
            <rect
              x="210"
              y="108"
              width="480"
              height="380"
              rx="22"
              fill={PALETTE.cream}
              stroke={PALETTE.terracotta}
              strokeWidth="4"
            />
            <rect
              x="232"
              y="130"
              width="436"
              height="336"
              rx="14"
              fill="none"
              stroke={PALETTE.borderWarm}
              strokeWidth="2"
              strokeDasharray="8 6"
            />
            {/* Minimal laurel wreath arcs */}
            <path
              d="M350 328 Q318 250 375 190"
              stroke={PALETTE.sage}
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M550 328 Q582 250 525 190"
              stroke={PALETTE.sage}
              strokeWidth="6"
              strokeLinecap="round"
            />
            {/* Star medal */}
            <circle cx="450" cy="258" r="46" fill={PALETTE.terracottaSoft} stroke={PALETTE.terracotta} strokeWidth="3" />
            <polygon
              points="450,224 459,248 484,248 464,263 471,288 450,273 429,288 436,263 416,248 441,248"
              fill={PALETTE.terracotta}
            />
            <text
              x="450"
              y="374"
              textAnchor="middle"
              fill={PALETTE.ink}
              fontSize="30"
              fontWeight="800"
              fontFamily="Vazirmatn, sans-serif"
            >
              الگوی مهمان‌نوازی
            </text>
            <text
              x="450"
              y="418"
              textAnchor="middle"
              fill={PALETTE.muted}
              fontSize="24"
              fontWeight="600"
              fontFamily="Vazirmatn, sans-serif"
            >
              تصویر کتاب فارسی مدرسه
            </text>
          </g>
        )}

        {scene === "surface_vs_pressure" && (
          <g>
            <line
              x1="450"
              y1="92"
              x2="450"
              y2="548"
              stroke={PALETTE.borderWarm}
              strokeWidth="2.5"
              strokeDasharray="8 10"
            />

            {/* LEFT: Hidden inner pressure */}
            <g transform="translate(230, 290)">
              <circle
                cx="0"
                cy="0"
                r="86"
                fill={PALETTE.terracottaSoft}
                stroke={PALETTE.terracotta}
                strokeWidth="3.5"
              />
              {/* Tense jagged pressure line */}
              <polyline
                points={`-46,${8 + pressureShift * 0.2} -26,-16 -8,18 12,-22 30,14 48,-8`}
                stroke={PALETTE.terracotta}
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <text
                x="0"
                y="138"
                textAnchor="middle"
                fill={PALETTE.terracotta}
                fontSize="28"
                fontWeight="800"
                fontFamily="Vazirmatn, sans-serif"
              >
                فشار و کلافگی
              </text>
              <text
                x="0"
                y="174"
                textAnchor="middle"
                fill={PALETTE.muted}
                fontSize="22"
                fontWeight="600"
                fontFamily="Vazirmatn, sans-serif"
              >
                خجالت از نه گفتن
              </text>
            </g>

            {/* RIGHT: Neat smiling surface tray */}
            <g transform="translate(670, 290)">
              <circle
                cx="0"
                cy="0"
                r="86"
                fill={PALETTE.cream}
                stroke={PALETTE.sage}
                strokeWidth="3"
              />
              {/* Calm smile arc + neat tray */}
              <path
                d="M-36 -6 Q0 28 36 -6"
                stroke={PALETTE.sage}
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
              />
              <rect x="-44" y="28" width="88" height="10" rx="5" fill={PALETTE.inkSoft} />
              <text
                x="0"
                y="138"
                textAnchor="middle"
                fill={PALETTE.ink}
                fontSize="28"
                fontWeight="800"
                fontFamily="Vazirmatn, sans-serif"
              >
                ظاهر بی‌نقص
              </text>
              <text
                x="0"
                y="174"
                textAnchor="middle"
                fill={PALETTE.muted}
                fontSize="22"
                fontWeight="600"
                fontFamily="Vazirmatn, sans-serif"
              >
                همه چیز آماده با لبخند
              </text>
            </g>
          </g>
        )}

        {scene === "teacup_empty_chair" && (
          <g>
            {/* Empty chair silhouette */}
            <g transform="translate(275, 220)">
              <rect x="0" y="0" width="16" height="220" rx="6" fill={PALETTE.inkSoft} />
              <rect x="0" y="110" width="132" height="18" rx="6" fill={PALETTE.inkSoft} />
              <rect x="116" y="128" width="16" height="92" rx="6" fill={PALETTE.inkSoft} />
              <rect x="12" y="22" width="14" height="82" rx="5" fill={PALETTE.muted} />
            </g>

            {/* Quiet small side table & teacup */}
            <g transform="translate(495, 326)">
              <rect x="0" y="18" width="150" height="14" rx="6" fill={PALETTE.terracotta} />
              <rect x="66" y="32" width="18" height="82" rx="4" fill={PALETTE.inkSoft} />
              {/* Teacup */}
              <path
                d="M46 -22 L104 -22 L98 18 Q75 24 52 18 Z"
                fill={PALETTE.cream}
                stroke={PALETTE.ink}
                strokeWidth="3"
              />
              <path
                d="M102 -12 Q122 -12 118 4 Q114 14 98 12"
                stroke={PALETTE.ink}
                strokeWidth="3"
                fill="none"
              />
              {/* Subtle steam */}
              <path d="M68 -36 Q62 -52 70 -66" stroke={PALETTE.muted} strokeWidth="2.5" strokeLinecap="round" opacity="0.65" />
              <path d="M84 -38 Q90 -54 82 -68" stroke={PALETTE.muted} strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
            </g>

            <line x1="160" y1="442" x2="740" y2="442" stroke={PALETTE.borderWarm} strokeWidth="3" />
            <text
              x="450"
              y="520"
              textAnchor="middle"
              fill={PALETTE.ink}
              fontSize="26"
              fontWeight="800"
              fontFamily="Vazirmatn, sans-serif"
            >
              آخرین باری که با بی‌میلی و لبخند جور انتظار سرزده رو کشیدی؟
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};
