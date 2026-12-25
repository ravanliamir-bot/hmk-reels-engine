import type { HmkVisualSymbol } from "./HmkVisualMetaphor";
import type { HmkEmotionCategory } from "./hmkMotionConfig";

export interface HmkScriptBeat {
  id: "hook" | "sign1" | "sign2" | "sign3" | "reframe";
  startSec: number;
  endSec: number;
  title: string;
  subtitle: string;
  voText: string;
  directedVoText?: string;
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
  topic: "چرا بعد از یک تصمیم معمولی ساعت‌ها خودتو سرزنش می‌کنی؟",
  checklistHeader: "سرزنش بعد از تصمیم:",
  rescuerQuestion: "تو هم این تجربه رو داشتی؟ بعد از یه تصمیم معمولی، چه حسی میاد سراغت؟",
  durationSec: 28,
  voicePipeline: "gemini-tts-fenrir-f0-gated-no-rvc",
  writingStyle: "tehrani-broken-sentence-loop-mid-sentence-emotion-open-cta",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 5,
      title: "تصمیم گرفتی، ولی بازم فکرت درگیره؟",
      subtitle: "سرزنش بی‌دلیل",
      voText: "ساعت‌ها تو سرت مرورش می‌کنی که کاش یه جور دیگه انجامش می‌دادم؟",
      directedVoText: "[calm, curious] ساعت‌ها تو سرت مرورش می‌کنی [soft, tired empathy] که کاش یه جور دیگه انجامش می‌دادم؟",
      emotion: "anxiety",
      intensity: 0.90,
      sfx: "impact",
      visualSymbol: "battery_drain",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "sign1",
      startSec: 5,
      endSec: 11,
      title: "مشکل از خود تصمیم نیست",
      subtitle: "ترس از اشتباه",
      voText: "مشکل اون تصمیم ساده نیست؛ مغزت فکر می‌کنه اگه یه اشتباه کوچیک بکنی، همه چی خراب می‌شه.",
      directedVoText: "[firm, clear] مشکل اون تصمیم ساده نیست؛ [quiet, honest tension] مغزت فکر می‌کنه اگه یه اشتباه کوچیک بکنی، همه چی خراب می‌شه.",
      emotion: "depression",
      intensity: 0.84,
      sfx: "whoosh",
      visualSymbol: "anchor",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "sign2",
      startSec: 11,
      endSec: 17,
      title: "قضاوتِ سخت‌گیرانه تو ذهنت",
      subtitle: "قاضی درونی",
      voText: "تو با اطلاعات الان، داری تصمیمی که قبلا گرفتی رو بی‌رحمانه قضاوت می‌کنی.",
      directedVoText: "[steady, direct] تو با اطلاعات الان، [soft, compassionate honesty] داری تصمیمی که قبلا گرفتی رو بی‌رحمانه قضاوت می‌کنی.",
      emotion: "anger",
      intensity: 0.86,
      sfx: "pulse",
      visualSymbol: "shield",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "sign3",
      startSec: 17,
      endSec: 23,
      title: "اجازه اشتباه داشتن",
      subtitle: "آروم کردن سرزنش",
      voText: "یه تصمیم معمولی قرار نیست بی‌نقص باشه؛ کافیه همون لحظه بهترین کاری که بلد بودی رو کرده باشی.",
      directedVoText: "[warm, grounded] یه تصمیم معمولی قرار نیست بی‌نقص باشه؛ [calm, reassuring clarity] کافیه همون لحظه بهترین کاری که بلد بودی رو کرده باشی.",
      emotion: "calm",
      intensity: 0.83,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "reframe",
      startSec: 23,
      endSec: 28,
      title: "تو هم این تجربه رو داشتی؟",
      subtitle: "حستو برام بنویس",
      voText: "تو هم این تجربه رو داشتی؟ تو کامنت برام بنویس اون لحظه چه حسی داشتی. راستی، تو هم بعد از یه تصمیم معمولی،",
      directedVoText: "[gentle, open invitation] تو هم این تجربه رو داشتی؟ تو کامنت برام بنویس اون لحظه چه حسی داشتی. [light, natural bridge] راستی، تو هم بعد از یه تصمیم معمولی،",
      emotion: "insight",
      intensity: 0.92,
      sfx: "soft_pop",
      visualSymbol: "spark",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
  ],
};
