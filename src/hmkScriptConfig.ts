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
  durationSec: number;
  voicePipeline: string;
  writingStyle: string;
  beats: HmkScriptBeat[];
} = {
  topic: "تکنیک داریم، ولی عشق نه! (عشق و اراده - فصل ۱)",
  checklistHeader: "۳ نشونه رابطه مکانیکی",
  durationSec: 50,
  voicePipeline: "Gemini TTS Iapetus (single-call, آ kept) -> RVC HMK_v3 -> faster-whisper alignment",
  writingStyle: "hamid-reel-voice: 4th-wall hook + ironic empathy + somatic present-tense + playful CTA + open loop",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 8,
      title: "",
      subtitle: "انگار از روی دفترچه راهنما بغلش میکنی؟",
      voText: "صبر کن ببینم. یه جوری همه تکنیکای رابطه رو بلدی که انگار داری از روی دفترچه راهنما بغلش میکنی؟",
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
      subtitle: "مکالمه مودبانه، اما فاصله واقعی",
      voText: "نشونه اول، دقیقا میدونی چی بگی که بحث نشه؛ ولی تو همون مکالمه مودبانه، هردوتون فرسنگها از هم دورین.",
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
      subtitle: "حس خالی بودن وسط نقش بازی کردن",
      voText: "دومیش سردتره؛ همون لحظه که دستشو میگیری یا گوش میکنی، یه خالی بودن یخ میاد وسط سینت، انگار داری نقش یه شریک خوب رو بازی میکنی.",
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
      subtitle: "همه کارا درسته، ولی هیچ شوقی نیست",
      voText: "سومین نشونه، از اینهمه مراقبت و کنترل خسته ای؛ همه کارا درسته ولی هیچ شوقی تو خونتون نفس نمیکشه.",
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
      subtitle: "دنبال عشقی یا یه فرمول امن؟",
      voText: "الان راستشو بگو: دنبال عشق واقعی هستی، یا فقط دنبال یه فرمول امن که هیچوقت ضربه نخوری؟ بیا تو پیج که بیشتر بهمت بریزم. راستی اون بی حسی آخری...",
      emotion: "insight",
      intensity: 6,
      sfx: "warm_chime_resolve",
      visualSymbol: "unlocked_gate",
    },
  ],
};
