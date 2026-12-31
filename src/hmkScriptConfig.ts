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
  durationSec: number;
  voicePipeline: string;
  writingStyle: string;
  beats: HmkScriptBeat[];
} = {
  topic: "وابستگی به تایید آدم هایی که خودت هم قبولشون نداری",
  checklistHeader: "وقتی تایید آدم اشتباه مهم‌تر از آرامش خودت می‌شه:",
  rescuerQuestion: "آخرین بار کی به خاطر حرف کسی که قبولش نداشتی از تصمیمت برگشتی؟",
  durationSec: 44,
  voicePipeline: "gemini-tts-fenrir-f0-gated-no-rvc",
  writingStyle: "tehrani-colloquial-direct-mirror-no-tanvin-loop",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 5,
      title: "تایید کیا رو می‌خوای؟",
      subtitle: "آدمی که خودت هم قبولش نداری",
      voText: "چرا نظر آدمی که خودت هم سبک زندگیشو قبول نداری، هنوز اینقدر برات مهمه؟",
      directedVoText: "[crisp, curious, direct Tehran voice] چرا نظر آدمی که خودت هم سبک زندگیشو قبول نداری، هنوز اینقدر برات مهمه؟",
      emotion: "anxiety",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "steady adult male Tehran voice, crisp direct opener",
    },
    {
      id: "sign1",
      startSec: 5,
      endSec: 15,
      title: "لبخند مصنوعی برای قبول شدن",
      subtitle: "حرفی که خودت هم باورش نداری",
      voText: "تو یه جمع می‌شینی، حرفی رو می‌زنی که باورش نداری، فقط برای اینکه اونی که حتی رفیقت هم نیست سرش رو تکون بده.",
      directedVoText: "[steady, observant pace] تو یه جمع می‌شینی، حرفی رو می‌زنی که باورش نداری، فقط برای اینکه اونی که حتی رفیقت هم نیست سرش رو تکون بده.",
      emotion: "anxiety",
      intensity: 0.85,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "steady adult male Tehran voice, observant conversational tone",
    },
    {
      id: "sign2",
      startSec: 15,
      endSec: 25,
      title: "تخلیه شدن بعد از یه تایید",
      subtitle: "جای حس خوب، سنگینی روی سینه",
      voText: "بدترش اینجاست که وقتی تاییدت هم می‌کنن، به جای آرامش یه سنگینی عجیب میاد رو سینه‌ت و انرژی کل روزت می‌ره.",
      directedVoText: "[empathetic, heavier beat] بدترش اینجاست که وقتی تاییدت هم می‌کنن، به جای آرامش یه سنگینی عجیب میاد رو سینه‌ت و انرژی کل روزت می‌ره.",
      emotion: "depression",
      intensity: 0.9,
      sfx: "pulse",
      visualSymbol: "battery_drain",
      voiceDirection: "steady adult male Tehran voice, grounded emotional weight",
    },
    {
      id: "sign3",
      startSec: 25,
      endSec: 36,
      title: "ذره ذره کوچیک شدن",
      subtitle: "وقتی اختیار ارزشت دست دیگرانه",
      voText: "تو دنبال دوست داشتن نیستی؛ داری با یه تایید ارزون جلوی ترس از طرد شدن رو می‌گیری و کم کم از خود واقعیت فاصله می‌گیری.",
      directedVoText: "[clear clinical insight, calm pivot] تو دنبال دوست داشتن نیستی؛ داری با یه تایید ارزون جلوی ترس از طرد شدن رو می‌گیری و کم کم از خود واقعیت فاصله می‌گیری.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "pulse",
      visualSymbol: "unlocked_gate",
      voiceDirection: "steady adult male Tehran voice, sharp clear reframe",
    },
    {
      id: "reframe",
      startSec: 36,
      endSec: 44,
      title: "تایید کی دیگه ارزشی نداره؟",
      subtitle: "پیج رو فالو کن که گم نشه",
      voText: "آخرین بار کی به خاطر حرف کسی که قبولش نداشتی از تصمیمت برگشتی؟ اگه می‌خوای پیجم گم نشه فالو کن، چون هنوز برات سواله که...",
      directedVoText: "[warm, lingering close into loop] آخرین بار کی به خاطر حرف کسی که قبولش نداشتی از تصمیمت برگشتی؟ اگه می‌خوای پیجم گم نشه فالو کن، چون هنوز برات سواله که...",
      emotion: "calm",
      intensity: 0.86,
      sfx: "chime",
      visualSymbol: "anchor",
      voiceDirection: "warm calm lingering Tehran close connecting back to beat 1",
    },
  ],
};
