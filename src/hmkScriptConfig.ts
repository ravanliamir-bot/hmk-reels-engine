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
  rescuerQuestion?: string;
  durationSec: number;
  voicePipeline: string;
  writingStyle: string;
  beats: HmkScriptBeat[];
} = {
  topic: "تکنیک داریم، ولی عشق نه! (عشق و اراده - فصل ۱)",
  checklistHeader: "۳ نشونه رابطه مکانیکی",
  rescuerQuestion: "آخرین باری که واقعی حاضر بودی کی بود؟",
  durationSec: 46,
  voicePipeline: "Gemini TTS Iapetus (single-call, آ kept) -> RVC HMK_v3 -> silence trim (<=0.06s) -> faster-whisper per-word",
  writingStyle: "copywriting + hmk-reels-director V3.1: concrete scenes, short punchy clauses, isolated crisp CTA, seamless loop bridge",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 7.5,
      title: "",
      subtitle: "تا حالا شده تو اوج یه رابطه، هیچی حس نکنی؟",
      voText: "صبر کن ببینم. تا حالا شده تو اوج یه رابطه، یهو حس کنی هیچ چی حس نمی کنی؟",
      emotion: "anxiety",
      intensity: 7,
      sfx: "tension_riser",
      visualSymbol: "spark",
    },
    {
      id: "sign1",
      startSec: 7.5,
      endSec: 17,
      title: "نشونه اول",
      subtitle: "تکرار فرمول به جای حضور واقعی",
      voText: "نشونه اول. وسط بحث یا نزدیکی، به جای اینکه طرف مقابلتو ببینی، تو ذهنت داری فکر می کنی الان چه جمله ای بگم که بحث جمع بشه.",
      emotion: "anxiety",
      intensity: 6,
      sfx: "tick_reveal",
      visualSymbol: "shield",
    },
    {
      id: "sign2",
      startSec: 17,
      endSec: 27,
      title: "نشونه دوم",
      subtitle: "دلت دنبال کارنامه است، نه لمس لحظه",
      voText: "نشونه دوم. بعد از یه قرار خوب، اولین حست آرامش نیست. یواشکی چک می کنی ببینی چقدر خوب عمل کردی و امتیازت چند شد.",
      emotion: "anxiety",
      intensity: 8,
      sfx: "heartbeat_low",
      visualSymbol: "bandage",
    },
    {
      id: "sign3",
      startSec: 27,
      endSec: 36,
      title: "نشونه سوم",
      subtitle: "خستگی بعد از یه رابطه به ظاهر بی نقص",
      voText: "نشونه سوم. همه چی ظاهرا مرتبه و دعوایی هم نبوده، ولی وقتی برمی گردی خونه، اونقدر خسته ای انگار دو ساعت روی صحنه تئاتر اجرا کردی.",
      emotion: "depression",
      intensity: 7,
      sfx: "tension_riser",
      visualSymbol: "battery_drain",
    },
    {
      id: "reframe",
      startSec: 36,
      endSec: 46,
      title: "",
      subtitle: "اگه می خوای پیجمو گم نکنی، فالو کن.",
      voText: "مشکل از آدم کنارت نیست. یاد گرفتی به جای تجربه کردن، فقط اجرا کنی. اگه می خوای پیجمو گم نکنی، فالو کن. راستی قبل اینکه بری،",
      emotion: "insight",
      intensity: 6,
      sfx: "warm_chime_resolve",
      visualSymbol: "unlocked_gate",
    },
  ],
};
