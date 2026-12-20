export type CameraAngle =
  | "closeup"
  | "wide"
  | "two_shot"
  | "top_down"
  | "side_split"
  | "over_shoulder";

export type ActingPose =
  | "hook_lean"
  | "surprised_wait"
  | "silent_turn"
  | "heavy_chest"
  | "glass_wall_reach"
  | "self_doubt_slump"
  | "questioning_pause"
  | "calm_boundary"
  | "warm_payoff"
  | "upright_calm"
  | "bowed_weight"
  | "leaned_in_attentive";

export type VisualProp =
  | "none"
  | "fridge_tea"
  | "distance_ruler"
  | "glass_wall"
  | "heavy_weight"
  | "boundary_circle"
  | "clock_pulse";

/** Primary episode-level visual/storytelling skill selected by the LLM. */
export type LayoutSkillId =
  | "story_stage"
  | "split_compare"
  | "numbered_editorial"
  | "step_metaphor"
  | "pov_reveal"
  | (string & {});

/** Composable helper modules toggled at episode or per-shot level by the LLM. */
export type SkillModuleId =
  | "time_pressure"
  | "step_numeral"
  | "timeline_dots"
  | "ab_cta"
  | "stat_popup"
  | "word_highlight"
  | (string & {});

export interface SkillRegistryEntry {
  id: LayoutSkillId | SkillModuleId;
  kind: "layout" | "module";
  bestFor: string;
}

/** Canonical catalog used by both renderer fallbacks and LLM skill selection prompts. */
export const HMK_SKILL_REGISTRY: SkillRegistryEntry[] = [
  {
    id: "story_stage",
    kind: "layout",
    bestFor: "Day-in-the-life character drama with rigged hero poses and props (default).",
  },
  {
    id: "split_compare",
    kind: "layout",
    bestFor: "Same moment, two opposite responses (blame vs empathy, avoidance vs repair).",
  },
  {
    id: "numbered_editorial",
    kind: "layout",
    bestFor: "Clear psychological concept breakdown across numbered Persian steps (01, 02...).",
  },
  {
    id: "step_metaphor",
    kind: "layout",
    bestFor: "Turning criticism, self-doubt, or negative labels into ascending stair blocks.",
  },
  {
    id: "pov_reveal",
    kind: "layout",
    bestFor: "Reframing perspective via spotlight focus shift (what the other person actually sees).",
  },
  {
    id: "time_pressure",
    kind: "module",
    bestFor: "Escalating tension with live clock/day progression (e.g., 11:04 PM -> 1:15 AM).",
  },
  {
    id: "step_numeral",
    kind: "module",
    bestFor: "Editorial Persian step counter (۰۱, ۰۲, ...) with accent underline.",
  },
  {
    id: "timeline_dots",
    kind: "module",
    bestFor: "Bottom editorial progress line with glowing dot showing story progression.",
  },
  {
    id: "ab_cta",
    kind: "module",
    bestFor: "Comment-magnet A/B question pill in ending CTA (e.g., یک یا دو؟ کامنت کن).",
  },
  {
    id: "word_highlight",
    kind: "module",
    bestFor: "Mute-first word-by-word highlighted subtitle pill (SubtitleRhythm).",
  },
  {
    id: "stat_popup",
    kind: "module",
    bestFor: "Optional kinetic stat/chart popup overlay for quantitative claims.",
  },
];

export type CompareLabels = {
  top: string;
  topSub?: string;
  bottom: string;
  bottomSub?: string;
};

export type ShotV4 = {
  id: string;
  startSec: number;
  endSec: number;
  camera: CameraAngle;
  heroPose: ActingPose;
  /** Optional second character pose for two-shot / top-down / split scenes */
  partnerPose?: ActingPose;
  /** Height of hero relative to the 1920px frame (enforced >= 45%, hook >= 65%) */
  heroHeightPct: number;
  prop: VisualProp;
  propLabel?: string;
  accent: "gold" | "coral" | "teal";
  /** 2-4 word crisp bottom caption displayed under the focal scene */
  subtitle: string;
  /** Optional per-shot module overrides selected by the LLM */
  modules?: SkillModuleId[];
  /** Optional per-shot live clock/day label for time_pressure */
  clockLabel?: string;
  /** Optional perspective label for pov_reveal */
  povLabel?: string;
};

export type EpisodeV4 = {
  id: string;
  keywordId: string;
  topic: string;
  fps: number;
  totalSec: number;
  audioFile?: string;
  hookText: string;
  ctaTitle: string;
  ctaHandle: string;
  /** Primary LLM-selected layout skill (defaults to "story_stage") */
  layoutSkill?: LayoutSkillId;
  /** Episode-level helper modules enabled by the LLM */
  modules?: SkillModuleId[];
  /** Labels for time_pressure progression */
  timeLabels?: string[];
  /** Labels for split_compare layout */
  compareLabels?: CompareLabels;
  /** Negative/pressure block labels turned into stairs in step_metaphor */
  stepBlocks?: string[];
  /** Comment-magnet A/B question for ab_cta */
  abQuestion?: string;
  shots: ShotV4[];
  caption: string;
  trialParams: {
    graduation_strategy: "MANUAL" | "SS_PERFORMANCE";
  };
};
