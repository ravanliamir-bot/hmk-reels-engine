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
  bgColor: "#06151B",
  glowColor: "#06B6D4",
  glowStrength: 60,
  glowAnchor: "bottom-left",
  vignette: 54,
  compassShow: false,
  compassOp: 20,
  compassColor: "#164E63",
  charFill: "#0B2029",
  charStroke: "#CFFAFE",
  charStrokeWidth: 2.5,
  heartColor: "#22D3EE",
  heartGlow: 86,
  pose: "open",
  charScale: 1.07,
  charSide: "left",
  openerTemplate: "C",
  coverThumbOffsetMs: 760,
  clShow: true,
  clStyle: "glass",
  spStyle: "gold-edge",
  subStyle: "pill",
  cardAccent: "#67E8F9",
  cardAlpha: 28,
  spWidth: 680,
  cl: { x: 60, y: 205 },
  ch: { x: 320, y: 310 },
  sp: { x: 40, y: 1125 },
  sub: { x: 59, y: 1410 },
};

export const hexToRgbString = (hex: string): string => {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = parseInt(full, 16);
  return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
};
