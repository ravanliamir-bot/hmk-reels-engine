import type { HmkEmotionCategory } from "./hmkMotionConfig";

export interface HmkStoryBeat {
  id: string;
  label: string;
  startSec: number;
  endSec: number;
  defaultEmotion: HmkEmotionCategory;
  defaultIntensity: number; // 1..10
}

export const HMK_NARRATIVE = {
  arcId: "savior-3sign" as const,
  targetDurationSec: 50,
  fps: 30,
  totalFrames: 1500,
  loopBackToHook: true,
  beats: [
    { id: "hook", label: "قلاب (Hook)", startSec: 0, endSec: 4, defaultEmotion: "anxiety", defaultIntensity: 7 },
    { id: "sign1", label: "نشونه ۱ (زوم به وسط)", startSec: 4, endSec: 14, defaultEmotion: "anxiety", defaultIntensity: 6 },
    { id: "sign2", label: "نشونه ۲ (اوج)", startSec: 14, endSec: 28, defaultEmotion: "anxiety", defaultIntensity: 8 },
    { id: "sign3", label: "نشونه ۳ (خستگی)", startSec: 28, endSec: 40, defaultEmotion: "depression", defaultIntensity: 7 },
    { id: "reframe", label: "سوال کلیدی + لوپ", startSec: 40, endSec: 50, defaultEmotion: "insight", defaultIntensity: 8 },
  ] as HmkStoryBeat[],
};

export interface EmotionKeyframe {
  frame: number;
  emotion: HmkEmotionCategory;
  intensity: number; // 1..10
}

/**
 * Resolves scenario-specific emotion & intensity for any given frame.
 * Falls back to HMK_NARRATIVE.beats when no scenario keyframes are passed.
 */
export const getEmotionAtFrame = (
  frame: number,
  fps: number = 30,
  keyframes?: EmotionKeyframe[]
): { emotion: HmkEmotionCategory; intensity: number } => {
  if (keyframes && keyframes.length > 0) {
    let active = keyframes[0];
    for (const kf of keyframes) {
      if (frame >= kf.frame) active = kf;
      else break;
    }
    return { emotion: active.emotion, intensity: active.intensity };
  }
  const sec = frame / Math.max(1, fps);
  const beat =
    HMK_NARRATIVE.beats.find((b) => sec >= b.startSec && sec < b.endSec) ??
    HMK_NARRATIVE.beats[HMK_NARRATIVE.beats.length - 1];
  return { emotion: beat.defaultEmotion, intensity: beat.defaultIntensity };
};
