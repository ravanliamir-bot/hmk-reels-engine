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
  topic: "چرا تو رابطه‌ی سالم حوصله‌ت سر می‌ره و دنبال هیجان دعوایی؟",
  checklistHeader: "آرامشِ ناآشنا:",
  rescuerQuestion: "تو هم این تجربه رو داشتی؟ تو رابطه آروم چه حسی میاد سراغت؟",
  durationSec: 30,
  voicePipeline: "gemini-tts-fenrir-f0-gated-no-rvc",
  writingStyle: "tehrani-lepera-gibson-hook-script-in-beat4-broken-loop-open-cta",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 5,
      title: "وقتی آرامش، برات بی‌مزه می‌شه",
      subtitle: "عادت به تنش",
      voText: "با یه آدم آروم و مطمئن آشنا می‌شی، ولی یهو دلت برای همون رابطه‌های پر از استرس تنگ می‌شه؟",
      directedVoText: "[calm, curious] با یه آدم آروم و مطمئن آشنا می‌شی، [soft, puzzled empathy] ولی یهو دلت برای همون رابطه‌های پر از استرس تنگ می‌شه؟",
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
      title: "مشکل از بی‌عشق شدن نیست",
      subtitle: "بدنِ عادت‌کرده به ترن هوایی",
      voText: "این نشونه بی‌علاقه شدن نیست؛ مغزت سال‌ها استرس و نگرانی رو با اسم عشق اشتباه گرفته.",
      directedVoText: "[firm, clear] این نشونه بی‌علاقه شدن نیست؛ [quiet, honest warmth] مغزت سال‌ها استرس و نگرانی رو با اسم عشق اشتباه گرفته.",
      emotion: "depression",
      intensity: 0.85,
      sfx: "whoosh",
      visualSymbol: "anchor",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "sign2",
      startSec: 11,
      endSec: 17,
      title: "وقتی هیچ‌کس در نمی‌ره، می‌ترسی",
      subtitle: "گیج شدن در آرامش",
      voText: "وقتی خبری از قهر و انتظار نیست، سیستمت گیج می‌شه و فکر می‌کنه شاید این رابطه دیگه هیجان نداره.",
      directedVoText: "[slightly tense, observant] وقتی خبری از قهر و انتظار نیست، [lower, reflective honesty] سیستمت گیج می‌شه و فکر می‌کنه شاید این رابطه دیگه هیجان نداره.",
      emotion: "despair",
      intensity: 0.82,
      sfx: "pulse",
      visualSymbol: "shield",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "sign3",
      startSec: 17,
      endSec: 24,
      title: "یه جمله ساده برای این لحظه",
      subtitle: "آروم کردن ذهن",
      voText: "اون لحظه به خودت بگو: این خستگی از رابطه نیست؛ دارم برای اولین بار طعم یه رابطه امن رو می‌چشم.",
      directedVoText: "[warm, grounded] اون لحظه به خودت بگو: [reassuring, steady calm] این خستگی از رابطه نیست؛ دارم برای اولین بار طعم یه رابطه امن رو می‌چشم.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "reframe",
      startSec: 24,
      endSec: 30,
      title: "تو هم این تجربه رو داشتی؟",
      subtitle: "حستو تو کامنت بنویس",
      voText: "تو هم این تجربه رو داشتی؟ تو کامنت برام بنویس تو رابطه آروم چه حسی داشتی. راستی، یادته وقتی",
      directedVoText: "[gentle, open invitation] تو هم این تجربه رو داشتی؟ تو کامنت برام بنویس تو رابطه آروم چه حسی داشتی. [light, natural bridge] راستی، یادته وقتی",
      emotion: "insight",
      intensity: 0.92,
      sfx: "soft_pop",
      visualSymbol: "spark",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
  ],
};
