import type { HmkVisualSymbol } from "./HmkVisualMetaphor";
import type { HmkEmotionCategory } from "./hmkMotionConfig";

export interface HmkScriptBeat {
  id: "hook" | "sign1" | "sign2" | "sign3" | "reframe";
  startSec: number;
  endSec: number;
  title: string;
  subtitle: string;
  voText: string;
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
  topic: "دوراهی ماندن یا مهاجرت و عذاب وجدان",
  checklistHeader: "چرا تصمیم قفل شده:",
  rescuerQuestion: "تو هم تو این دوراهی قفل شدی؟ تو کامنت بنویس مهاجرت",
  durationSec: 32,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "tehrani-short-hook-anti-skip-loop",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 4,
      title: "بری عذاب وجدان، بمونی حسرت",
      subtitle: "دوراهی ماندن یا مهاجرت",
      voText: "اگه بری عذاب وجدان ولت نمی‌کنه، اگه بمونی از خشم و حسرت پر میشی؟",
      emotion: "calm",
      intensity: 0.90,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "steady mid-register adult male Tehran voice, calm and clear",
    },
    {
      id: "sign1",
      startSec: 4,
      endSec: 11,
      title: "فقط روی کاغذ حل نمیشه",
      subtitle: "دو ستون مزایا و معایب",
      voText: "همه می‌گن دو تا ستون مزایا و معایب بنویس، ولی این دوراهی هیچ‌وقت فقط روی کاغذ حل نمیشه.",
      emotion: "calm",
      intensity: 0.84,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "steady mid-register adult male Tehran voice, calm and clear",
    },
    {
      id: "sign2",
      startSec: 11,
      endSec: 19,
      title: "گلو می‌گیره و گناه میاد",
      subtitle: "ترس از ترک خونواده",
      voText: "هر بار به رفتن فکر می‌کنی، گلو می‌گیره و حس می‌کنی داری به خونوادت خیانت می‌کنی.",
      emotion: "anxiety",
      intensity: 0.88,
      sfx: "tick",
      visualSymbol: "battery_drain",
      voiceDirection: "steady mid-register adult male Tehran voice, calm and clear",
    },
    {
      id: "sign3",
      startSec: 19,
      endSec: 26,
      title: "بمونی خشم جمع میشه",
      subtitle: "سردی پنهان از درون",
      voText: "از اون طرف اگه بمونی، آروم آروم سرد میشی و خشم خودتو قورت میدی.",
      emotion: "depression",
      intensity: 0.85,
      sfx: "impact",
      visualSymbol: "anchor",
      voiceDirection: "steady mid-register adult male Tehran voice, calm and clear",
    },
    {
      id: "reframe",
      startSec: 26,
      endSec: 32,
      title: "گره عاطفی را بشناس",
      subtitle: "تو کامنت بنویس مهاجرت",
      voText: "اگه تو این دوراهی قفل شدی، تو کامنت بنویس مهاجرت. تا بدونی چرا",
      emotion: "insight",
      intensity: 0.90,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "steady mid-register adult male Tehran voice, calm and clear",
    },
  ],
};
