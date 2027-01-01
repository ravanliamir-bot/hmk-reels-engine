import type { HmkVisualSymbol } from "./HmkVisualMetaphor";
import type { HmkEmotionCategory } from "./hmkMotionConfig";

export interface HmkScriptBeat {
  id: string;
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
  durationSec?: number;
  voicePipeline: string;
  writingStyle: string;
  beats: HmkScriptBeat[];
} = {
  topic: "دوراهی مهاجرت: فرسایش از زندگی در برزخ",
  checklistHeader: "دوراهی مهاجرت: وقتی نه موندن امنه، نه رفتن آزاد:",
  rescuerQuestion: "راستی الان کدوم تصمیم رو عقب انداختی؟",
  durationSec: 34,
  voicePipeline: "gemini-tts-fenrir-f0-gated-no-rvc",
  writingStyle: "tehrani-colloquial-direct-mirror-no-tanvin-loop",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 5,
      title: "خستگی از زندگی نصفه‌ونیمه",
      subtitle: "نه اینجایی، نه رفتی",
      voText: "بدترین بخش مهاجرت نه موندنه نه رفتن؛ اینه که دو ساله زندگیت رو روی دور انتظار گذاشتی.",
      directedVoText: "[crisp, direct, sharp Tehran voice] بدترین بخش مهاجرت نه موندنه نه رفتن؛ اینه که دو ساله زندگیت رو روی دور انتظار گذاشتی.",
      emotion: "anxiety",
      intensity: 0.9,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "steady adult male Tehran voice, crisp direct brutally honest opener",
    },
    {
      id: "limbo",
      startSec: 5,
      endSec: 12,
      title: "همه‌چیز معلق شده",
      subtitle: "حتی خرید یه مبل، حتی یه رابطه",
      voText: "نه خونه می‌خری چون شاید بری، نه رابطه جدی می‌سازی چون تکلیفت معلوم نیست. هر تصمیمی رو عقب می‌ندازی.",
      directedVoText: "[steady, observant pace] نه خونه می‌خری چون شاید بری، نه رابطه جدی می‌سازی چون تکلیفت معلوم نیست. هر تصمیمی رو عقب می‌ندازی.",
      emotion: "anxiety",
      intensity: 0.86,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "steady adult male Tehran voice, grounded observational tone",
    },
    {
      id: "illusion",
      startSec: 12,
      endSec: 19,
      title: "نه موندن امنه، نه رفتن آزاد",
      subtitle: "هر دو تا بهای سنگین دارن",
      voText: "توی ذهنت فکر می‌کنی اگه بری همه‌چیز درست می‌شه، اگه بمونی یعنی امنی. ولی خودت هم می‌دونی هیچ‌کدوم این‌جوری نیست.",
      directedVoText: "[empathetic, heavier beat] توی ذهنت فکر می‌کنی اگه بری همه‌چیز درست می‌شه، اگه بمونی یعنی امنی. ولی خودت هم می‌دونی هیچ‌کدوم این‌جوری نیست.",
      emotion: "depression",
      intensity: 0.88,
      sfx: "pulse",
      visualSymbol: "battery_drain",
      voiceDirection: "steady adult male Tehran voice, candid emotional weight",
    },
    {
      id: "insight",
      startSec: 19,
      endSec: 27,
      title: "ترس از بستن بقیه درها",
      subtitle: "مسئله ویزا نیست، سوگ انتخابه",
      voText: "آدم از انتخاب کردن نمی‌ترسه که، از این می‌ترسه که بعدش پشیمون بشه و نتونه برگرده. برای همین می‌مونه توی برزخ.",
      directedVoText: "[clear clinical insight, calm pivot] آدم از انتخاب کردن نمی‌ترسه که، از این می‌ترسه که بعدش پشیمون بشه و نتونه برگرده. برای همین می‌مونه توی برزخ.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "pulse",
      visualSymbol: "unlocked_gate",
      voiceDirection: "steady adult male Tehran voice, sharp clear reframe",
    },
    {
      id: "reframe",
      startSec: 27,
      endSec: 34,
      title: "یک انتخاب، نه پایان راه",
      subtitle: "کدوم تکه از زندگیت رو نگه داشتی؟",
      voText: "تا وقتی هر دو تا زندگی رو با هم می‌خوای، هیچ‌کدوم رو واقعی زندگی نمی‌کنی. راستی الان کدوم تصمیم رو عقب انداختی؟",
      directedVoText: "[warm, lingering close into loop] تا وقتی هر دو تا زندگی رو با هم می‌خوای، هیچ‌کدوم رو واقعی زندگی نمی‌کنی. راستی الان کدوم تصمیم رو عقب انداختی؟",
      emotion: "calm",
      intensity: 0.86,
      sfx: "chime",
      visualSymbol: "anchor",
      voiceDirection: "warm calm lingering Tehran close connecting back to beat 1",
    },
  ],
};
