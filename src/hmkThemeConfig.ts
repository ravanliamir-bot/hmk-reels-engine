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
  bgColor: "#241318",
  glowColor: "#F59E0B",
  glowStrength: 82,
  glowAnchor: "top-left",
  vignette: 24,
  compassShow: true,
  compassOp: 32,
  compassColor: "#D97706",
  charFill: "#3B1F27",
  charStroke: "#FDE68A",
  charStrokeWidth: 2.8,
  heartColor: "#FB923C",
  heartGlow: 90,
  pose: "calm",
  charScale: 1.08,
  charSide: "right",
  openerTemplate: "F",
  coverThumbOffsetMs: 620,
  clShow: true,
  clStyle: "solid",
  spStyle: "accent-bar",
  subStyle: "pill",
  cardAccent: "#FBBF24",
  cardAlpha: 46,
  spWidth: 660,
  cl: { x: 48, y: 215 },
  ch: { x: 645, y: 305 },
  sp: { x: 48, y: 1110 },
  sub: { x: 59, y: 1410 },
};

export const hexToRgbString = (hex: string): string => {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = parseInt(full, 16);
  return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
};
