import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export type DehghanSceneId =
  | "rail_and_torch"
  | "sacrifice_badge"
  | "burnout_vs_choice"
  | "calm_signal_lamp";

export interface HmkStoryDehghanSVGsProps {
  scene: DehghanSceneId;
  enterFrame?: number;
  width?: number;
  height?: number;
}

const PALETTE = {
  nightBg: "#1A222C",
  ridgeMid: "#2A3645",
  borderSoft: "#3E4E63",
  ivory: "#F2F5F8",
  muted: "#94A3B8",
  ember: "#D95F3B",
  gold: "#E9A84C",
  sage: "#6FA38D",
};

/**
 * Bespoke editorial inline SVGs for the «دهقان فداکار» narrative_story mode.
 * Zero neon/glow slop, Midnight Mountain / Ember contrast, safe bounds inside viewBox 0..900 x 0..640.
 */
export const HmkStoryDehghanSVGs: React.FC<HmkStoryDehghanSVGsProps> = ({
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

  const flamePulse = 1 + Math.sin(local * 0.28) * 0.08;
  const torchShift = interpolate(local, [0, 70], [-20, 12], {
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
          fill={PALETTE.nightBg}
          stroke={PALETTE.borderSoft}
          strokeWidth="2.5"
        />

        {scene === "rail_and_torch" && (
          <g>
            {/* Mountain ridge */}
            <path
              d="M16 420 L220 265 L400 375 L610 235 L884 410 L884 624 L16 624 Z"
              fill={PALETTE.ridgeMid}
            />
            {/* Railway tracks */}
            <line x1="80" y1="490" x2="820" y2="490" stroke={PALETTE.muted} strokeWidth="6" />
            <line x1="80" y1="518" x2="820" y2="518" stroke={PALETTE.muted} strokeWidth="6" />
            {[120, 210, 300, 390, 480, 570, 660, 750].map((x, idx) => (
              <line key={idx} x1={x} y1="484" x2={x} y2="524" stroke={PALETTE.borderSoft} strokeWidth="5" />
            ))}
            {/* Fallen boulder on rail */}
            <polygon
              points="520,492 558,426 628,434 652,492"
              fill={PALETTE.nightBg}
              stroke={PALETTE.muted}
              strokeWidth="3"
            />
            {/* Warm flame torch */}
            <g transform={`translate(${245 + torchShift}, 315) scale(${flamePulse})`}>
              <circle cx="0" cy="0" r="68" fill={PALETTE.ember} opacity="0.14" />
              <path
                d="M0 -48 Q32 -4 18 32 Q0 52 -18 32 Q-32 -4 0 -48 Z"
                fill={PALETTE.ember}
              />
              <path
                d="M0 -22 Q16 2 8 22 Q0 32 -8 22 Q-16 2 0 -22 Z"
                fill={PALETTE.gold}
              />
            </g>
            {/* Editorial badge */}
            <rect x="64" y="62" width="204" height="52" rx="14" fill={PALETTE.ember} />
            <text
              x="166"
              y="98"
              textAnchor="middle"
              fill={PALETTE.ivory}
              fontSize="26"
              fontWeight="800"
              fontFamily="Vazirmatn, sans-serif"
            >
              خطر واقعی
            </text>
            <text
              x="450"
              y="578"
              textAnchor="middle"
              fill={PALETTE.ivory}
              fontSize="25"
              fontWeight="700"
              fontFamily="Vazirmatn, sans-serif"
            >
              سنگ روی ریل و واکنش فوری در شب سرد
            </text>
          </g>
        )}

        {scene === "sacrifice_badge" && (
          <g>
            <rect
              x="210"
              y="108"
              width="480"
              height="380"
              rx="22"
              fill={PALETTE.ridgeMid}
              stroke={PALETTE.gold}
              strokeWidth="3.5"
            />
            <circle cx="450" cy="245" r="56" fill={PALETTE.nightBg} stroke={PALETTE.ember} strokeWidth="3.5" />
            <path
              d="M450 202 Q478 238 466 266 Q450 284 434 266 Q422 238 450 202 Z"
              fill={PALETTE.ember}
            />
            <text
              x="450"
              y="376"
              textAnchor="middle"
              fill={PALETTE.ivory}
              fontSize="30"
              fontWeight="800"
              fontFamily="Vazirmatn, sans-serif"
            >
              اوج فداکاری
            </text>
            <text
              x="450"
              y="420"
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

        {scene === "burnout_vs_choice" && (
          <g>
            <line
              x1="450"
              y1="92"
              x2="450"
              y2="548"
              stroke={PALETTE.borderSoft}
              strokeWidth="2.5"
              strokeDasharray="8 10"
            />
            {/* LEFT: Burning out as automatic rescuer */}
            <g transform="translate(230, 290)">
              <circle cx="0" cy="0" r="84" fill={PALETTE.ridgeMid} stroke={PALETTE.ember} strokeWidth="3.5" />
              <rect x="-14" y="-6" width="28" height="44" rx="5" fill={PALETTE.ivory} />
              <path
                d="M0 -44 Q18 -20 10 -6 Q0 2 -10 -6 Q-18 -20 0 -44 Z"
                fill={PALETTE.ember}
                transform={`scale(${flamePulse})`}
              />
              <text
                x="0"
                y="138"
                textAnchor="middle"
                fill={PALETTE.ember}
                fontSize="28"
                fontWeight="800"
                fontFamily="Vazirmatn, sans-serif"
              >
                سوختنِ همیشگی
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
                عادت به نجات دادن
              </text>
            </g>
            {/* RIGHT: Helping by calm choice */}
            <g transform="translate(670, 290)">
              <circle cx="0" cy="0" r="84" fill={PALETTE.ridgeMid} stroke={PALETTE.sage} strokeWidth="3.5" />
              <circle cx="0" cy="0" r="34" fill="none" stroke={PALETTE.sage} strokeWidth="5" />
              <line x1="-14" y1="0" x2="-4" y2="12" stroke={PALETTE.ivory} strokeWidth="5" strokeLinecap="round" />
              <line x1="-4" y1="12" x2="18" y2="-12" stroke={PALETTE.ivory} strokeWidth="5" strokeLinecap="round" />
              <text
                x="0"
                y="138"
                textAnchor="middle"
                fill={PALETTE.ivory}
                fontSize="28"
                fontWeight="800"
                fontFamily="Vazirmatn, sans-serif"
              >
                کمک از روی انتخاب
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
                با حفظ آرامش خودت
              </text>
            </g>
          </g>
        )}

        {scene === "calm_signal_lamp" && (
          <g>
            <line x1="160" y1="450" x2="740" y2="450" stroke={PALETTE.borderSoft} strokeWidth="4" />
            <rect x="438" y="290" width="24" height="160" rx="6" fill={PALETTE.muted} />
            <rect x="394" y="185" width="112" height="118" rx="18" fill={PALETTE.ridgeMid} stroke={PALETTE.gold} strokeWidth="3.5" />
            <circle cx="450" cy="244" r="30" fill={PALETTE.sage} />
            <text
              x="450"
              y="528"
              textAnchor="middle"
              fill={PALETTE.ivory}
              fontSize="25"
              fontWeight="800"
              fontFamily="Vazirmatn, sans-serif"
            >
              واقعا قطار داره از ریل خارج می‌شه؟
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};
