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
  bgColor: "#0B0812",
  glowColor: "#BE123C",
  glowStrength: 20,
  vignette: 70,
  compassShow: true,
  compassOp: 20,
  compassColor: "#3B1F2E",
  charFill: "#160F1D",
  charStroke: "#FFE4E6",
  charStrokeWidth: 2.2,
  heartColor: "#FB7185",
  heartGlow: 64,
  pose: "calm",
  charScale: 1.15,
  clShow: true,
  clStyle: "glass",
  spStyle: "accent-bar",
  subStyle: "clean",
  cardAccent: "#FB7185",
  cardAlpha: 22,
  spWidth: 660,
  cl: { x: 560, y: 215 },
  ch: { x: 152, y: 285 },
  sp: { x: 40, y: 1125 },
  sub: { x: 59, y: 1405 },
};

export const hexToRgbString = (hex: string): string => {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = parseInt(full, 16);
  return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
};
