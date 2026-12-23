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
  topic: "سرد شدن تدریجی و گوستینگ بی‌صدا",
  checklistHeader: "سه نشونه گوستینگ بی‌صدا:",
  rescuerQuestion: "اون واقعا سرش شلوغه یا آروم‌آروم داره ازت فاصله می‌گیره؟",
  durationSec: 44,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "tehrani-colloquial-syntactic-loop",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 8,
      title: "وقتی یهو سرد می‌شه",
      subtitle: "آنلاینه، ولی جواب نمی‌ده",
      voText: "آدمی که یهو جواب پیام‌هات رو سه ساعت بعد می‌ده، ولی استوری‌ت رو تو ثانیه اول می‌بینه، سرش شلوغ نیست. داره کم‌کم می‌ره.",
      emotion: "anxiety",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "battery_drain",
      voiceDirection: "calm intimate Tehran Persian, slight knowing pause before last sentence",
    },
    {
      id: "sign1",
      startSec: 8,
      endSec: 17,
      title: "نشونه اول",
      subtitle: "مکالمه کوتاه و بی‌جان",
      voText: "اولش فقط لحنش عوض می‌شه. دیگه سوال نمی‌پرسه، فقط با یه کلمه جواب می‌ده تا بحث زود تموم شه و تو حس کنی مزاحمی.",
      emotion: "depression",
      intensity: 0.78,
      sfx: "whoosh",
      visualSymbol: "bandage",
      voiceDirection: "warm grounded tone, subtle empathy",
    },
    {
      id: "sign2",
      startSec: 17,
      endSec: 26,
      title: "نشونه دوم",
      subtitle: "برنامه می‌چینه، کنسل می‌کنه",
      voText: "بعدش وعده می‌ده ببینمت، ولی دقیق قبل از قرار می‌گه یه کار پیش اومد. نه کامل می‌ره که دل بکنی، نه می‌مونه که آروم شی.",
      emotion: "anxiety",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "anchor",
      voiceDirection: "steady analytical cadence with gentle tension",
    },
    {
      id: "sign3",
      startSec: 26,
      endSec: 35,
      title: "نشونه سوم",
      subtitle: "تقصیر رو می‌ندازه گردن تو",
      voText: "اگه از این فاصله شکایت کنی، می‌گه تو زیادی حساسی یا داری شلوغش می‌کنی. طوری رفتار می‌کنه که خودت از خودت خجالت بکشی.",
      emotion: "anger",
      intensity: 0.84,
      sfx: "impact",
      visualSymbol: "shield",
      voiceDirection: "quiet firm tone, clear articulation",
    },
    {
      id: "reframe",
      startSec: 35,
      endSec: 44,
      title: "حقیقت ساده",
      subtitle: "آدمی که می‌خواد، پیداش می‌شه",
      voText: "اون واقعا سرش شلوغه یا آروم‌آروم داره فاصله می‌گیره؟ کلمه «مرز» رو کامنت کن تا چک‌لیست رو برات بفرستم، چون تو باید یادت باشه که",
      emotion: "insight",
      intensity: 0.95,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "soft liberating clarity, stop mid-clause smoothly for seamless loop",
    },
  ],
};
