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
  bgColor: "#0B0A18",
  glowColor: "#F43F5E",
  glowStrength: 62,
  glowAnchor: "bottom-left",
  vignette: 42,
  compassShow: false,
  compassOp: 0,
  compassColor: "#4338CA",
  charFill: "#1A1630",
  charStroke: "#FFE4E6",
  charStrokeWidth: 2.6,
  heartColor: "#FDA4AF",
  heartGlow: 86,
  pose: "calm",
  charScale: 1.08,
  charSide: "right",
  openerTemplate: "D",
  coverThumbOffsetMs: 720,
  clShow: true,
  clStyle: "glass",
  spStyle: "accent-bar",
  subStyle: "pill",
  cardAccent: "#F59E0B",
  cardAlpha: 36,
  spWidth: 660,
  cl: { x: 48, y: 215 },
  ch: { x: 630, y: 300 },
  sp: { x: 54, y: 1120 },
  sub: { x: 59, y: 1410 },
};

export const hexToRgbString = (hex: string): string => {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = parseInt(full, 16);
  return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
};
