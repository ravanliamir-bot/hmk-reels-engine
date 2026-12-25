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
  bgColor: "#140A0E",
  glowColor: "#E11D48",
  glowStrength: 60,
  glowAnchor: "bottom-left",
  vignette: 48,
  compassShow: false,
  compassOp: 22,
  compassColor: "#9F1239",
  charFill: "#241118",
  charStroke: "#FFE4E6",
  charStrokeWidth: 2.5,
  heartColor: "#FECDD3",
  heartGlow: 86,
  pose: "shrug",
  charScale: 1.08,
  charSide: "right",
  openerTemplate: "E",
  coverThumbOffsetMs: 680,
  clShow: true,
  clStyle: "glass",
  spStyle: "minimal-badge",
  subStyle: "pill",
  cardAccent: "#FB7185",
  cardAlpha: 32,
  spWidth: 685,
  cl: { x: 520, y: 205 },
  ch: { x: 130, y: 310 },
  sp: { x: 40, y: 1125 },
  sub: { x: 59, y: 1410 },
};

export const hexToRgbString = (hex: string): string => {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = parseInt(full, 16);
  return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
};
