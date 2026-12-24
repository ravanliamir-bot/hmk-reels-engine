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
  bgColor: "#0D1530",
  glowColor: "#6366F1",
  glowStrength: 62,
  glowAnchor: "top-left",
  vignette: 52,
  compassShow: false,
  compassOp: 22,
  compassColor: "#312E81",
  charFill: "#131C3A",
  charStroke: "#E0E7FF",
  charStrokeWidth: 2.6,
  heartColor: "#FBBF24",
  heartGlow: 86,
  pose: "calm",
  charScale: 1.12,
  charSide: "right",
  openerTemplate: "D",
  coverThumbOffsetMs: 1120,
  clShow: true,
  clStyle: "glass",
  spStyle: "accent-bar",
  subStyle: "pill",
  cardAccent: "#FBBF24",
  cardAlpha: 30,
  spWidth: 680,
  cl: { x: 520, y: 205 },
  ch: { x: 120, y: 310 },
  sp: { x: 40, y: 1120 },
  sub: { x: 59, y: 1410 },
};

export const hexToRgbString = (hex: string): string => {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = parseInt(full, 16);
  return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
};
