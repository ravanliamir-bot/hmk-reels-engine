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
  bgColor: "#160812",
  glowColor: "#E11D48",
  glowStrength: 60,
  glowAnchor: "top-right",
  vignette: 54,
  compassShow: false,
  compassOp: 20,
  compassColor: "#4C0519",
  charFill: "#200C1A",
  charStroke: "#FFE4E6",
  charStrokeWidth: 2.5,
  heartColor: "#FB7185",
  heartGlow: 88,
  pose: "open",
  charScale: 1.09,
  charSide: "right",
  openerTemplate: "B",
  coverThumbOffsetMs: 440,
  clShow: true,
  clStyle: "minimal",
  spStyle: "minimal-badge",
  subStyle: "bar",
  cardAccent: "#FB7185",
  cardAlpha: 28,
  spWidth: 680,
  cl: { x: 540, y: 205 },
  ch: { x: 140, y: 310 },
  sp: { x: 40, y: 1125 },
  sub: { x: 59, y: 1410 },
};

export const hexToRgbString = (hex: string): string => {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = parseInt(full, 16);
  return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
};
