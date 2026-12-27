import type { HmkVisualSymbol } from "./HmkVisualMetaphor";
import type { HmkEmotionCategory } from "./hmkMotionConfig";

export interface HmkScriptBeat {
  id: "hook" | "sign1" | "sign2" | "sign3" | "reframe";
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
  topic: "چرا هنوز دنبال تایید آدم‌هایی هستی که خودت هم قبولشون نداری؟",
  checklistHeader: "دامِ تایید گرفتن:",
  rescuerQuestion: "تو هم این تجربه رو داشتی؟ وقتی کسی تاییدت نمی‌کنه چه حسی میاد سراغت؟",
  durationSec: 30,
  voicePipeline: "gemini-tts-fenrir-f0-gated-no-rvc",
  writingStyle: "tehrani-lepera-gibson-hook-script-in-beat4-broken-loop-open-cta",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 5,
      title: "از کسی که قبولش نداری، تایید می‌خوای؟",
      subtitle: "وابستگی پنهان",
      voText: "شده نظر یه آدمی که اصلا سبک زندگیش رو قبول نداری، کل روزت رو خراب کنه؟",
      directedVoText: "[calm, sharp curiosity] شده نظر یه آدمی که اصلا سبک زندگیش رو قبول نداری، [soft, honest empathy] کل روزت رو خراب کنه؟",
      emotion: "anxiety",
      intensity: 0.90,
      sfx: "impact",
      visualSymbol: "battery_drain",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "sign1",
      startSec: 5,
      endSec: 11,
      title: "تو دنبال حرف اون نیستی",
      subtitle: "نیاز قدیمی به پذیرش",
      voText: "تو واقعا به تایید اون شخص احتیاج نداری؛ فقط مغزت هر مخالفتی رو شبیه طرد شدنِ قدیمی می‌بینه.",
      directedVoText: "[firm, clear] تو واقعا به تایید اون شخص احتیاج نداری؛ [quiet, warm honesty] فقط مغزت هر مخالفتی رو شبیه طرد شدنِ قدیمی می‌بینه.",
      emotion: "depression",
      intensity: 0.85,
      sfx: "whoosh",
      visualSymbol: "anchor",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "sign2",
      startSec: 11,
      endSec: 17,
      title: "بهای قرض گرفتن ارزشت",
      subtitle: "فرسایش خودباوری",
      voText: "وقتی کنترل حالِ خوبتو می‌دی دست دیگران، حتی برای خودت بودن هم باید ازشون اجازه بگیری.",
      directedVoText: "[steady, direct] وقتی کنترل حالِ خوبتو می‌دی دست دیگران، [lower, reflective weight] حتی برای خودت بودن هم باید ازشون اجازه بگیری.",
      emotion: "anger",
      intensity: 0.84,
      sfx: "pulse",
      visualSymbol: "shield",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "sign3",
      startSec: 17,
      endSec: 24,
      title: "یه جمله ساده قبل از توضیح دادن",
      subtitle: "پس گرفتن قدرت",
      voText: "دفعه بعد به‌جای توجیه کردن، آروم به خودت بگو: نظر اون مال خودشه؛ لازم نیست من خودم رو براش ثابت کنم.",
      directedVoText: "[warm, grounded] دفعه بعد به‌جای توجیه کردن، آروم به خودت بگو: [clear, calm confidence] نظر اون مال خودشه؛ لازم نیست من خودم رو براش ثابت کنم.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "reframe",
      startSec: 24,
      endSec: 30,
      title: "تو هم این تجربه رو داشتی؟",
      subtitle: "حستو تو کامنت بنویس",
      voText: "تو هم این تجربه رو داشتی؟ تو کامنت برام بنویس اون لحظه چه حسی داشتی. راستی، برای تو هم",
      directedVoText: "[gentle, open invitation] تو هم این تجربه رو داشتی؟ تو کامنت برام بنویس اون لحظه چه حسی داشتی. [light, natural bridge] راستی، برای تو هم",
      emotion: "insight",
      intensity: 0.92,
      sfx: "soft_pop",
      visualSymbol: "spark",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
  ],
};
