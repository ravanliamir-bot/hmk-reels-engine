export type HmkChecklistStyle = "glass" | "solid" | "minimal";
export type HmkSpotlightStyle = "gold-edge" | "glass-clean" | "accent-bar" | "minimal-badge";
export type HmkSubtitleStyle = "pill" | "bar" | "clean";
export type HmkActorPose = "open" | "calm" | "shrug" | "guard";
export type HmkOpenerTemplate = "A" | "B" | "C" | "D" | "E" | "F";
export type HmkOpenerMode = "kinetic_typography" | "contrast_card" | "actor_stage";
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
  openerMode?: HmkOpenerMode;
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
  bgColor: "#0E1F22",
  glowColor: "#5DA699",
  glowStrength: 34,
  glowAnchor: "top-right",
  vignette: 32,
  compassShow: true,
  compassOp: 16,
  compassColor: "#2E6058",
  charFill: "#142B30",
  charStroke: "#CBE3DE",
  charStrokeWidth: 2.6,
  heartColor: "#D99262",
  heartGlow: 72,
  pose: "open",
  charScale: 0.96,
  charSide: "center",
  openerTemplate: "D",
  openerMode: "contrast_card",
  coverThumbOffsetMs: 900,
  clShow: true,
  clStyle: "glass",
  spStyle: "accent-bar",
  subStyle: "bar",
  cardAccent: "#C87D4B",
  cardAlpha: 38,
  spWidth: 680,
  cl: { x: 48, y: 215 },
  ch: { x: 140, y: 560 },
  sp: { x: 52, y: 1120 },
  sub: { x: 59, y: 1410 },
};

export const hexToRgbString = (hex: string): string => {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = parseInt(full, 16);
  return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
};
