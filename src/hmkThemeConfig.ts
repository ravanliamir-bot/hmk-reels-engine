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
  bgColor: "#0C151D",
  glowColor: "#38BDF8",
  glowStrength: 62,
  glowAnchor: "top-right",
  vignette: 42,
  compassShow: true,
  compassOp: 22,
  compassColor: "#0284C7",
  charFill: "#152635",
  charStroke: "#E0F2FE",
  charStrokeWidth: 2.6,
  heartColor: "#FDE68A",
  heartGlow: 88,
  pose: "shrug",
  charScale: 1.07,
  charSide: "left",
  openerTemplate: "D",
  coverThumbOffsetMs: 650,
  clShow: true,
  clStyle: "solid",
  spStyle: "gold-edge",
  subStyle: "pill",
  cardAccent: "#FDE68A",
  cardAlpha: 36,
  spWidth: 660,
  cl: { x: 510, y: 210 },
  ch: { x: 118, y: 310 },
  sp: { x: 48, y: 1120 },
  sub: { x: 59, y: 1410 },
};

export const hexToRgbString = (hex: string): string => {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = parseInt(full, 16);
  return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
};
