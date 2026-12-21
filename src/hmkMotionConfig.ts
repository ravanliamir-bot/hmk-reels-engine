export type HmkEmotionCategory =
  | "anger"
  | "anxiety"
  | "depression"
  | "despair"
  | "calm"
  | "acceptance"
  | "insight";

export interface HmkMotionConfig {
  beat: "hook" | "sign2" | "reframe";
  cardEnter: "glass-unblur" | "slide-rtl" | "pop-soft" | "curtain";
  actorEnter: "breathe" | "rise-fade" | "iris-lock" | "static";
  heartPulse: "calm" | "heartbeat" | "alert";
  captionAnim: "gold-glow" | "rise-word" | "fade-line";
  cameraMode: "slow-push" | "locked" | "pan-focus" | "micro-drift";
  pacing: "calm" | "balanced" | "snappy";
  /** Active subtitle word scale multiplier (Hamid spec: 2x-3x) */
  captionActiveScale: number;
  /** Enumeration focus-to-center zoom scale */
  enumCenterScale: number;
  /** Transition duration in frames at 30fps (balanced = 22f ~ 0.73s) */
  transitionFrames: number;
}

export const HMK_MOTION: HmkMotionConfig = {
  beat: "sign2",
  cardEnter: "pop-soft",
  actorEnter: "breathe",
  heartPulse: "heartbeat",
  captionAnim: "gold-glow",
  cameraMode: "micro-drift",
  pacing: "balanced",
  captionActiveScale: 2.25,
  enumCenterScale: 1.48,
  transitionFrames: 22,
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * Math.max(0, Math.min(1, t));

const lerpHex = (hexA: string, hexB: string, t: number): string => {
  const c = Math.max(0, Math.min(1, t));
  const pa = parseInt(hexA.replace("#", ""), 16);
  const pb = parseInt(hexB.replace("#", ""), 16);
  const r = Math.round(lerp((pa >> 16) & 255, (pb >> 16) & 255, c));
  const g = Math.round(lerp((pa >> 8) & 255, (pb >> 8) & 255, c));
  const b = Math.round(lerp(pa & 255, pb & 255, c));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
};

export interface HmkHeartState {
  color: string;
  glowOpacity: number;
  scale: number;
  bpm: number;
}

/**
 * Emotion-driven Heart Engine (Intensity 1..10)
 * - anger / anxiety: Orange (#F97316) -> Crimson (#DC2626), 3-beat burst -> rapid pounding
 * - depression / despair: Blue (#3B82F6) -> Faded White (#E2E8F0), slows toward stop + dims
 * - calm / acceptance / insight: Yellow (#FBBF24) -> Gold (#F5B942), steady balanced heartbeat
 */
export const computeHeartState = (
  emotion: HmkEmotionCategory,
  intensity1to10: number,
  frame: number,
  fps: number
): HmkHeartState => {
  const t = Math.max(0, Math.min(1, (intensity1to10 - 1) / 9));
  const sec = frame / Math.max(1, fps);

  if (emotion === "anger" || emotion === "anxiety") {
    const color = lerpHex("#F97316", "#DC2626", t);
    const bpm = Math.round(lerp(95, 165, t));
    const cycleSec = 60 / bpm;
    const phase = (sec % cycleSec) / cycleSec;
    // Triple-beat burst at lower-mid intensity transitioning into rapid pounding
    const beat1 = phase < 0.14 ? Math.sin((phase / 0.14) * Math.PI) : 0;
    const beat2 = phase >= 0.22 && phase < 0.36 ? Math.sin(((phase - 0.22) / 0.14) * Math.PI) * 0.85 : 0;
    const beat3 = phase >= 0.44 && phase < 0.56 ? Math.sin(((phase - 0.44) / 0.12) * Math.PI) * (0.65 * (1 - t * 0.4)) : 0;
    const amp = lerp(0.14, 0.28, t);
    return {
      color,
      glowOpacity: lerp(0.68, 0.98, t),
      scale: 1 + (beat1 + beat2 + beat3) * amp,
      bpm,
    };
  }

  if (emotion === "depression" || emotion === "despair") {
    const color = lerpHex("#3B82F6", "#E2E8F0", t);
    const bpm = Math.round(lerp(64, 14, t));
    const cycleSec = 60 / Math.max(12, bpm);
    const phase = (sec % cycleSec) / cycleSec;
    const pulse = phase < 0.22 ? Math.sin((phase / 0.22) * Math.PI) : 0;
    const amp = lerp(0.11, 0.02, t);
    return {
      color,
      glowOpacity: lerp(0.55, 0.12, t),
      scale: 1 + pulse * amp,
      bpm,
    };
  }

  // calm / acceptance / insight: golden double heartbeat
  const color = lerpHex("#FBBF24", "#F5B942", t);
  const bpm = Math.round(lerp(66, 74, t));
  const cycleSec = 60 / bpm;
  const phase = (sec % cycleSec) / cycleSec;
  const lub = phase < 0.16 ? Math.sin((phase / 0.16) * Math.PI) : 0;
  const dub = phase >= 0.24 && phase < 0.38 ? Math.sin(((phase - 0.24) / 0.14) * Math.PI) * 0.72 : 0;
  return {
    color,
    glowOpacity: lerp(0.68, 0.86, t),
    scale: 1 + (lub + dub) * 0.15,
    bpm,
  };
};
