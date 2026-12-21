import type { HmkVisualSymbol } from "./HmkVisualMetaphor";
import type { HmkEmotionCategory } from "./hmkMotionConfig";

export interface HmkScriptBeat {
  id: "hook" | "sign1" | "sign2" | "sign3" | "reframe";
  startSec: number;
  endSec: number;
  title: string;
  subtitle: string;
  voText: string; // Unvocalized natural Tehrani Persian (ZERO diacritics for Gemini TTS Iapetus)
  emotion: HmkEmotionCategory;
  intensity: number; // 1..10
  sfx: string;
  visualSymbol: HmkVisualSymbol;
}

export const HMK_LOCKED_SCRIPT: {
  topic: string;
  durationSec: number;
  voicePipeline: string;
  writingStyle: string;
  beats: HmkScriptBeat[];
} = {
  topic: "وقتی عشق خودش میشه منبع اضطراب (عشق و اراده - فصل ۱)",
  durationSec: 50,
  voicePipeline: "Gemini TTS Iapetus (per-beat prosody, no diacritics) -> RVC HMK_v3 (-14.3 LUFS)",
  writingStyle: "hamid-reel-voice: 4th-wall hook + ironic empathy + somatic present-tense + playful CTA + open loop",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 8,
      title: "",
      subtitle: "عشق قراره آرامش بده، پس چرا دلشوره میگیری؟",
      voText: "یه لحظه وایسا. تو هم همینطوری شدی یا فقط من دارم میبینم؟ تا یکی واقعا ازت خوشش میاد، به جای اینکه حالت خوب شه، یهو دلت شور میزنه و میخوای بری عقب؟",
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
      subtitle: "اول: تا جدی میشه، یه بهونه پیدا میکنی",
      voText: "نشونه اول، تا یه رابطه داره واقعی و نزدیک میشه، یهو شروع میکنی ایراد تراشیدن؛ که نه، این اون آدمی که میخوام نیست.",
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
      subtitle: "دوم: پیام مهربونش میاد، سینت سنگین میشه",
      voText: "دومیش عجیب تره؛ همون لحظه که پیامی میده که چقدر براش مهمی، به جای لبخند یه تنگی نفس ریز میاد رو سینت، انگار الان آزادیتو ازت میگیرن.",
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
      subtitle: "سوم: هم تنهایی سخته، هم نزدیک شدن",
      voText: "سومین نشونه، از تنهایی خسته ای ولی نقش بازی کردن که بیخیالی تمام انرژی تو گرفته؛ نه جرات میکنی کامل بمونی، نه دلت میاد بری.",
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
      subtitle: "نزدیک شدن بهت استرس میده یا از دست دادن؟",
      voText: "الان به خودت نگاه کن: تو واقعا از عشق میترسی یا از اینکه اگه یکی واقعا تو رو ببینه، دیگه نتونی کنترلشو داشته باشی؟ به فکر فرو رفتی، بیا تو پیج که بیشتر بهمت بریزم. راستی اون قصه ای که رولو می راجع به...",
      emotion: "insight",
      intensity: 6,
      sfx: "warm_chime_resolve",
      visualSymbol: "unlocked_gate",
    },
  ],
};
