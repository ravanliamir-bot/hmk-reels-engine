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
  topic: "شلوغه یا بی‌تفاوت؟",
  checklistHeader: "سه نشونه‌ی قطره‌چکونی‌کردن:",
  rescuerQuestion: "تو رابطه‌ای یا فقط منتظر یه پیام بعدی نشستی؟",
  durationSec: 44,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "tehrani-raw-sarcastic-loop",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 8,
      title: "واقعاً سرش شلوغه؟",
      subtitle: "جواب سه روزه و انتظارِ بی‌صدا",
      voText: "خدایی هنوزم باور می‌کنی این همه سرش شلوغه؟ آره بابا، یه جوری پیاماتو بعد سه روز جواب میده انگار مدیرعامل یه کارخونه‌ست.",
      emotion: "anxiety",
      intensity: 0.9,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "warm slightly sarcastic Tehrani friend tone, natural conversational pace",
    },
    {
      id: "sign1",
      startSec: 8,
      endSec: 17,
      title: "نشونه اول",
      subtitle: "آدمی که می‌خوادت تکلیفتو روشن می‌ذاره",
      voText: "آدمی که حواسش به توئه، وسط شلوغی هم یه ویس ده ثانیه‌ای می‌فرسته میگه شب برسم خودم می‌زنگم، خیالت راحت.",
      emotion: "calm",
      intensity: 0.78,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "steady warm honest tone, grounded clarity",
    },
    {
      id: "sign2",
      startSec: 17,
      endSec: 26,
      title: "نشونه دوم",
      subtitle: "یه استیکر بعد سه روز سکوت",
      voText: "ولی این رفیقمون؟ سه روز غیب میشه، یه دونه استیکر می‌فرسته که فقط ببینه هنوز سر جات نشستی یا نه.",
      emotion: "anger",
      intensity: 0.86,
      sfx: "impact",
      visualSymbol: "battery_drain",
      voiceDirection: "dry knowing sarcasm, crisp pause after rafeghamoon",
    },
    {
      id: "sign3",
      startSec: 26,
      endSec: 35,
      title: "نشونه سوم",
      subtitle: "به‌جای اعتراض، باز بهونه می‌سازی",
      voText: "تو هم باز دلت قنج میره و میگی بیچاره حتما درگیره، حتی اگه یه هفته‌ست درست با هم حرف نزده باشین.",
      emotion: "depression",
      intensity: 0.82,
      sfx: "impact",
      visualSymbol: "bandage",
      voiceDirection: "gentle empathetic tone, quiet honesty",
    },
    {
      id: "reframe",
      startSec: 35,
      endSec: 44,
      title: "یه لحظه صبر کن",
      subtitle: "اسم این شلوغی نیست",
      voText: "یه بار جای اینکه دنبال بهونه بگردی، فقط نگاه کن آخرین بار کی خودت آروم بودی تو این رابطه. بعد دوباره از خودت می‌پرسی",
      emotion: "insight",
      intensity: 0.94,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "soft liberating clarity, stop mid-clause smoothly for seamless loop",
    },
  ],
};
