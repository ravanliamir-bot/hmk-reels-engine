import React from "react";

export type HasanakSceneKey =
  | "empty_farmyard"
  | "old_textbook"
  | "unanswered_wait"
  | "home_return";

export interface HasanakSceneProps {
  scene: HasanakSceneKey;
  progress: number;
  width?: number;
  height?: number;
}

const PALETTE = {
  skyTop: "#1D2824",
  skyMid: "#2A3932",
  skyLow: "#3E4C41",
  duskGold: "#D4A373",
  softAmber: "#E9C46A",
  cream: "#F4EFE6",
  stone: "#8D9B93",
  wood: "#5C4332",
  woodDark: "#3B2A1F",
  sage: "#6B8270",
  clay: "#A46B53",
  mutedInk: "#18211E",
};

export const HmkStoryHasanakSVG: React.FC<HasanakSceneProps> = ({
  scene,
  progress,
  width = 900,
  height = 640,
}) => {
  const p = Math.max(0, Math.min(1, progress));
  const sway = Math.sin(p * Math.PI * 2) * 3;
  const fade = 0.72 + Math.sin(p * Math.PI * 2) * 0.14;

  return (
    <div dir="rtl" lang="fa" style={{ width: "100%" }}>
      <svg
        viewBox="0 0 900 640"
        width={width}
        height={height}
        lang="fa"
        direction="rtl"
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: "block", width: "100%", height: "auto", direction: "rtl" }}
      >
        <defs>
          <linearGradient id="hasanakSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={PALETTE.skyTop} />
            <stop offset="60%" stopColor={PALETTE.skyMid} />
            <stop offset="100%" stopColor={PALETTE.skyLow} />
          </linearGradient>
          <linearGradient id="hasanakPath" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={PALETTE.duskGold} stopOpacity="0.45" />
            <stop offset="100%" stopColor={PALETTE.wood} stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="hasanakLight" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={PALETTE.softAmber} stopOpacity="0.34" />
            <stop offset="100%" stopColor={PALETTE.duskGold} stopOpacity="0.04" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="900" height="640" rx="28" fill="url(#hasanakSky)" />

        {scene === "empty_farmyard" && (
          <g>
            <path
              d="M0 365 Q180 310 380 345 T900 325 L900 640 L0 640 Z"
              fill="#23302A"
            />
            <g fill={PALETTE.duskGold} opacity="0.28">
              <rect x="70" y="302" width="14" height="36" rx="2" />
              <rect x="88" y="286" width="18" height="52" rx="2" />
              <rect x="110" y="310" width="16" height="28" rx="2" />
            </g>
            <path
              d="M100 342 Q260 400 390 455 T560 640 L370 640 Q320 485 210 420 Q130 375 88 342 Z"
              fill="url(#hasanakPath)"
            />
            <g stroke={PALETTE.wood} strokeWidth="6" strokeLinecap="round" opacity="0.85">
              <line x1="480" y1="380" x2="860" y2="380" />
              <line x1="480" y1="418" x2="860" y2="418" />
              <line x1="510" y1="358" x2="510" y2="452" />
              <line x1="600" y1="358" x2="600" y2="452" />
              <line x1="690" y1="358" x2="690" y2="452" />
              <line x1="780" y1="358" x2="780" y2="452" />
            </g>
            <g fill={PALETTE.mutedInk} opacity="0.92">
              <ellipse cx="640" cy="495" rx="44" ry="26" />
              <circle cx="595" cy="482" r="14" />
              <rect x="615" y="516" width="6" height="24" rx="2" />
              <rect x="658" y="516" width="6" height="24" rx="2" />
              <ellipse cx="510" cy="342" rx="18" ry="12" />
              <circle cx="496" cy="328" r="7" />
              <path d="M524 338 Q544 324 538 348" fill="none" stroke={PALETTE.mutedInk} strokeWidth="5" />
              <rect x="705" y="458" width="96" height="52" rx="20" />
              <rect x="682" y="446" width="32" height="28" rx="10" />
              <rect x="720" y="504" width="8" height="36" rx="3" />
              <rect x="776" y="504" width="8" height="36" rx="3" />
            </g>
            <line x1="255" y1="340" x2="255" y2="535" stroke={PALETTE.woodDark} strokeWidth="8" />
            <circle cx="255" cy="342" r="16" fill={PALETTE.softAmber} opacity={fade * 0.45} />
            <circle cx="255" cy="342" r="6" fill={PALETTE.cream} opacity="0.9" />
            <text
              x="420"
              y={220 + sway}
              textAnchor="middle"
              fill={PALETTE.softAmber}
              fontSize="74"
              fontWeight="700"
              opacity="0.88"
              style={{ fontFamily: "Vazirmatn, sans-serif" }}
            >
              ؟
            </text>
            <text
              x="450"
              y="108"
              textAnchor="middle"
              fill={PALETTE.cream}
              fontSize="36"
              fontWeight="700"
              style={{ fontFamily: "Vazirmatn, sans-serif" }}
            >
              حسنک کجایی؟
            </text>
          </g>
        )}

        {scene === "old_textbook" && (
          <g>
            <rect x="0" y="470" width="900" height="170" fill={PALETTE.woodDark} opacity="0.65" />
            <g transform="translate(150, 145)">
              <rect x="0" y="0" width="600" height="360" rx="18" fill={PALETTE.wood} />
              <rect x="18" y="16" width="276" height="328" rx="10" fill={PALETTE.cream} opacity="0.94" />
              <rect x="306" y="16" width="276" height="328" rx="10" fill="#ECE4D5" opacity="0.94" />
              <line x1="300" y1="12" x2="300" y2="348" stroke={PALETTE.woodDark} strokeWidth="5" opacity="0.55" />
              <g fill={PALETTE.stone} opacity="0.72">
                <rect x="52" y="72" width="190" height="10" rx="5" />
                <rect x="52" y="102" width="210" height="10" rx="5" />
                <rect x="52" y="132" width="165" height="10" rx="5" />
                <rect x="52" y="176" width="198" height="10" rx="5" />
                <rect x="52" y="206" width="175" height="10" rx="5" />
              </g>
              <path
                d="M326 238 Q410 180 480 218 T562 204 L562 316 L326 316 Z"
                fill={PALETTE.sage}
                opacity="0.45"
              />
              <path
                d="M350 316 Q420 265 480 220"
                fill="none"
                stroke={PALETTE.clay}
                strokeWidth="6"
                strokeDasharray="10 8"
                opacity="0.85"
              />
              <circle cx="518" cy="112" r="24" fill={PALETTE.duskGold} opacity="0.55" />
            </g>
            <text
              x="450"
              y="96"
              textAnchor="middle"
              fill={PALETTE.cream}
              fontSize="34"
              fontWeight="700"
              style={{ fontFamily: "Vazirmatn, sans-serif" }}
            >
              یک قصه ساده با حس دلتنگی
            </text>
          </g>
        )}

        {scene === "unanswered_wait" && (
          <g>
            <line x1="450" y1="130" x2="450" y2="560" stroke={PALETTE.stone} strokeWidth="2" strokeDasharray="8 10" opacity="0.45" />
            <g transform="translate(80, 190)">
              <rect x="0" y="0" width="300" height="72" rx="22" fill={PALETTE.sage} opacity="0.28" stroke={PALETTE.stone} strokeWidth="2" />
              <rect x="34" y="26" width="180" height="10" rx="5" fill={PALETTE.cream} opacity="0.7" />
              <rect x="74" y="46" width="140" height="8" rx="4" fill={PALETTE.stone} opacity="0.55" />
              <rect x="36" y="106" width="264" height="68" rx="22" fill={PALETTE.clay} opacity="0.24" stroke={PALETTE.duskGold} strokeWidth="2" />
              <rect x="72" y="132" width="160" height="10" rx="5" fill={PALETTE.cream} opacity="0.65" />
              <circle cx="150" cy="252" r="36" fill="none" stroke={PALETTE.softAmber} strokeWidth="3" strokeDasharray="8 6" opacity={fade} />
              <text
                x="150"
                y="264"
                textAnchor="middle"
                fill={PALETTE.softAmber}
                fontSize="30"
                fontWeight="700"
                style={{ fontFamily: "Vazirmatn, sans-serif" }}
              >
                ...
              </text>
              <text
                x="150"
                y="330"
                textAnchor="middle"
                fill={PALETTE.cream}
                fontSize="24"
                style={{ fontFamily: "Vazirmatn, sans-serif" }}
              >
                پیام‌های قدیمی و انتظار
              </text>
            </g>
            <g transform="translate(520, 175)">
              <rect x="115" y="10" width="145" height="250" rx="8" fill={PALETTE.mutedInk} stroke={PALETTE.duskGold} strokeWidth="3" opacity="0.9" />
              <polygon points="115,10 198,28 198,242 115,260" fill="url(#hasanakLight)" />
              <g stroke={PALETTE.duskGold} strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.86">
                <line x1="60" y1="150" x2="60" y2="265" />
                <line x1="128" y1="205" x2="128" y2="265" />
                <line x1="60" y1="205" x2="134" y2="205" />
              </g>
              <text
                x="145"
                y="345"
                textAnchor="middle"
                fill={PALETTE.cream}
                fontSize="24"
                style={{ fontFamily: "Vazirmatn, sans-serif" }}
              >
                خداحافظی ناتمام
              </text>
            </g>
            <text
              x="450"
              y="96"
              textAnchor="middle"
              fill={PALETTE.softAmber}
              fontSize="34"
              fontWeight="700"
              style={{ fontFamily: "Vazirmatn, sans-serif" }}
            >
              بلاتکلیفی در رفتن بی‌توضیح
            </text>
          </g>
        )}

        {scene === "home_return" && (
          <g>
            <circle cx="450" cy="245" r="190" fill={PALETTE.softAmber} opacity="0.14" />
            <path d="M0 445 Q450 385 900 445 L900 640 L0 640 Z" fill="#26362E" />
            <g fill={PALETTE.cream} opacity="0.72">
              <ellipse cx="450" cy="575" rx="34" ry="12" />
              <ellipse cx="442" cy="532" rx="28" ry="10" />
              <ellipse cx="458" cy="492" rx="24" ry="9" />
              <ellipse cx="450" cy="458" rx="19" ry="7" />
            </g>
            <g transform="translate(330, 225)">
              <polygon points="120,0 240,90 0,90" fill={PALETTE.clay} opacity="0.88" />
              <rect x="24" y="90" width="192" height="145" rx="6" fill={PALETTE.wood} opacity="0.92" />
              <rect x="92" y="138" width="56" height="97" rx="8" fill={PALETTE.woodDark} />
              <rect x="44" y="128" width="32" height="36" rx="4" fill={PALETTE.softAmber} opacity={fade} />
              <rect x="164" y="128" width="32" height="36" rx="4" fill={PALETTE.softAmber} opacity={fade} />
            </g>
            <ellipse cx="180" cy="410" rx="26" ry="74" fill={PALETTE.sage} opacity="0.58" />
            <ellipse cx="720" cy="400" rx="28" ry="82" fill={PALETTE.sage} opacity="0.58" />
            <text
              x="450"
              y="102"
              textAnchor="middle"
              fill={PALETTE.cream}
              fontSize="35"
              fontWeight="700"
              style={{ fontFamily: "Vazirmatn, sans-serif" }}
            >
              جای خودت تو زندگی خودت
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};
