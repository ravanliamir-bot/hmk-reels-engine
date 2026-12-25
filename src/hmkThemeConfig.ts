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
  bgColor: "#07161B",
  glowColor: "#0D9488",
  glowStrength: 60,
  glowAnchor: "bottom-right",
  vignette: 48,
  compassShow: false,
  compassOp: 20,
  compassColor: "#115E59",
  charFill: "#0D242B",
  charStroke: "#CCFBF1",
  charStrokeWidth: 2.5,
  heartColor: "#2DD4BF",
  heartGlow: 84,
  pose: "guard",
  charScale: 1.07,
  charSide: "left",
  openerTemplate: "C",
  coverThumbOffsetMs: 740,
  clShow: true,
  clStyle: "minimal",
  spStyle: "accent-bar",
  subStyle: "bar",
  cardAccent: "#F4A261",
  cardAlpha: 32,
  spWidth: 690,
  cl: { x: 54, y: 205 },
  ch: { x: 315, y: 315 },
  sp: { x: 350, y: 1125 },
  sub: { x: 59, y: 1410 },
};

export const hexToRgbString = (hex: string): string => {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = parseInt(full, 16);
  return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
};
