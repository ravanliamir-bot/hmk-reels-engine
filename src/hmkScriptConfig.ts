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
  topic: "خشم انباشته‌شده",
  checklistHeader: "مسیر انفجار خاموش:",
  rescuerQuestion: "اون روزی که سکوت کردی، واقعیت اینه که آروم بودی یا فقط خورده بودی تو خودت؟",
  durationSec: 36,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "tehrani-short-hook-anti-skip-loop",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 5,
      title: "سر یه لیوان آب منفجر نشدی",
      subtitle: "سر یک سال سکوت بود",
      voText: "سر یه لیوان آب منفجر نشدی؛ سر یک سال سکوت بود.",
      emotion: "anger",
      intensity: 0.96,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "sharp punchy immediate delivery, zero dead air, dry Tehrani honesty",
    },
    {
      id: "sign1",
      startSec: 5,
      endSec: 12,
      title: "اون جمله تکراری «مهم نیست»",
      subtitle: "هر بار یه تیکه قورت دادی",
      voText: "هر بار ناراحت شدی و گفتی ولش کن مهم نیست، در واقع یه پرونده باز توی سرت قفل کردی.",
      emotion: "depression",
      intensity: 0.84,
      sfx: "whoosh",
      visualSymbol: "battery_drain",
      voiceDirection: "observant warm tone, slight pause after gofti velesh kon",
    },
    {
      id: "sign2",
      startSec: 12,
      endSec: 20,
      title: "سکوت پاک نمی‌کنه، انبار می‌کنه",
      subtitle: "مثل دیگ زودپز بی‌سوپاپ",
      voText: "آدما فکر می‌کنن اگه چیزی نگن موضوع تموم میشه؛ نه، فقط مثل زودپز بی‌سوپاپ هی فشار جمع میشه.",
      emotion: "anxiety",
      intensity: 0.90,
      sfx: "tick",
      visualSymbol: "shield",
      voiceDirection: "building rhythmic tension, sharp clarity on na faghat mesl zoodpaz",
    },
    {
      id: "sign3",
      startSec: 20,
      endSec: 28,
      title: "آخرش هم خودت مقصر میشی",
      subtitle: "اون فقط امروز رو می‌بینه",
      voText: "وقتی آخرش سر یه حرف کوچیک می‌ترکی، طرف فقط داد امروزتو می‌بینه و اسمشو می‌ذاره عصبی‌بودن تو.",
      emotion: "despair",
      intensity: 0.86,
      sfx: "impact",
      visualSymbol: "anchor",
      voiceDirection: "quiet biting empathy, slight drop on esmesho mizare asabi boodan",
    },
    {
      id: "reframe",
      startSec: 28,
      endSec: 36,
      title: "همون لحظه بگو، نه یه سال بعد",
      subtitle: "جلوگیری از انفجار آخر",
      voText: "اگه می‌خوای پیجمو گم نکنی فالو کن. اگه همون روز اول حرفتو بزنی، اون‌وقته که دیگه",
      emotion: "insight",
      intensity: 0.94,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "warm grounded release, crisp seamless loop bridge straight into hook",
    },
  ],
};
