import type { HmkVisualSymbol } from "./HmkVisualMetaphor";
import type { HmkEmotionCategory } from "./hmkMotionConfig";

export interface HmkScriptBeat {
  id: "hook" | "sign1" | "sign2" | "sign3" | "reframe";
  startSec: number;
  endSec: number;
  title: string;
  subtitle: string;
  voText: string; // Unvocalized natural Tehrani Persian (ZERO diacritics except real letter آ)
  emotion: HmkEmotionCategory;
  intensity: number; // 1..10
  sfx: string;
  visualSymbol: HmkVisualSymbol;
}

export const HMK_LOCKED_SCRIPT: {
  topic: string;
  checklistHeader?: string;
  durationSec: number;
  voicePipeline: string;
  writingStyle: string;
  beats: HmkScriptBeat[];
} = {
  topic: "همه‌چی می‌فهمی، ولی هیچ تصمیمی نمی‌گیری (عشق و اراده - فصل ۱)",
  checklistHeader: "۳ نشونه فرار از تصمیم",
  durationSec: 50,
  voicePipeline: "Gemini TTS Iapetus (single-call, no diacritics, آ kept) -> RVC HMK_v3 (-14.3 LUFS)",
  writingStyle: "hamid-reel-voice: 4th-wall hook + ironic empathy + somatic present-tense + playful CTA + open loop",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 8,
      title: "",
      subtitle: "کل کتابا رو خوندی، ولی تصمیم رو عقب میندازی؟",
      voText: "صبر کن ببینم. از این آدمایی که کل کتابای روانشناسی رو خوندی ولی یه تصمیم ساده رو سه ماهه عقب میندازی؟",
      emotion: "anxiety",
      intensity: 7,
      sfx: "tension_riser",
      visualSymbol: "spark",
    },
    {
      id: "sign1",
      startSec: 8,
      endSec: 18,
      title: "نشونه اول",
      subtitle: "تحقیق بی‌پایان به جای انتخاب واقعی",
      voText: "نشونه اول، برای هر کاری صد تا ویدیو و مقاله میبینی؛ اسمشو میذاری تحقیق، ولی تهش فقط داری از انتخاب کردن فرار میکنی.",
      emotion: "anxiety",
      intensity: 6,
      sfx: "tick_reveal",
      visualSymbol: "shield",
    },
    {
      id: "sign2",
      startSec: 18,
      endSec: 30,
      title: "نشونه دوم",
      subtitle: "قفل شدن گلو لحظه یک بله یا نه ساده",
      voText: "دومیش بدتره؛ همون لحظه که باید یه پیام بدی یا نه بگی، یه قفل سنگین میاد رو گلوت و مغزت هی سناریو میسازه.",
      emotion: "anxiety",
      intensity: 8,
      sfx: "heartbeat_low",
      visualSymbol: "bandage",
    },
    {
      id: "sign3",
      startSec: 30,
      endSec: 40,
      title: "نشونه سوم",
      subtitle: "خستگی از درجا زدن زیر نقاب رشد",
      voText: "سومین نشونه، از این درجا زدن خسته ای ولی وانمود میکنی هنوز وقت هست و داری روی خودت کار میکنی.",
      emotion: "depression",
      intensity: 7,
      sfx: "tension_riser",
      visualSymbol: "battery_drain",
    },
    {
      id: "reframe",
      startSec: 40,
      endSec: 50,
      title: "",
      subtitle: "منتظری مطمئن شی یا از انتخاب میترسی؟",
      voText: "الان راستشو بگو: منتظری مطمئن شی، یا میترسی اگه انتخاب کنی دیگه نتونی خودتو گول بزنی؟ بیا تو پیج که بیشتر بهمت بریزم. راستی اون قصه تکنیک و عشق...",
      emotion: "insight",
      intensity: 6,
      sfx: "warm_chime_resolve",
      visualSymbol: "unlocked_gate",
    },
  ],
};
