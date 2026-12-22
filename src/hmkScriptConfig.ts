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
  topic: "بی حس شدی که آسیب نبینی (عشق و اراده - فصل ۱)",
  checklistHeader: "",
  rescuerQuestion: "آخرین بار که یه اتفاق خوب واقعی شادت کرد کی بود؟",
  durationSec: 44,
  voicePipeline: "Gemini TTS Iapetus (single-call, آ kept) -> RVC HMK_v3 -> silence trim (<=0.06s) -> faster-whisper per-word",
  writingStyle: "copywriting + natural Tehrani concept translation: sensory scene opener, NO 3-signs template, zero calques, seamless loop",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 8,
      title: "",
      subtitle: "یه جوری خسته ای که حتی حوصله نداری ناراحت باشی",
      voText: "بعضی شبا یه جوری خسته ای که حتی حوصله نداری ناراحت باشی. فقط نشستی و به یه نقطه خیره شدی.",
      emotion: "depression",
      intensity: 6,
      sfx: "tension_riser",
      visualSymbol: "battery_drain",
    },
    {
      id: "sign1",
      startSec: 8,
      endSec: 17,
      title: "",
      subtitle: "لبخند نصفه و یه جواب آماده",
      voText: "می پرسن چته؟ یه لبخند نصفه می زنی، می گی هیچی، یکم کم خوابیدم. ولی خودت می دونی مسئله خواب نیست.",
      emotion: "depression",
      intensity: 6,
      sfx: "heartbeat_low",
      visualSymbol: "shield",
    },
    {
      id: "sign2",
      startSec: 17,
      endSec: 27,
      title: "",
      subtitle: "آروم آروم یخ زدی تا کمتر بسوزی",
      voText: "یه جاهایی تو زندگیت اونقدر فشار خوردی که دلت دیگه نخواست این همه بالا پایین رو بکشه. آروم آروم یخ زدی تا کمتر بسوزی.",
      emotion: "despair",
      intensity: 8,
      sfx: "tension_riser",
      visualSymbol: "bandage",
    },
    {
      id: "sign3",
      startSec: 27,
      endSec: 36,
      title: "",
      subtitle: "وقتی دردو بی حس کنی، خوشحالی هم نمی چسبه",
      voText: "فقط بدیش اینه که وقتی دردو بی حس می کنی، دیگه خوشحالی هم به دلت نمی چسبه. هیچی واقعا تکونت نمی ده.",
      emotion: "depression",
      intensity: 7,
      sfx: "tick_reveal",
      visualSymbol: "spark",
    },
    {
      id: "reframe",
      startSec: 36,
      endSec: 44,
      title: "",
      subtitle: "اگه دلت می خواد دوباره خودتو حس کنی، فالو کن.",
      voText: "اگه دلت می خواد یواش یواش دوباره خودتو حس کنی، فالو کن. چون وقتی زیاد بی حس بمونی،",
      emotion: "insight",
      intensity: 6,
      sfx: "warm_chime_resolve",
      visualSymbol: "unlocked_gate",
    },
  ],
};
