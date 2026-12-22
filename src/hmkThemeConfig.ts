export type HmkChecklistStyle = "glass" | "solid" | "minimal";
export type HmkSpotlightStyle = "gold-edge" | "glass-clean" | "accent-bar" | "minimal-badge";
export type HmkSubtitleStyle = "pill" | "bar" | "clean";
export type HmkActorPose = "open" | "calm" | "shrug" | "guard";

export interface HmkThemeConfig {
  bgColor: string;
  glowColor: string;
  glowStrength: number; // 0..60 (%)
  vignette: number; // 0..95 (%)
  compassShow: boolean;
  compassOp: number; // 5..100 (%)
  compassColor: string;
  charFill: string;
  charStroke: string;
  charStrokeWidth: number;
  heartColor: string;
  heartGlow: number; // 10..100 (%)
  pose: HmkActorPose;
  charScale: number;
  clShow: boolean;
  clStyle: HmkChecklistStyle;
  spStyle: HmkSpotlightStyle;
  subStyle: HmkSubtitleStyle;
  cardAccent: string;
  cardAlpha: number; // 20..98 (%)
  spWidth: number;
  cl: { x: number; y: number };
  ch: { x: number; y: number };
  sp: { x: number; y: number };
  sub: { x: number; y: number };
}

export const HMK_THEME: HmkThemeConfig = {
  bgColor: "#12110E",
  glowColor: "#EA580C",
  glowStrength: 17,
  vignette: 74,
  compassShow: true,
  compassOp: 35,
  compassColor: "#78716C",
  charFill: "#1C1917",
  charStroke: "#D6D3D1",
  charStrokeWidth: 3.0,
  heartColor: "#FB923C",
  heartGlow: 72,
  pose: "guard",
  charScale: 1.22,
  clShow: false,
  clStyle: "minimal",
  spStyle: "minimal-badge",
  subStyle: "clean",
  cardAccent: "#F59E0B",
  cardAlpha: 34,
  spWidth: 660,
  cl: { x: 565, y: 220 },
  ch: { x: 154, y: 285 },
  sp: { x: 40, y: 1125 },
  sub: { x: 59, y: 1405 },
};

export const hexToRgbString = (hex: string): string => {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean.split("").map((c) => c + c).join("")
      : clean;
  const num = parseInt(full, 16);
  return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
};
