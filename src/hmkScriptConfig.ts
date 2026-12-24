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
  topic: "نابلدی عمدی",
  checklistHeader: "تله ساده نابلدی عمدی:",
  rescuerQuestion: "بگو ببینم، بیرون هم همین‌قدر نابلده یا فقط برای تو یاد نمی‌گیره؟",
  durationSec: 36,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "tehrani-short-hook-anti-skip-loop",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 5,
      title: "بلد نیست یا راحتی طلبه؟",
      subtitle: "جمله همیشگی «تو بهتر بلدی»",
      voText: "بلد نیست، یا فقط می‌دونه آخرش خودت انجامش میدی؟",
      emotion: "anger",
      intensity: 0.94,
      sfx: "impact",
      visualSymbol: "battery_drain",
      voiceDirection: "sharp knowing Tehrani tone, zero dead air, instant hook punch",
    },
    {
      id: "sign1",
      startSec: 5,
      endSec: 12,
      title: "یه تعریف کوچیک، یه بار سنگین",
      subtitle: "«تو خیلی تمیز انجامش میدی»",
      voText: "وقتی میگه دستم به کار نمیره، تو خیلی بهتر انجامش میدی، در واقع داره بارو میندازه رو دوش تو.",
      emotion: "calm",
      intensity: 0.80,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "calm ironic clarity, slight quote lift on to kheyli behtar",
    },
    {
      id: "sign2",
      startSec: 12,
      endSec: 20,
      title: "بیرون عالی، خونه نابلد",
      subtitle: "انتخابی بودن بی‌عرضگی",
      voText: "سر کار و بین رفیقاش همه‌چیزو تو پنج دقیقه یاد می‌گیره، ولی وسط خونه یهو حافظه‌ش پاک میشه.",
      emotion: "anger",
      intensity: 0.88,
      sfx: "tick",
      visualSymbol: "spark",
      voiceDirection: "dry subtle sarcasm, crisp emphasis on vasat khoone yeho",
    },
    {
      id: "sign3",
      startSec: 20,
      endSec: 28,
      title: "آخرش هم خودت خسته میشی",
      subtitle: "ولش کن خودم انجام میدم",
      voText: "تو هم از بس حوصله بحث نداری، زیر لب میگی ولش کن خودم درستش می‌کنم و همه‌چی میفته گردنت.",
      emotion: "depression",
      intensity: 0.84,
      sfx: "impact",
      visualSymbol: "anchor",
      voiceDirection: "gentle empathetic drop, quiet exhaustion",
    },
    {
      id: "reframe",
      startSec: 28,
      endSec: 36,
      title: "یه بار خراب تحویل بگیر",
      subtitle: "دست نزن تا یاد بگیره",
      voText: "اگه می‌خوای پیجمو گم نکنی فالو کن. یه بار فقط دست نزن تا بفهمی",
      emotion: "insight",
      intensity: 0.94,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "warm liberating release, smooth seamless loop straight into hook",
    },
  ],
};
