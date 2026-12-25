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
  bgColor: "#0F172A",
  glowColor: "#D97706",
  glowStrength: 62,
  glowAnchor: "top-right",
  vignette: 46,
  compassShow: false,
  compassOp: 22,
  compassColor: "#92400E",
  charFill: "#1E293B",
  charStroke: "#FEF3C7",
  charStrokeWidth: 2.5,
  heartColor: "#FDE68A",
  heartGlow: 86,
  pose: "open",
  charScale: 1.06,
  charSide: "center",
  openerTemplate: "B",
  coverThumbOffsetMs: 560,
  clShow: true,
  clStyle: "solid",
  spStyle: "gold-edge",
  subStyle: "clean",
  cardAccent: "#FBBF24",
  cardAlpha: 30,
  spWidth: 685,
  cl: { x: 54, y: 200 },
  ch: { x: 222, y: 310 },
  sp: { x: 195, y: 1125 },
  sub: { x: 59, y: 1410 },
};

export const hexToRgbString = (hex: string): string => {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = parseInt(full, 16);
  return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
};
