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
  topic: "سندروم ایمپاستر و ترس از لو رفتن قبل از ارائه",
  checklistHeader: "نشانه‌های فشار پنهان:",
  rescuerQuestion: "تو هم قبل از جلسه این ترس را داری؟ تو کامنت بنویس ایمپاستر",
  durationSec: 32,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "tehrani-short-hook-anti-skip-loop",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 4,
      title: "ترس از لو رفتن قبل از جلسه",
      subtitle: "سندروم ایمپاستر مدیران",
      voText: "همه فکر می‌کنن پر از اعتمادبه‌نفسی، ولی شب قبل از جلسه از ترس لو رفتن خوابت نمی‌بره؟",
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
      title: "فقط کمال‌گرایی نیست",
      subtitle: "نادیده گرفتن زحمت واقعی",
      voText: "بقیه می‌گن موفق شدی، ولی تو ذهنت همه‌چی رو به شانس ربط میدی تا اگه خراب شد کمتر بسوزی.",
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
      title: "ضربان قلب و قفل شدن",
      subtitle: "فقط همان یک درصد ایراد",
      voText: "وقتی نود و نه درصد کار عالیه، بازم دستت یخ می‌کنه و تو سرت فقط همون یک درصد ایراد می‌چرخه.",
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
      title: "سخت‌ترین رئیس توی سرت",
      subtitle: "فرسودگی پنهان",
      voText: "سخت‌ترین رئیس زندگیت هیچ‌وقت مدیرت نبوده؛ همون صداییه که هیچ‌وقت نمی‌ذاره نفس راحت بکشی.",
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
      title: "این فشار را بشناس",
      subtitle: "تو کامنت بنویس ایمپاستر",
      voText: "تو هم قبل از ارائه این ترسو داری؟ تو کامنت بنویس ایمپاستر. چون هنوز",
      emotion: "insight",
      intensity: 0.90,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "steady mid-register adult male Tehran voice, calm and clear",
    },
  ],
};
