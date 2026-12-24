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
  topic: "جابه‌جایی شاکی و متهم",
  checklistHeader: "چطور جات با متهم عوض میشه:",
  rescuerQuestion: "تو گفتی دلت شکسته… آخرش کی معذرت‌خواهی کرد؟",
  durationSec: 34,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "tehrani-short-hook-anti-skip-loop",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 4,
      title: "از درد خودت گفتی",
      subtitle: "آخرش نازشو کشیدی؟",
      voText: "اومدی از دردت بگی، آخرش داشتی نازشو می‌کشیدی؟",
      emotion: "anger",
      intensity: 0.94,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "sharp knowing Tehrani tone, zero dead air, instant hook punch",
    },
    {
      id: "sign1",
      startSec: 4,
      endSec: 11,
      title: "انکار و حمله همزمان",
      subtitle: "«همیشه دنبال بهونه‌ای»",
      voText: "آروم میگی دلم شکست، یهو قیافه می‌گیره و میگه تو خودت همیشه دنبال بهونه‌ای برای دعوا و بحث.",
      emotion: "anger",
      intensity: 0.86,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "calm ironic lift on quoted blame shift",
    },
    {
      id: "sign2",
      startSec: 11,
      endSec: 20,
      title: "موضوع بحث عوض میشه",
      subtitle: "ایراد اصلی گم میشه",
      voText: "بعد بحث عوض میشه، دیگه موضوع اشتباه اون نیست، موضوع اینه که چرا با لحن بد حرف زدی و ناراحتش کردی.",
      emotion: "calm",
      intensity: 0.82,
      sfx: "tick",
      visualSymbol: "battery_drain",
      voiceDirection: "dry analytical clarity, slight pause after eshtebah oon nist",
    },
    {
      id: "sign3",
      startSec: 20,
      endSec: 28,
      title: "آخرش تو معذرت می‌خوای",
      subtitle: "یادت میره چی شروع شد",
      voText: "تو وسط گریه کم میاری، معذرت می‌خوای و یادت میره این ماجرا سر چی شروع شده بود.",
      emotion: "depression",
      intensity: 0.86,
      sfx: "impact",
      visualSymbol: "anchor",
      voiceDirection: "gentle empathetic drop, quiet heaviness",
    },
    {
      id: "reframe",
      startSec: 28,
      endSec: 34,
      title: "برگردیم سر موضوع",
      subtitle: "تله رو همونجا ببند",
      voText: "اگه می‌خوای پیجمو گم نکنی فالو کن. دفعه بعد فقط مکث کن و بگو برگردیم سر موضوع، چون",
      emotion: "insight",
      intensity: 0.94,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "warm grounded release, seamless loop straight into hook",
    },
  ],
};
