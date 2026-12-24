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
  topic: "انفجار بعد از صبوری",
  checklistHeader: "سه‌گام عصبانیت ساختگی:",
  rescuerQuestion: "اون لحظه که صدات رفت بالا… یادته چند ساعت قبلشو قورت داده بودی؟",
  durationSec: 33,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "tehrani-short-hook-anti-skip-loop",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 4,
      title: "ساعت‌ها فشارت میده",
      subtitle: "بعد میگه تو عصبی‌ای",
      voText: "ساعت‌ها می‌ره رو مخت، بعد یهو میگه دیدی چقدر عصبی‌ای؟",
      emotion: "anger",
      intensity: 0.96,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "sharp knowing Tehrani tone, zero dead air, instant tension",
    },
    {
      id: "sign1",
      startSec: 4,
      endSec: 11,
      title: "تیکه‌های ریز و مداوم",
      subtitle: "نیش میزنه و میخنده",
      voText: "اولش با کنایه و شوخی عصبانیت می‌کنه، تو هم برای این‌که دعوا نشه هیچی نمیگی و می‌ریزی تو خودت.",
      emotion: "calm",
      intensity: 0.80,
      sfx: "whoosh",
      visualSymbol: "battery_drain",
      voiceDirection: "calm ironic restraint, slight slow down on hichi nemigi",
    },
    {
      id: "sign2",
      startSec: 11,
      endSec: 19,
      title: "لحظه انفجار و فیلمبرداری ذهنی",
      subtitle: "واکنشت میشه مدرک علیه تو",
      voText: "همین‌که یه بار صدات بالا میره، دیگه آروم می‌شینه و با خونسردی میگه ببین خودت کنترل نداری.",
      emotion: "anger",
      intensity: 0.90,
      sfx: "tick",
      visualSymbol: "shield",
      voiceDirection: "crisp chilling contrast on ba khoonsardi migeh",
    },
    {
      id: "sign3",
      startSec: 19,
      endSec: 26,
      title: "شرم بعد از واکنش",
      subtitle: "فکر می‌کنی مشکل از توئه",
      voText: "آخرش هم خودت شرمنده میشی، باور می‌کنی آدم بد ماجرا تویی و تمام اون آزارای قبلی یادت میره.",
      emotion: "depression",
      intensity: 0.86,
      sfx: "impact",
      visualSymbol: "anchor",
      voiceDirection: "warm empathetic drop, quiet heaviness",
    },
    {
      id: "reframe",
      startSec: 26,
      endSec: 33,
      title: "قبل از انفجار بلند شو",
      subtitle: "خروج زود، قدرت واقعی",
      voText: "اگه می‌خوای پیجمو گم نکنی فالو کن. دفعه بعد قبل از داد زدن فقط اتاقو ترک کن، چون",
      emotion: "insight",
      intensity: 0.94,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "grounded liberating release, smooth seamless loop into hook",
    },
  ],
};
