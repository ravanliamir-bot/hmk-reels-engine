export type HmkChecklistStyle = "glass" | "solid" | "minimal";
export type HmkSpotlightStyle = "gold-edge" | "glass-clean" | "accent-bar" | "minimal-badge";
export type HmkSubtitleStyle = "pill" | "bar" | "clean";
export type HmkActorPose = "open" | "calm" | "shrug" | "guard";
export type HmkOpenerTemplate = "A" | "B" | "C" | "D" | "E" | "F";
export type HmkOpenerMode = "kinetic_typography" | "contrast_card" | "actor_stage";
export type HmkGlowAnchor = "center" | "top-left" | "top-right" | "bottom-left" | "bottom-right";
export type HmkCoverPaletteId =
  | "dark_editorial"
  | "crisp_ivory"
  | "warm_terracotta"
  | "obsidian_amber"
  | "oxblood_ivory"
  | "emerald_coral";

export interface HmkCoverPalette {
  id: HmkCoverPaletteId;
  polarity: "dark" | "light" | "warm";
  bgColor: string;
  glowColor: string;
  cardBg: string;
  cardBorder: string;
  cardAccent: string;
  headlineColor: string;
  subtextColor: string;
  badgeBg: string;
  badgeText: string;
  accentTextOnFill: string;
  charFill: string;
  charStroke: string;
  heartColor: string;
  pillBg: string;
  pillText: string;
  shadowColor: string;
}

export const HMK_COVER_PALETTES: HmkCoverPalette[] = [
  {
    id: "dark_editorial",
    polarity: "dark",
    bgColor: "#0B1618",
    glowColor: "#3D8078",
    cardBg: "rgba(18, 34, 38, 0.94)",
    cardBorder: "rgba(217, 146, 98, 0.62)",
    cardAccent: "#D99262",
    headlineColor: "#F8FAFC",
    subtextColor: "#D6E2E5",
    badgeBg: "rgba(217, 146, 98, 0.18)",
    badgeText: "#F3C39E",
    accentTextOnFill: "#0B1618",
    charFill: "#13282C",
    charStroke: "#CBE3DE",
    heartColor: "#D99262",
    pillBg: "rgba(8, 16, 18, 0.88)",
    pillText: "#F8FAFC",
    shadowColor: "rgba(0, 0, 0, 0.62)",
  },
  {
    id: "crisp_ivory",
    polarity: "light",
    bgColor: "#F5F1EA",
    glowColor: "#C9BFB0",
    cardBg: "rgba(255, 253, 249, 0.96)",
    cardBorder: "rgba(20, 33, 36, 0.24)",
    cardAccent: "#B35634",
    headlineColor: "#142124",
    subtextColor: "#334448",
    badgeBg: "rgba(179, 86, 52, 0.13)",
    badgeText: "#8C3D21",
    accentTextOnFill: "#FFFDF9",
    charFill: "#E8E1D6",
    charStroke: "#1A3236",
    heartColor: "#B35634",
    pillBg: "rgba(20, 33, 36, 0.94)",
    pillText: "#F5F1EA",
    shadowColor: "rgba(20, 33, 36, 0.16)",
  },
  {
    id: "warm_terracotta",
    polarity: "warm",
    bgColor: "#241612",
    glowColor: "#A65B38",
    cardBg: "rgba(42, 24, 19, 0.94)",
    cardBorder: "rgba(240, 179, 122, 0.58)",
    cardAccent: "#E89B5A",
    headlineColor: "#FFF6EE",
    subtextColor: "#EED7C8",
    badgeBg: "rgba(232, 155, 90, 0.20)",
    badgeText: "#FFD6AD",
    accentTextOnFill: "#241612",
    charFill: "#331D17",
    charStroke: "#F5DFD0",
    heartColor: "#E89B5A",
    pillBg: "rgba(26, 14, 11, 0.90)",
    pillText: "#FFF6EE",
    shadowColor: "rgba(15, 7, 5, 0.66)",
  },
  {
    id: "obsidian_amber",
    polarity: "dark",
    bgColor: "#0B0D12",
    glowColor: "#F59E0B",
    cardBg: "rgba(17, 20, 28, 0.95)",
    cardBorder: "rgba(245, 158, 11, 0.72)",
    cardAccent: "#F59E0B",
    headlineColor: "#F5F2EB",
    subtextColor: "#D8D3C8",
    badgeBg: "rgba(245, 158, 11, 0.18)",
    badgeText: "#FCD34D",
    accentTextOnFill: "#0B0D12",
    charFill: "#161B24",
    charStroke: "#F5F2EB",
    heartColor: "#F59E0B",
    pillBg: "rgba(11, 13, 18, 0.92)",
    pillText: "#F5F2EB",
    shadowColor: "rgba(0, 0, 0, 0.72)",
  },
  {
    id: "oxblood_ivory",
    polarity: "warm",
    bgColor: "#2A0E14",
    glowColor: "#B34A5E",
    cardBg: "rgba(52, 19, 26, 0.95)",
    cardBorder: "rgba(244, 237, 228, 0.55)",
    cardAccent: "#E5B887",
    headlineColor: "#F4EDE4",
    subtextColor: "#E7D6D0",
    badgeBg: "rgba(229, 184, 135, 0.18)",
    badgeText: "#F7DEC0",
    accentTextOnFill: "#2A0E14",
    charFill: "#3B151D",
    charStroke: "#F4EDE4",
    heartColor: "#E06D53",
    pillBg: "rgba(28, 9, 13, 0.92)",
    pillText: "#F4EDE4",
    shadowColor: "rgba(14, 4, 6, 0.70)",
  },
  {
    id: "emerald_coral",
    polarity: "dark",
    bgColor: "#0F2421",
    glowColor: "#2E6B62",
    cardBg: "rgba(19, 44, 40, 0.95)",
    cardBorder: "rgba(224, 109, 83, 0.70)",
    cardAccent: "#E06D53",
    headlineColor: "#F5F2EB",
    subtextColor: "#CFE0DC",
    badgeBg: "rgba(224, 109, 83, 0.20)",
    badgeText: "#F6B4A4",
    accentTextOnFill: "#0F2421",
    charFill: "#16332F",
    charStroke: "#E4F0EC",
    heartColor: "#E06D53",
    pillBg: "rgba(10, 26, 23, 0.92)",
    pillText: "#F5F2EB",
    shadowColor: "rgba(4, 12, 10, 0.68)",
  },
];

