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
  bgColor: "#130B18",
  glowColor: "#EC4899",
  glowStrength: 58,
  glowAnchor: "top-right",
  vignette: 45,
  compassShow: false,
  compassOp: 0,
  compassColor: "#9D174D",
  charFill: "#24132C",
  charStroke: "#FCE7F3",
  charStrokeWidth: 2.6,
  heartColor: "#FDE68A",
  heartGlow: 88,
  pose: "guard",
  charScale: 1.07,
  charSide: "right",
  openerTemplate: "B",
  coverThumbOffsetMs: 700,
  clShow: true,
  clStyle: "solid",
  spStyle: "gold-edge",
  subStyle: "pill",
  cardAccent: "#F59E0B",
  cardAlpha: 35,
  spWidth: 660,
  cl: { x: 48, y: 215 },
  ch: { x: 635, y: 305 },
  sp: { x: 52, y: 1120 },
  sub: { x: 59, y: 1410 },
};

export const hexToRgbString = (hex: string): string => {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = parseInt(full, 16);
  return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
};
