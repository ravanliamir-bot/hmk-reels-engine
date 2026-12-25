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
  topic: "چرخه قطع و وصل و بازگشت به رابطه سمی",
  checklistHeader: "چرا دوباره برمی‌گردی:",
  rescuerQuestion: "تو هم تو این چرخه گیر کردی؟ تو کامنت بنویس چرخه",
  durationSec: 32,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "tehrani-short-hook-anti-skip-loop",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 4,
      title: "دور میشی، دوباره پیام میدی",
      subtitle: "چرخه قطع و وصل",
      voText: "وقتی ازش دور میشی انقدر حالت بد میشه که دوباره پیام میدی، نه؟",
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
      title: "تصمیم فقط منطقی نیست",
      subtitle: "دفاع درونی و حس گناه",
      voText: "بقیه راحت می‌گن بلاکش کن، ولی این تصمیم منطقی نیست؛ یه دفاع درونی و حس گناه ولت نمی‌کنه.",
      emotion: "calm",
      intensity: 0.84,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "steady mid-register adult male Tehran voice, calm and clear",
    },
    {
      id: "sign2",
      startSec: 11,
      endSec: 19,
      title: "فشار بدنی و دلتنگی",
      subtitle: "سنگینی سینه و ترس از جدایی",
      voText: "چند ساعت بعد سینه سنگین میشه، نفست تنگ میشه و دلتنگی جوری فشار میاره که قید مرزهاتو می‌زنی.",
      emotion: "anxiety",
      intensity: 0.88,
      sfx: "tick",
      visualSymbol: "battery_drain",
      voiceDirection: "steady mid-register adult male Tehran voice, calm and clear",
    },
    {
      id: "sign3",
      startSec: 19,
      endSec: 26,
      title: "تکرار از اول",
      subtitle: "دو روز آرامش، بعد همان چرخه",
      voText: "برمی‌گردی، دو روز آرامشه، بعد همون دعوای قدیمی و سردی از اول شروع میشه.",
      emotion: "depression",
      intensity: 0.85,
      sfx: "impact",
      visualSymbol: "anchor",
      voiceDirection: "steady mid-register adult male Tehran voice, calm and clear",
    },
    {
      id: "reframe",
      startSec: 26,
      endSec: 32,
      title: "این چرخه را بشناس",
      subtitle: "تو کامنت بنویس چرخه",
      voText: "اگه تو این چرخه گیر کردی، تو کامنت بنویس چرخه. تا بدونی چرا",
      emotion: "insight",
      intensity: 0.90,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "steady mid-register adult male Tehran voice, calm and clear",
    },
  ],
};
