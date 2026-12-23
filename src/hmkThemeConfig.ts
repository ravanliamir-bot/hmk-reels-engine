export type HmkChecklistStyle = "glass" | "solid" | "minimal";
export type HmkSpotlightStyle = "gold-edge" | "glass-clean" | "accent-bar" | "minimal-badge";
export type HmkSubtitleStyle = "pill" | "bar" | "clean";
export type HmkActorPose = "open" | "calm" | "shrug" | "guard";

export interface HmkThemeConfig {
  bgColor: string;
  glowColor: string;
  glowStrength: number;
  vignette: number;
  compassShow: boolean;
  compassOp: number;
  compassColor: string;
  charFill: string;
  charStroke: string;
  charStrokeWidth: number;
  heartColor: string;
  heartGlow: number;
  pose: HmkActorPose;
  charScale: number;
  clShow: boolean;
  clStyle: HmkChecklistStyle;
  spStyle: HmkSpotlightStyle;
  subStyle: HmkSubtitleStyle;
  cardAccent: string;
  cardAlpha: number;
  spWidth: number;
  cl: { x: number; y: number };
  ch: { x: number; y: number };
  sp: { x: number; y: number };
  sub: { x: number; y: number };
}

export const HMK_THEME: HmkThemeConfig = {
  bgColor: "#050E0C",
  glowColor: "#059669",
  glowStrength: 18,
  vignette: 68,
  compassShow: true,
  compassOp: 18,
  compassColor: "#1E3A34",
  charFill: "#0D1F1B",
  charStroke: "#D1FAE5",
  charStrokeWidth: 2.2,
  heartColor: "#34D399",
  heartGlow: 62,
  pose: "shrug",
  charScale: 1.15,
  clShow: true,
  clStyle: "minimal",
  spStyle: "minimal-badge",
  subStyle: "clean",
  cardAccent: "#34D399",
  cardAlpha: 18,
  spWidth: 640,
  cl: { x: 565, y: 220 },
  ch: { x: 154, y: 285 },
  sp: { x: 40, y: 1125 },
  sub: { x: 59, y: 1405 },
};

export const hexToRgbString = (hex: string): string => {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = parseInt(full, 16);
  return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
};
