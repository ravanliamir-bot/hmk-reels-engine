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
  topic: "سندروم ایمپاستر و ترس از لو رفتن قبل از ارائه",
  checklistHeader: "نشانه‌های فشار پنهان:",
  rescuerQuestion: "تو کدومی: ۱) قبل ارائه قفل می‌شی یا ۲) بعدش خودتو می‌کوبی؟",
  durationSec: 26,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "tehrani-short-hook-anti-skip-loop-25s",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 4,
      title: "ترس از لو رفتن قبل از ارائه",
      subtitle: "۱) قبل ارائه قفل یا ۲) بعدش خودسرزنشی؟",
      voText: "شب قبل از ارائه، از ترس لو رفتن خوابت نمی‌بره؟",
      emotion: "calm",
      intensity: 0.90,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "steady mid-register adult male Tehran voice, calm and clear",
    },
    {
      id: "sign1",
      startSec: 4,
      endSec: 9,
      title: "همه‌چی شانسیه",
      subtitle: "نادیده گرفتن زحمت واقعی",
      voText: "همه می‌گن موفقی، ولی تو ذهنت همه‌چی شانسیه.",
      emotion: "calm",
      intensity: 0.84,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "steady mid-register adult male Tehran voice, calm and clear",
    },
    {
      id: "sign2",
      startSec: 9,
      endSec: 15,
      title: "فقط یک درصد ایراد",
      subtitle: "قفل شدن روی نقص کوچک",
      voText: "نود و نه درصد کار عالیه، ولی تو سرت فقط همون یک درصد ایراد می‌چرخه.",
      emotion: "anxiety",
      intensity: 0.88,
      sfx: "tick",
      visualSymbol: "battery_drain",
      voiceDirection: "steady mid-register adult male Tehran voice, calm and clear",
    },
    {
      id: "sign3",
      startSec: 15,
      endSec: 20,
      title: "سخت‌ترین رئیس تو سرت",
      subtitle: "فرسودگی پنهان",
      voText: "سخت‌ترین رئیس زندگیت مدیرت نیست؛ همون صداییه که نمی‌ذاره نفس بکشی.",
      emotion: "depression",
      intensity: 0.85,
      sfx: "impact",
      visualSymbol: "anchor",
      voiceDirection: "steady mid-register adult male Tehran voice, calm and clear",
    },
    {
      id: "reframe",
      startSec: 20,
      endSec: 26,
      title: "۱ یا ۲؟ تو کامنت بنویس",
      subtitle: "انتخاب سریع برای شناخت الگو",
      voText: "تو کدومی؟ یک، قبل ارائه قفل می‌شی، دو، بعدش خودتو می‌کوبی؟ بنویس یک یا دو. چون هنوز",
      emotion: "insight",
      intensity: 0.90,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "steady mid-register adult male Tehran voice, calm and clear",
    },
  ],
};
