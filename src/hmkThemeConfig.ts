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
  bgColor: "#0C0A09",
  glowColor: "#D97706",
  glowStrength: 21,
  vignette: 72,
  compassShow: true,
  compassOp: 22,
  compassColor: "#44403C",
  charFill: "#1C1917",
  charStroke: "#FEF3C7",
  charStrokeWidth: 2.5,
  heartColor: "#FBBF24",
  heartGlow: 70,
  pose: "open",
  charScale: 1.15,
  clShow: true,
  clStyle: "glass",
  spStyle: "gold-edge",
  subStyle: "pill",
  cardAccent: "#F59E0B",
  cardAlpha: 28,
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