function hashKey(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) >>> 0;
  }
  return h;
}


export const HMK_IG_EDITORIAL_PALETTE_IDS: HmkCoverPaletteId[] = [
  "obsidian_amber",
  "oxblood_ivory",
  "emerald_coral",
];

/**
 * Resolves one of the high-contrast IG editorial palettes (obsidian_amber, oxblood_ivory, emerald_coral)
 * deterministically by episode/topic key, or honors an explicit paletteId.
 */
export function resolveHmkEditorialPalette(key: string, paletteId?: string): HmkCoverPalette {
  if (paletteId) {
    const exact = HMK_COVER_PALETTES.find((p) => p.id === paletteId);
    if (exact) return exact;
  }
  const pool = HMK_COVER_PALETTES.filter((p) =>
    HMK_IG_EDITORIAL_PALETTE_IDS.includes(p.id)
  );
  return pool[hashKey(key || "hmk") % pool.length];
}

/**
 * Builds an active HmkThemeConfig by overlaying a resolved HmkCoverPalette onto HMK_THEME.
 */
export function resolveHmkTheme(key: string, paletteId?: string): HmkThemeConfig {
  const palette = resolveHmkEditorialPalette(key, paletteId);
  return {
    ...HMK_THEME,
    bgColor: palette.bgColor,
    glowColor: palette.glowColor,
    charFill: palette.charFill,
    charStroke: palette.charStroke,
    heartColor: palette.heartColor,
    cardAccent: palette.cardAccent,
  };
}

export function resolveHmkCoverPalette(key: string, paletteId?: string): HmkCoverPalette {
  if (paletteId) {
    const found = HMK_COVER_PALETTES.find((p) => p.id === paletteId);
    if (found) return found;
  }
  return HMK_COVER_PALETTES[hashKey(key || "hmk") % HMK_COVER_PALETTES.length];
}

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
  openerMode?: HmkOpenerMode;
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
  bgColor: "#0E1F22",
  glowColor: "#5DA699",
  glowStrength: 34,
  glowAnchor: "top-right",
  vignette: 32,
  compassShow: true,
  compassOp: 16,
  compassColor: "#2E6058",
  charFill: "#142B30",
  charStroke: "#CBE3DE",
  charStrokeWidth: 2.6,
  heartColor: "#D99262",
  heartGlow: 72,
  pose: "open",
  charScale: 0.96,
  charSide: "center",
  // openerTemplate intentionally omitted so A..F rotates dynamically by episode_id/topic
  openerMode: "contrast_card",
  coverThumbOffsetMs: 900,
  clShow: true,
  clStyle: "glass",
  spStyle: "accent-bar",
  subStyle: "bar",
  cardAccent: "#C87D4B",
  cardAlpha: 38,
  spWidth: 680,
  cl: { x: 48, y: 215 },
  ch: { x: 140, y: 560 },
  sp: { x: 52, y: 1120 },
  sub: { x: 59, y: 1410 },
};

export const hexToRgbString = (hex: string): string => {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = parseInt(full, 16);
  return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
};


export type HmkVisualVariantId = "variant_a_obsidian_amber" | "variant_b_oxblood_ivory" | "variant_c_emerald_coral";

export interface HmkVisualVariant {
  id: HmkVisualVariantId;
  paletteId: HmkCoverPaletteId;
  actorTone: {
    charFill: string;
    charStroke: string;
    heartColor: string;
    rimColor: string;
  };
  label: string;
}

/**
 * A/B-testable environment + character color pairs derived from the 3 high-contrast editorial palettes.
 */
export const HMK_AB_VISUAL_VARIANTS: Record<HmkVisualVariantId, HmkVisualVariant> = {
  variant_a_obsidian_amber: {
    id: "variant_a_obsidian_amber",
    paletteId: "obsidian_amber",
    actorTone: {
      charFill: "#161B24",
      charStroke: "#F5F2EB",
      heartColor: "#F59E0B",
      rimColor: "#FCD34D",
    },
    label: "Obsidian / Amber",
  },
  variant_b_oxblood_ivory: {
    id: "variant_b_oxblood_ivory",
    paletteId: "oxblood_ivory",
    actorTone: {
      charFill: "#3B151D",
      charStroke: "#F4EDE4",
      heartColor: "#E06D53",
      rimColor: "#E5B887",
    },
    label: "Oxblood / Ivory",
  },
  variant_c_emerald_coral: {
    id: "variant_c_emerald_coral",
    paletteId: "emerald_coral",
    actorTone: {
      charFill: "#16332F",
      charStroke: "#E4F0EC",
      heartColor: "#E06D53",
      rimColor: "#F6B4A4",
    },
    label: "Emerald / Coral",
  },
};
