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
  bgColor: "#060B14",
  glowColor: "#0284C7",
  glowStrength: 20,
  vignette: 68,
  compassShow: true,
  compassOp: 20,
  compassColor: "#162A3E",
  charFill: "#0A1422",
  charStroke: "#E0F2FE",
  charStrokeWidth: 2.2,
  heartColor: "#0EA5E9",
  heartGlow: 64,
  pose: "guard",
  charScale: 1.15,
  clShow: true,
  clStyle: "minimal",
  spStyle: "glass-clean",
  subStyle: "clean",
  cardAccent: "#38BDF8",
  cardAlpha: 20,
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
