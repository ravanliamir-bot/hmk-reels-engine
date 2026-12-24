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
  topic: "پنهان کردن ناراحتی پشت شوخی",
  checklistHeader: "وقتی پشت شوخی قایم میشی:",
  rescuerQuestion: "تو هم وقتی دلت می‌شکنه می‌خندی و می‌گذری؟ آره یا نه؟",
  durationSec: 32,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "tehrani-short-hook-anti-skip-loop",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 4,
      title: "می‌خندی ولی می‌سوزی",
      subtitle: "شوخی برای مخفی کردن درد",
      voText: "می‌خندی که کسی نفهمه، ولی ته دلت هنوز از همون حرف می‌سوزه؟",
      emotion: "calm",
      intensity: 0.90,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "steady mid-register adult male Tehran voice, calm and clear",
    },
    {
      id: "sign1",
      startSec: 4,
      endSec: 11,
      title: "تبدیل درد به لطیفه",
      subtitle: "«بابا شوخی کردم»",
      voText: "تا یکی دلتو می‌شکونه، سریع به شوخی می‌گیری و می‌گی بی‌خیال چیزی نبود، فقط جو سنگین نشه.",
      emotion: "calm",
      intensity: 0.82,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "steady mid-register adult male Tehran voice, calm and clear",
    },
    {
      id: "sign2",
      startSec: 11,
      endSec: 19,
      title: "آدمای اطرافت نمی‌فهمن",
      subtitle: "چون نشون ندادی",
      voText: "بقیه چون خنده‌تو می‌بینن، خیال می‌کنن مشکلی نیست و دوباره همون حرفو راحت‌تر تکرار می‌کنن.",
      emotion: "anxiety",
      intensity: 0.86,
      sfx: "tick",
      visualSymbol: "battery_drain",
      voiceDirection: "steady mid-register adult male Tehran voice, calm and clear",
    },
    {
      id: "sign3",
      startSec: 19,
      endSec: 26,
      title: "آخرش یهو سرد میشی",
      subtitle: "خستگی پنهان",
      voText: "یه روز می‌بینی بدون هیچ دعوایی از همه فاصله گرفتی، فقط چون همیشه دردو پشت لبخند قایم کردی.",
      emotion: "depression",
      intensity: 0.84,
      sfx: "impact",
      visualSymbol: "anchor",
      voiceDirection: "steady mid-register adult male Tehran voice, calm and clear",
    },
    {
      id: "reframe",
      startSec: 26,
      endSec: 32,
      title: "ساده بگو ناراحت شدم",
      subtitle: "تو هم می‌خندی؟ آره یا نه",
      voText: "تو هم وقتی دلت می‌شکنه می‌خندی؟ تو کامنت بنویس آره یا نه. چون هنوز",
      emotion: "insight",
      intensity: 0.90,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "steady mid-register adult male Tehran voice, calm and clear",
    },
  ],
};
