import type { HmkVisualSymbol } from "./HmkVisualMetaphor";
import type { HmkEmotionCategory } from "./hmkMotionConfig";

export interface HmkScriptBeat {
  id: "hook" | "sign1" | "sign2" | "sign3" | "reframe";
  startSec: number;
  endSec: number;
  title: string;
  subtitle: string;
  voText: string; // Unvocalized natural Tehrani Persian (ZERO diacritics for Gemini TTS Iapetus)
  emotion: HmkEmotionCategory;
  intensity: number; // 1..10
  sfx: string;
  visualSymbol: HmkVisualSymbol;
}

export const HMK_LOCKED_SCRIPT: {
  topic: string;
  durationSec: number;
  voicePipeline: string;
  writingStyle: string;
  beats: HmkScriptBeat[];
} = {
  topic: "فرهنگ سرگرم کردن به جای مواجهه (عشق و اراده - فصل ۱)",
  durationSec: 50,
  voicePipeline: "Gemini TTS Iapetus (no diacritics) -> RVC HMK_v3 (-14.3 LUFS)",
  writingStyle: "hamid-reel-voice: 4th-wall hook + ironic empathy + somatic present-tense + playful CTA + open loop",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 4,
      title: "قلاب (Hook)",
      subtitle: "واسه خستگی رو گوشی هستی یا از تنهایی فرار میکنی؟",
      voText: "صبر کن ببینم. نه تو، حتما دیدی از بس اسکرول کردی تا رسیدی به من. حتما خیلی هم حال داده تا الان نه؟ کل خستگی روزت در رفت، حالا واسه خستگی نشستی رو گوشی یا چون نمیخوای حس کنی تنهایی؟",
      emotion: "anxiety",
      intensity: 7,
      sfx: "tension_riser",
      visualSymbol: "spark",
    },
    {
      id: "sign1",
      startSec: 4,
      endSec: 14,
      title: "نشونه ۱",
      subtitle: "اول: حتی تو حموم و رانندگی هم یه چیزی روشنه",
      voText: "نشونه اول، از وقتی چشم باز میکنی تا بخوابی، یه ویدیو یا پادکست و اهنگ روشنه؛ انگار دو دقیقه سکوت برات طاقت فرساست.",
      emotion: "anxiety",
      intensity: 6,
      sfx: "tick_reveal",
      visualSymbol: "anchor",
    },
    {
      id: "sign2",
      startSec: 14,
      endSec: 28,
      title: "نشونه ۲ (اوج)",
      subtitle: "دوم: گوشی رو می‌ذاری کنار، یهو دلت می‌گیره",
      voText: "دومیش ترسناکتره؛ همون لحظه ای که داری اینستا میچرخی، یه سنگینی مبهم میاد رو سینت که اصلا نمیدونی مال چیه.",
      emotion: "anxiety",
      intensity: 8,
      sfx: "heartbeat_low",
      visualSymbol: "bandage",
    },
    {
      id: "sign3",
      startSec: 28,
      endSec: 40,
      title: "نشونه ۳ (خستگی)",
      subtitle: "سوم: چشمت خسته‌ست، اما ذهنت هنوز می‌دوه",
      voText: "سومین نشونه، بدن از خستگی میخوابه ولی ذهن هنوز تو سر و صدا گیر کرده؛ چون هیچ وقت اجازه ندادی حرفاشو بزنه.",
      emotion: "depression",
      intensity: 7,
      sfx: "tension_riser",
      visualSymbol: "battery_drain",
    },
    {
      id: "reframe",
      startSec: 40,
      endSec: 50,
      title: "سوال کلیدی + لوپ",
      subtitle: "به فکر فرو رفتی؟ بیا تو پیج که بیشتر بهمت بریزم",
      voText: "یه لحظه گوشی که تو دستته، به این فکر کن که الان اگر به حس اضطراب و نگرانی تو بدنت توجه کنی بهت چیو نشون میده؟ چی شد که فکر کردی نمیتونی به این مسئله به شکل یه مشکل نگاه کنی؟ به فکر فرو رفتی بیا تو پیج که بیشتر بهمت بریزم. راستی اون ویدیو رو دیدی که طرف...",
      emotion: "insight",
      intensity: 6,
      sfx: "warm_chime_resolve",
      visualSymbol: "unlocked_gate",
    },
  ],
};
