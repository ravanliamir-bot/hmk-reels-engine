import type { HmkVisualSymbol } from "./HmkVisualMetaphor";
import type { HmkEmotionCategory } from "./hmkMotionConfig";

export interface HmkScriptBeat {
  id: "hook" | "sign1" | "sign2" | "sign3" | "reframe";
  startSec: number;
  endSec: number;
  title: string;
  subtitle: string;
  voText: string;
  directedVoText?: string;
  emotion: HmkEmotionCategory;
  intensity: number;
  sfx: string;
  visualSymbol: HmkVisualSymbol;
  voiceDirection?: string;
}

export const HMK_LOCKED_SCRIPT: {
  topic: string;
  checklistHeader?: string;
  rescuerQuestion?: string;
  durationSec: number;
  voicePipeline: string;
  writingStyle: string;
  beats: HmkScriptBeat[];
} = {
  topic: "قصه چوپان دروغگو؛\nدرباره دروغ نبود",
  checklistHeader: "اون چیزی که کمتر دیده می‌شه:",
  rescuerQuestion: "تا وقتی همه‌چیز آرومه کی بهش سر می‌زنه؟",
  durationSec: 34,
  voicePipeline: "gemini-tts-fenrir-f0-gated-no-rvc",
  writingStyle: "narrative_story-known-tale-natural-persian-no-tanvin",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 5,
      title: "فقط یه داد زد «گرگ!»",
      subtitle: "نصف ده دویدن سمتش",
      voText: "چوپان فقط یه داد زد «گرگ!»؛ نصف ده دویدن سمتش.",
      directedVoText: "[crisp, engaging storyteller] چوپان فقط یه داد زد «گرگ!»؛ نصف ده دویدن سمتش.",
      emotion: "anxiety",
      intensity: 0.90,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "steady adult male Tehran storyteller voice, crisp opener",
    },
    {
      id: "sign1",
      startSec: 5,
      endSec: 13,
      title: "بار سوم: هیچ‌کس تکون نخورد",
      subtitle: "وقتی گرگ واقعی اومد",
      voText: "فرداش هم همین کار رو کرد. بار سوم که واقعا گرگ اومد، هیچ‌کس تکون نخورد.",
      directedVoText: "[steady, quiet tension] فرداش هم همین کار رو کرد. [lower, sober weight] بار سوم که واقعا گرگ اومد، هیچ‌کس تکون نخورد.",
      emotion: "depression",
      intensity: 0.88,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "steady adult male Tehran voice with sober drop on bar sevom",
    },
    {
      id: "sign2",
      startSec: 13,
      endSec: 28,
      title: "راجع به دروغ نیست؛ راجع به دیده شدنه",
      subtitle: "قهر و بحران‌سازی برای موندن توجه",
      voText: "تو بچگی یاد گرفتیم این قصه درباره بد بودن دروغه؛ ولی دقت کردی عملا راجع به دروغ نیست، بلکه راجع به آدمیه که تو حالت عادی دیده نمی‌شه و کم‌کم با قهر و بحران‌سازی سعی می‌کنه توجه بقیه رو نگه داره؟",
      directedVoText: "[reflective, warm curiosity] تو بچگی یاد گرفتیم این قصه درباره بد بودن دروغه؛ [clear, grounded insight] ولی دقت کردی عملا راجع به دروغ نیست، بلکه راجع به آدمیه که تو حالت عادی دیده نمی‌شه و کم‌کم با قهر و بحران‌سازی سعی می‌کنه توجه بقیه رو نگه داره؟",
      emotion: "insight",
      intensity: 0.92,
      sfx: "pulse",
      visualSymbol: "battery_drain",
      voiceDirection: "steady adult male Tehran voice with reflective mid-sentence pivot",
    },
    {
      id: "reframe",
      startSec: 28,
      endSec: 34,
      title: "سوال اصلی اینجاست",
      subtitle: "تو حالت آروم، کی کنارشه؟",
      voText: "تا وقتی همه‌چیز آرومه کی بهش سر می‌زنه؟",
      directedVoText: "[quiet, lingering question] تا وقتی همه‌چیز آرومه کی بهش سر می‌زنه؟",
      emotion: "calm",
      intensity: 0.84,
      sfx: "chime",
      visualSymbol: "anchor",
      voiceDirection: "calm lingering close",
    },
  ],
};
