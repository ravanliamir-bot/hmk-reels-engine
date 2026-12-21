import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { HMK_THEME } from "./hmkThemeConfig";

export type HmkVisualSymbol =
  | "battery_drain"
  | "shield"
  | "bandage"
  | "anchor"
  | "spark"
  | "unlocked_gate";

interface HmkVisualMetaphorProps {
  symbol: HmkVisualSymbol;
  x?: number;
  y?: number;
  color?: string;
  size?: number;
  enterFrame?: number;
}

/**
 * Lightweight vector visual metaphor rendered above the character's head
 * so even a non-Persian speaker immediately grasps the emotional beat.
 */
export const HmkVisualMetaphor: React.FC<HmkVisualMetaphorProps> = ({
  symbol,
  x = 420,
  y = 148,
  color = HMK_THEME.cardAccent,
  size = 86,
  enterFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const local = Math.max(0, frame - enterFrame);
  const opacity = interpolate(local, [0, 14], [0, 0.92], {
    easing: Easing.bezier(0.22, 1, 0.36, 1),
    extrapolateRight: "clamp",
  });
  const liftY = interpolate(local, [0, 16], [18, 0], {
    easing: Easing.bezier(0.22, 1, 0.36, 1),
    extrapolateRight: "clamp",
  }) + Math.sin(frame / 22) * 5;

  const stroke = color;
  const cyan = HMK_THEME.charStroke;

  const renderIcon = () => {
    switch (symbol) {
      case "battery_drain":
        return (
          <g>
            <rect x="14" y="28" width="62" height="34" rx="7" fill="none" stroke={stroke} strokeWidth="3.5" />
            <rect x="78" y="38" width="6" height="14" rx="2" fill={stroke} />
            <rect x="22" y="36" width="16" height="18" rx="3" fill="#EF4444" />
          </g>
        );
      case "shield":
        return (
          <path
            d="M48 14 L78 26 V48 C78 65 64 76 48 82 C32 76 18 65 18 48 V26 Z"
            fill="none"
            stroke={cyan}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        );
      case "bandage":
        return (
          <g transform="rotate(-24 48 48)">
            <rect x="16" y="34" width="64" height="28" rx="14" fill="none" stroke={stroke} strokeWidth="3.5" />
            <line x1="36" y1="34" x2="36" y2="62" stroke={cyan} strokeWidth="2.5" />
            <line x1="60" y1="34" x2="60" y2="62" stroke={cyan} strokeWidth="2.5" />
          </g>
        );
      case "anchor":
        return (
          <g fill="none" stroke={cyan} strokeWidth="3.5" strokeLinecap="round">
            <circle cx="48" cy="22" r="7" />
            <line x1="48" y1="29" x2="48" y2="74" />
            <line x1="32" y1="42" x2="64" y2="42" />
            <path d="M26 58 C26 70 36 76 48 76 C60 76 70 70 70 58" />
          </g>
        );
      case "spark":
        return (
          <path
            d="M48 12 L56 38 L82 48 L56 58 L48 84 L40 58 L14 48 L40 38 Z"
            fill="none"
            stroke={stroke}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        );
      case "unlocked_gate":
        return (
          <g fill="none" stroke={stroke} strokeWidth="3.5" strokeLinecap="round">
            <rect x="24" y="42" width="48" height="36" rx="8" />
            <path d="M36 42 V28 C36 18 58 18 60 28" />
            <circle cx="48" cy="60" r="4" fill={stroke} />
          </g>
        );
    }
  };

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: size,
        height: size,
        opacity,
        transform: `translateY(${liftY}px)`,
        pointerEvents: "none",
        filter: `drop-shadow(0 0 16px ${stroke}66)`,
      }}
    >
      <svg width={size} height={size} viewBox="0 0 96 96">
        {renderIcon()}
      </svg>
    </div>
  );
};
