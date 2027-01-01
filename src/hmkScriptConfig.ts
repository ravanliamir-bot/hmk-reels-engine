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
  topic: "مقایسه پنهانی زندگی خودت با آدم های اینستا (kw-p-05)",
  checklistHeader: "وقتی یه استوری کل روزت رو خراب می کنه:",
  rescuerQuestion: "آخرین بار کی بعد از اسکرول، حست نسبت به خودت پایین اومد؟",
  durationSec: 36,
  voicePipeline: "gemini-tts-fenrir-f0-gated-no-rvc",
  writingStyle: "tehrani-colloquial-viral-hook-scientific-wrapup-loop",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 6,
      title: "یه استوری، یه روز خراب",
      subtitle: "گوشی رو می ذاری کنار ولی حال بد می مونه",
      voText: "یه استوری ساده از سفر یا کافه می بینی، گوشی رو می ذاری کنار؛ ولی یهو کل روزت خراب می شه.",
      directedVoText: "[natural, immediate, relatable Tehran voice] یه استوری ساده از سفر یا کافه می بینی، گوشی رو می ذاری کنار؛ ولی یهو کل روزت خراب می شه.",
      emotion: "anxiety",
      intensity: 0.9,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "steady adult male Tehran voice, vivid everyday scene opener",
    },
    {
      id: "mirror",
      startSec: 6,
      endSec: 13,
      title: "رقابت بی صدا تو ذهن",
      subtitle: "چرا همه جلوترن و تو هنوز اینجایی؟",
      voText: "حتی به کسی نمی گی، فقط تو دلت با خودت کلنجار می ری که چرا همه جلوترن و تو هنوز اینجایی.",
      directedVoText: "[quiet, empathetic, observant pace] حتی به کسی نمی گی، فقط تو دلت با خودت کلنجار می ری که چرا همه جلوترن و تو هنوز اینجایی.",
      emotion: "depression",
      intensity: 0.87,
      sfx: "whoosh",
      visualSymbol: "battery_drain",
      voiceDirection: "steady adult male Tehran voice, warm candid recognition",
    },
    {
      id: "trap",
      startSec: 13,
      endSec: 20,
      title: "چرا آنفالو کردن کافی نیست",
      subtitle: "مغز دوباره خودش می ره سراغ مقایسه",
      voText: "بقیه می گن مقایسه نکن و آنفالو کن؛ ولی تو خودت هم می دونی دست خودت نیست، مغز دوباره می ره سراغش.",
      directedVoText: "[slightly wry, honest beat] بقیه می گن مقایسه نکن و آنفالو کن؛ ولی تو خودت هم می دونی دست خودت نیست، مغز دوباره می ره سراغش.",
      emotion: "despair",
      intensity: 0.85,
      sfx: "pulse",
      visualSymbol: "shield",
      voiceDirection: "steady adult male Tehran voice, light honest contrast",
    },
    {
      id: "insight",
      startSec: 20,
      endSec: 29,
      title: "نسخه علمی: خطای تک فریم",
      subtitle: "پشت صحنه تو در برابر قاب بریده شده بقیه",
      voText: "واقعیت علمی اینه که مغز مقایسه رو برای پیدا کردن مسیرش می سازه. خطای اصلی اینه که پشت صحنه واقعی خودت رو با تک فریم بریده شده بقیه می سنجی.",
      directedVoText: "[clear clinical insight, grounded pivot] واقعیت علمی اینه که مغز مقایسه رو برای پیدا کردن مسیرش می سازه. خطای اصلی اینه که پشت صحنه واقعی خودت رو با تک فریم بریده شده بقیه می سنجی.",
      emotion: "insight",
      intensity: 0.93,
      sfx: "pulse",
      visualSymbol: "unlocked_gate",
      voiceDirection: "steady adult male Tehran voice, crisp evidence-based wrap-up",
    },
    {
      id: "reframe",
      startSec: 29,
      endSec: 36,
      title: "فاصله واقعی رو ببین",
      subtitle: "آخرین بار کی دلت گرفت؟",
      voText: "فقط بگو آخرین بار کی بعد از اسکرول، حست نسبت به خودت پایین اومد؟",
      directedVoText: "[warm, lingering, empathetic close into loop] فقط بگو آخرین بار کی بعد از اسکرول، حست نسبت به خودت پایین اومد؟",
      emotion: "calm",
      intensity: 0.86,
      sfx: "chime",
      visualSymbol: "anchor",
      voiceDirection: "warm calm Tehran close linking seamlessly back to beat 1",
    },
  ],
};
