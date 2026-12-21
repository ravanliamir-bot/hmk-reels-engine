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
  bgColor: "#071210",
  glowColor: "#F5B942",
  glowStrength: 16,
  vignette: 76,
  compassShow: true,
  compassOp: 100,
  compassColor: "#F5B942",
  charFill: "#111827",
  charStroke: "#38BDF8",
  charStrokeWidth: 3.5,
  heartColor: "#FBBF24",
  heartGlow: 71,
  pose: "open",
  charScale: 1.19,
  clShow: true,
  clStyle: "minimal",
  spStyle: "glass-clean",
  subStyle: "clean",
  cardAccent: "#F5B942",
  cardAlpha: 32,
  spWidth: 590,
  cl: { x: 565, y: 220 },
  ch: { x: 154, y: 295 },
  sp: { x: 40, y: 1129 },
  sub: { x: 59, y: 1402 },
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
