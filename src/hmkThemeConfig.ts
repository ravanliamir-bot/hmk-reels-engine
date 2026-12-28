export type HmkChecklistStyle = "glass" | "solid" | "minimal";
export type HmkSpotlightStyle = "gold-edge" | "glass-clean" | "accent-bar" | "minimal-badge";
export type HmkSubtitleStyle = "pill" | "bar" | "clean";
export type HmkActorPose = "open" | "calm" | "shrug" | "guard";
export type HmkOpenerTemplate = "A" | "B" | "C" | "D" | "E" | "F";
export type HmkOpenerMode = "kinetic_typography" | "contrast_card" | "actor_stage";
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
  openerMode?: HmkOpenerMode;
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
  bgColor: "#141824",
  glowColor: "#60A5FA",
  glowStrength: 78,
  glowAnchor: "bottom-left",
  vignette: 28,
  compassShow: true,
  compassOp: 26,
  compassColor: "#93C5FD",
  charFill: "#1E2538",
  charStroke: "#E2E8F0",
  charStrokeWidth: 2.6,
  heartColor: "#F59E0B",
  heartGlow: 82,
  pose: "shrug",
  charScale: 0.78,
  charSide: "center",
  openerMode: "kinetic_typography",
  openerTemplate: "B",
  coverThumbOffsetMs: 520,
  clShow: true,
  clStyle: "glass",
  spStyle: "gold-edge",
  subStyle: "bar",
  cardAccent: "#FBBF24",
  cardAlpha: 38,
  spWidth: 660,
  cl: { x: 48, y: 215 },
  ch: { x: 140, y: 275 },
  sp: { x: 52, y: 1120 },
  sub: { x: 59, y: 1410 },
};

export const hexToRgbString = (hex: string): string => {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = parseInt(full, 16);
  return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
};
