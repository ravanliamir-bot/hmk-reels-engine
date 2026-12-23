import React from "react";
import { noise2D } from "@remotion/noise";
import { evolvePath } from "@remotion/paths";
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

const HALO_RING_D = "M 48 4 A 44 44 0 1 1 47.99 4";
const SHIELD_D = "M48 14 L78 26 V48 C78 65 64 76 48 82 C32 76 18 65 18 48 V26 Z";
const ANCHOR_ARC_D = "M26 58 C26 70 36 76 48 76 C60 76 70 70 70 58";
const SPARK_D = "M48 12 L56 38 L82 48 L56 58 L48 84 L40 58 L14 48 L40 38 Z";
const GATE_SHACKLE_D = "M36 42 V28 C36 18 58 18 60 28";

/**
 * Lightweight vector visual metaphor rendered above the character's head
 * with live @remotion/paths stroke drawing and organic @remotion/noise float.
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
  const easeOut = Easing.bezier(0.22, 1, 0.36, 1);

  const opacity = interpolate(local, [0, 12], [0, 0.94], {
    easing: easeOut,
    extrapolateRight: "clamp",
  });
  const drawProgress = interpolate(local, [0, 22], [0, 1], {
    easing: easeOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fillOpacity = interpolate(local, [10, 24], [0, 1], {
    easing: easeOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const liftY =
    interpolate(local, [0, 16], [16, 0], {
      easing: easeOut,
      extrapolateRight: "clamp",
    }) +
    noise2D(`hmk-vm-y-${symbol}`, frame * 0.018, 0) * 5;
  const driftX = noise2D(`hmk-vm-x-${symbol}`, frame * 0.012, 3.1) * 3;

  const stroke = color;
  const cyan = HMK_THEME.charStroke;
  const haloEvolution = evolvePath(drawProgress, HALO_RING_D);

  const renderIcon = () => {
    switch (symbol) {
      case "battery_drain":
        return (
          <g>
            <rect
              x="14"
              y="28"
              width="62"
              height="34"
              rx="7"
              fill="none"
              stroke={stroke}
              strokeWidth="3.5"
              strokeDasharray={190}
              strokeDashoffset={190 * (1 - drawProgress)}
            />
            <rect
              x="78"
              y="38"
              width="6"
              height="14"
              rx="2"
              fill={stroke}
              opacity={fillOpacity}
            />
            <rect
              x="22"
              y="36"
              width="16"
              height="18"
              rx="3"
              fill="#EF4444"
              opacity={fillOpacity}
            />
          </g>
        );
      case "shield": {
        const evo = evolvePath(drawProgress, SHIELD_D);
        return (
          <path
            d={SHIELD_D}
            fill="none"
            stroke={cyan}
            strokeWidth="3.5"
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeDasharray={evo.strokeDasharray}
            strokeDashoffset={evo.strokeDashoffset}
          />
        );
      }
      case "bandage":
        return (
          <g transform="rotate(-24 48 48)">
            <rect
              x="16"
              y="34"
              width="64"
              height="28"
              rx="14"
              fill="none"
              stroke={stroke}
              strokeWidth="3.5"
              strokeDasharray={184}
              strokeDashoffset={184 * (1 - drawProgress)}
            />
            <line
              x1="36"
              y1="34"
              x2="36"
              y2="62"
              stroke={cyan}
              strokeWidth="2.5"
              opacity={fillOpacity}
            />
            <line
              x1="60"
              y1="34"
              x2="60"
              y2="62"
              stroke={cyan}
              strokeWidth="2.5"
              opacity={fillOpacity}
            />
          </g>
        );
      case "anchor": {
        const evo = evolvePath(drawProgress, ANCHOR_ARC_D);
        return (
          <g fill="none" stroke={cyan} strokeWidth="3.5" strokeLinecap="round">
            <circle cx="48" cy="22" r="7" opacity={fillOpacity} />
            <line x1="48" y1="29" x2="48" y2="74" opacity={drawProgress} />
            <line x1="32" y1="42" x2="64" y2="42" opacity={fillOpacity} />
            <path
              d={ANCHOR_ARC_D}
              strokeDasharray={evo.strokeDasharray}
              strokeDashoffset={evo.strokeDashoffset}
            />
          </g>
        );
      }
      case "spark": {
        const evo = evolvePath(drawProgress, SPARK_D);
        return (
          <path
            d={SPARK_D}
            fill="none"
            stroke={stroke}
            strokeWidth="3.5"
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeDasharray={evo.strokeDasharray}
            strokeDashoffset={evo.strokeDashoffset}
          />
        );
      }
      case "unlocked_gate": {
        const evo = evolvePath(drawProgress, GATE_SHACKLE_D);
        return (
          <g fill="none" stroke={stroke} strokeWidth="3.5" strokeLinecap="round">
            <rect
              x="24"
              y="42"
              width="48"
              height="36"
              rx="8"
              strokeDasharray={168}
              strokeDashoffset={168 * (1 - drawProgress)}
            />
            <path
              d={GATE_SHACKLE_D}
              strokeDasharray={evo.strokeDasharray}
              strokeDashoffset={evo.strokeDashoffset}
            />
            <circle cx="48" cy="60" r="4" fill={stroke} opacity={fillOpacity} />
          </g>
        );
      }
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
        transform: `translate3d(${driftX}px, ${liftY}px, 0)`,
        pointerEvents: "none",
        filter: `drop-shadow(0 0 16px ${stroke}66)`,
      }}
    >
      <svg width={size} height={size} viewBox="0 0 96 96">
        <path
          d={HALO_RING_D}
          fill="none"
          stroke={stroke}
          strokeWidth="1.2"
          strokeOpacity={0.28}
          strokeDasharray={haloEvolution.strokeDasharray}
          strokeDashoffset={haloEvolution.strokeDashoffset}
        />
        {renderIcon()}
      </svg>
    </div>
  );
};
