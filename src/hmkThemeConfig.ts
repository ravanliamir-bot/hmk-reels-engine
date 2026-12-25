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
  bgColor: "#061311",
  glowColor: "#10B981",
  glowStrength: 58,
  glowAnchor: "top-right",
  vignette: 46,
  compassShow: true,
  compassOp: 24,
  compassColor: "#047857",
  charFill: "#0D2420",
  charStroke: "#D1FAE5",
  charStrokeWidth: 2.6,
  heartColor: "#FDE68A",
  heartGlow: 84,
  pose: "open",
  charScale: 1.1,
  charSide: "left",
  openerTemplate: "F",
  coverThumbOffsetMs: 680,
  clShow: true,
  clStyle: "solid",
  spStyle: "gold-edge",
  subStyle: "bar",
  cardAccent: "#FBBF24",
  cardAlpha: 34,
  spWidth: 680,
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
