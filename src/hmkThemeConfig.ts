export type HmkChecklistStyle = "glass" | "solid" | "minimal";
export type HmkSpotlightStyle = "gold-edge" | "glass-clean" | "accent-bar" | "minimal-badge";
export type HmkSubtitleStyle = "pill" | "bar" | "clean";
export type HmkActorPose = "open" | "calm" | "shrug" | "guard";
export type HmkOpenerTemplate = "A" | "B" | "C" | "D" | "E" | "F";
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
  bgColor: "#071412",
  glowColor: "#34D399",
  glowStrength: 66,
  glowAnchor: "bottom-right",
  vignette: 42,
  compassShow: true,
  compassOp: 24,
  compassColor: "#059669",
  charFill: "#0F2925",
  charStroke: "#D1FAE5",
  charStrokeWidth: 2.6,
  heartColor: "#FDE68A",
  heartGlow: 88,
  pose: "open",
  charScale: 1.09,
  charSide: "left",
  openerTemplate: "A",
  coverThumbOffsetMs: 660,
  clShow: true,
  clStyle: "glass",
  spStyle: "accent-bar",
  subStyle: "bar",
  cardAccent: "#FBBF24",
  cardAlpha: 36,
  spWidth: 665,
  cl: { x: 510, y: 208 },
  ch: { x: 120, y: 310 },
  sp: { x: 48, y: 1120 },
  sub: { x: 59, y: 1410 },
};

export const hexToRgbString = (hex: string): string => {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = parseInt(full, 16);
  return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
};
