export type HmkChecklistStyle = "glass" | "solid" | "minimal";
export type HmkSpotlightStyle = "gold-edge" | "glass-clean" | "accent-bar" | "minimal-badge";
export type HmkSubtitleStyle = "pill" | "bar" | "clean";
export type HmkActorPose = "open" | "calm" | "shrug" | "guard";
export type HmkOpenerTemplate = "A" | "B" | "C" | "D";
export type HmkGlowAnchor = "center" | "top-left" | "top-right" | "bottom-left" | "bottom-right";

export interface HmkThemeConfig {
  bgColor: string;
  glowColor: string;
  glowStrength: number;
  glowAnchor?: HmkGlowAnchor;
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
  charSide?: "center" | "left" | "right";
  openerTemplate?: HmkOpenerTemplate;
  coverThumbOffsetMs?: number;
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
  bgColor: "#051A14",
  glowColor: "#10B981",
  glowStrength: 64,
  glowAnchor: "top-right",
  vignette: 48,
  compassShow: true,
  compassOp: 26,
  compassColor: "#065F46",
  charFill: "#0A2820",
  charStroke: "#D1FAE5",
  charStrokeWidth: 2.6,
  heartColor: "#6EE7B7",
  heartGlow: 90,
  pose: "guard",
  charScale: 1.10,
  charSide: "left",
  openerTemplate: "D",
  coverThumbOffsetMs: 960,
  clShow: true,
  clStyle: "solid",
  spStyle: "accent-bar",
  subStyle: "bar",
  cardAccent: "#34D399",
  cardAlpha: 32,
  spWidth: 690,
  cl: { x: 55, y: 200 },
  ch: { x: 380, y: 300 },
  sp: { x: 40, y: 1125 },
  sub: { x: 59, y: 1410 },
};

export const hexToRgbString = (hex: string): string => {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = parseInt(full, 16);
  return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
};
