import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export type KobraSceneId =
  | "rain_book"
  | "neat_books"
  | "promise_cycle"
  | "pause_mirror";

export interface HmkStoryKobraSVGsProps {
  scene: KobraSceneId;
  enterFrame?: number;
  width?: number;
  height?: number;
}

const PALETTE = {
  bgMist: "#EEF3F6",
  borderMist: "#CFDCE5",
  ink: "#1E2B37",
  inkSoft: "#415466",
  muted: "#6E8294",
  rainBlue: "#3B6E8C",
  rainSoft: "#D5E4ED",
  amber: "#C88A4B",
  cream: "#FFFFFF",
  sage: "#567D6C",
};

/**
 * Bespoke editorial inline SVGs for the «تصمیم کبری» narrative_story mode.
 * Zero neon/glow slop, Rainy Slate editorial contrast, safe bounds inside viewBox 0..900 x 0..640.
 */
export const HmkStoryKobraSVGs: React.FC<HmkStoryKobraSVGsProps> = ({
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

  const rainOffset = (local * 5) % 48;
  const loopAngle = interpolate(local, [0, 120], [0, 360], {
    extrapolateRight: "wrap",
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
          fill={PALETTE.bgMist}
          stroke={PALETTE.borderMist}
          strokeWidth="2.5"
        />

        {scene === "rain_book" && (
          <g>
            {/* Minimal tree canopy */}
            <rect x="650" y="210" width="26" height="280" rx="8" fill={PALETTE.inkSoft} />
            <circle cx="663" cy="175" r="78" fill={PALETTE.rainSoft} stroke={PALETTE.rainBlue} strokeWidth="3" />

            {/* Diagonal raindrops */}
            {[160, 240, 320, 400, 480, 560].map((x, idx) => (
              <line
                key={idx}
                x1={x}
                y1={96 + ((rainOffset + idx * 17) % 48)}
                x2={x - 16}
                y2={132 + ((rainOffset + idx * 17) % 48)}
                stroke={PALETTE.rainBlue}
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.65"
              />
            ))}

            {/* Open book left on ground */}
            <g transform="translate(220, 370)">
              <path
                d="M0 40 Q105 18 160 54 L160 112 Q95 76 0 98 Z"
                fill={PALETTE.cream}
                stroke={PALETTE.ink}
                strokeWidth="3.5"
              />
              <path
                d="M320 40 Q215 18 160 54 L160 112 Q225 76 320 98 Z"
                fill={PALETTE.cream}
                stroke={PALETTE.ink}
                strokeWidth="3.5"
              />
              <line x1="160" y1="54" x2="160" y2="112" stroke={PALETTE.amber} strokeWidth="4" />
            </g>

            {/* Editorial badge */}
            <rect x="64" y="62" width="196" height="52" rx="14" fill={PALETTE.rainBlue} />
            <text
              x="162"
              y="98"
              textAnchor="middle"
              fill={PALETTE.cream}
              fontSize="26"
              fontWeight="800"
              fontFamily="Vazirmatn, sans-serif"
            >
              شب بارونی
            </text>

            <text
              x="450"
              y="558"
              textAnchor="middle"
              fill={PALETTE.inkSoft}
              fontSize="26"
              fontWeight="700"
              fontFamily="Vazirmatn, sans-serif"
            >
              کتاب خیس‌شده زیر درخت و قرار صبحگاهی
            </text>
          </g>
        )}

        {scene === "neat_books" && (
          <g>
            {/* Clean morning shelf / framed badge */}
            <rect
              x="210"
              y="108"
              width="480"
              height="380"
              rx="22"
              fill={PALETTE.cream}
              stroke={PALETTE.rainBlue}
              strokeWidth="4"
            />
            {/* Stacked neat books */}
            <g transform="translate(310, 210)">
              <rect x="0" y="96" width="280" height="44" rx="8" fill={PALETTE.rainBlue} />
              <rect x="20" y="50" width="240" height="42" rx="8" fill={PALETTE.amber} />
              <rect x="44" y="8" width="192" height="38" rx="8" fill={PALETTE.sage} />
            </g>
            <text
              x="450"
              y="404"
              textAnchor="middle"
              fill={PALETTE.ink}
              fontSize="30"
              fontWeight="800"
              fontFamily="Vazirmatn, sans-serif"
            >
              نظم و تصمیم درست
            </text>
            <text
              x="450"
              y="446"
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

        {scene === "promise_cycle" && (
          <g>
            <line
              x1="450"
              y1="92"
              x2="450"
              y2="548"
              stroke={PALETTE.borderMist}
              strokeWidth="2.5"
              strokeDasharray="8 10"
            />

            {/* LEFT: Repeating promise loop */}
            <g transform="translate(230, 290)">
              <circle
                cx="0"
                cy="0"
                r="82"
                fill={PALETTE.rainSoft}
                stroke={PALETTE.rainBlue}
                strokeWidth="4"
                strokeDasharray="18 10"
                transform={`rotate(${loopAngle})`}
              />
              <text
                x="0"
                y="10"
                textAnchor="middle"
                fill={PALETTE.ink}
                fontSize="24"
                fontWeight="800"
                fontFamily="Vazirmatn, sans-serif"
              >
                از فردا
              </text>
              <text
                x="0"
                y="138"
                textAnchor="middle"
                fill={PALETTE.rainBlue}
                fontSize="28"
                fontWeight="800"
                fontFamily="Vazirmatn, sans-serif"
              >
                قول عجولانه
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
                تکرار همان داستان
              </text>
            </g>

            {/* RIGHT: Seeing the real cause */}
            <g transform="translate(670, 290)">
              <circle
                cx="0"
                cy="0"
                r="82"
                fill={PALETTE.cream}
                stroke={PALETTE.sage}
                strokeWidth="3.5"
              />
              <circle cx="0" cy="-6" r="24" stroke={PALETTE.sage} strokeWidth="5" fill="none" />
              <line x1="18" y1="12" x2="38" y2="32" stroke={PALETTE.sage} strokeWidth="5" strokeLinecap="round" />
              <text
                x="0"
                y="138"
                textAnchor="middle"
                fill={PALETTE.ink}
                fontSize="28"
                fontWeight="800"
                fontFamily="Vazirmatn, sans-serif"
              >
                دیدن علت اصلی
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
                کی و چرا حواس پرت شد
              </text>
            </g>
          </g>
        )}

        {scene === "pause_mirror" && (
          <g>
            {/* Minimal calm pause symbol */}
            <circle cx="450" cy="268" r="108" fill={PALETTE.cream} stroke={PALETTE.rainBlue} strokeWidth="4" />
            <rect x="414" y="218" width="22" height="100" rx="8" fill={PALETTE.rainBlue} />
            <rect x="464" y="218" width="22" height="100" rx="8" fill={PALETTE.amber} />
            <line x1="180" y1="448" x2="720" y2="448" stroke={PALETTE.borderMist} strokeWidth="3" />
            <text
              x="450"
              y="524"
              textAnchor="middle"
              fill={PALETTE.ink}
              fontSize="26"
              fontWeight="800"
              fontFamily="Vazirmatn, sans-serif"
            >
              یه لحظه بایست و ببین دقیقا کی حواست پرت شده
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};
