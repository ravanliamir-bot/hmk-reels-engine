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
  checklistHeader: "سه نشونه نابلدی عمدی:",
  rescuerQuestion: "واقعا یاد نمی‌گیره یا فقط راحت‌تره تو انجام بدی؟",
  durationSec: 43,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "tehrani-raw-sarcastic-loop",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 7,
      title: "نکنه خرابش کنه؟",
      subtitle: "وقتی یه کار ساده می‌سپاری بهش",
      voText: "تا یه کار ساده می‌سپاری بهش، شونه‌هات یهو سفت میشه که نکنه خرابش کنه؟",
      emotion: "anxiety",
      intensity: 0.9,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "warm slightly sarcastic Tehrani friend tone, somatic tension in shoulders",
    },
    {
      id: "sign1",
      startSec: 7,
      endSec: 15,
      title: "نشونه اول",
      subtitle: "جمله «تو بهتر انجامش میدی»",
      voText: "وقتی میگه بلد نیستم، تو خودت بهتر انجامش میدی، کم‌کم تمام کارای ریز و درشت خونه میفته گردن تو.",
      emotion: "calm",
      intensity: 0.78,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "steady warm observant tone, slight ironic quote on balad nistam",
    },
    {
      id: "sign2",
      startSec: 15,
      endSec: 24,
      title: "نشونه دوم",
      subtitle: "بیرون بلده، تو خونه یهو نابلده",
      voText: "جالبه بیرون خونه همه‌چی رو عالی یاد می‌گیره، ولی وسط زندگی مشترک یهو یادش میره ماشین لباسشویی کجاست.",
      emotion: "anger",
      intensity: 0.86,
      sfx: "impact",
      visualSymbol: "battery_drain",
      voiceDirection: "dry knowing sarcasm, natural pause before vali vasat zendegi",
    },
    {
      id: "sign3",
      startSec: 24,
      endSec: 33,
      title: "نشونه سوم",
      subtitle: "ولش کن، خودم انجام میدم",
      voText: "آخرش هم اینقدر خسته و کلافه میشی که با خودت میگی ولش کن خودم انجام میدم، حوصله بحث ندارم.",
      emotion: "depression",
      intensity: 0.82,
      sfx: "impact",
      visualSymbol: "bandage",
      voiceDirection: "gentle empathetic tone, quiet exhaustion",
    },
    {
      id: "reframe",
      startSec: 33,
      endSec: 43,
      title: "یه بار دست نزن",
      subtitle: "بذار خودش مسئولیتشو برداره",
      voText: "اگه می‌خوای پیجمو گم نکنی فالو کن. یه بار فقط کارو خراب تحویل بگیر و دست نزن. اون‌وقته که می‌فهمی",
      emotion: "insight",
      intensity: 0.94,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "warm liberating clarity, smooth seamless bridge back to hook",
    },
  ],
};
