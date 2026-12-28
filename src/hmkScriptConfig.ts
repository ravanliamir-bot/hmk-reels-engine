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
  topic: "چرا همیشه ناراحتی که بقیه مثل تو مراعات نمی‌کنن؟",
  checklistHeader: "قراردادِ نانوشته:",
  rescuerQuestion: "تو هم این تجربه رو داشتی؟ وقتی مراعات می‌کنی و نمی‌بینن چه حسی داری؟",
  durationSec: 30,
  voicePipeline: "gemini-tts-fenrir-f0-gated-no-rvc",
  writingStyle: "tehrani-microbehavior-hook-script-in-beat4-broken-loop-open-cta",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 5,
      title: "تو مراعات می‌کنی، بقیه نه",
      subtitle: "خستگی بی‌صدا",
      voText: "ساعت‌ها حواست هست هیچ حرفی بزنی که کسی ناراحت نشه، ولی همون آدم با یه جمله ساده دلتو می‌شکنه؟",
      directedVoText: "[calm, knowing] ساعت‌ها حواست هست هیچ حرفی بزنی که کسی ناراحت نشه، [soft, heavy empathy] ولی همون آدم با یه جمله ساده دلتو می‌شکنه؟",
      emotion: "anger",
      intensity: 0.90,
      sfx: "impact",
      visualSymbol: "battery_drain",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "sign1",
      startSec: 5,
      endSec: 11,
      title: "انتظارِ گفته‌نشده",
      subtitle: "تله فداکاری",
      voText: "درد اصلی فقط بی‌توجهی اون‌ها نیست؛ اینه که تو یواشکی با خودت قرار گذاشتی اگه خیلی مراعات کنی، اون‌ها هم همین کارو می‌کنن.",
      directedVoText: "[firm, clear] درد اصلی فقط بی‌توجهی اون‌ها نیست؛ [quiet, honest warmth] اینه که تو یواشکی با خودت قرار گذاشتی اگه خیلی مراعات کنی، اون‌ها هم همین کارو می‌کنن.",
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
      title: "وقتی سکوت می‌کنی، خشم جمع می‌شه",
      subtitle: "هزینه کوتاه اومدن",
      voText: "هر بار کوتاه میای که مهربون بمونی، یه تیکه ناراحتی تو دلت جمع می‌شه و یهو حس می‌کنی دیگه حوصله‌ی هیچ‌کسو نداری.",
      directedVoText: "[slightly tense, observant] هر بار کوتاه میای که مهربون بمونی، [lower, reflective weight] یه تیکه ناراحتی تو دلت جمع می‌شه و یهو حس می‌کنی دیگه حوصله هیچ‌کسو نداری.",
      emotion: "anxiety",
      intensity: 0.84,
      sfx: "pulse",
      visualSymbol: "shield",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "sign3",
      startSec: 17,
      endSec: 24,
      title: "یه جمله آماده برای مرزبندی",
      subtitle: "به‌جای غصه خوردن",
      voText: "از این به بعد می‌تونی آروم بگی: من دوست دارم هواتو داشته باشم، ولی امروز این کار از توانم خارجه.",
      directedVoText: "[warm, grounded] از این به بعد می‌تونی آروم بگی: [clear, calm kindness] من دوست دارم هواتو داشته باشم، ولی امروز این کار از توانم خارجه.",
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
      voText: "تو هم این تجربه رو داشتی؟ تو کامنت برام بنویس اون لحظه چه حسی داشتی. راستی، شده",
      directedVoText: "[gentle, open invitation] تو هم این تجربه رو داشتی؟ تو کامنت برام بنویس اون لحظه چه حسی داشتی. [light, natural bridge] راستی، شده",
      emotion: "insight",
      intensity: 0.92,
      sfx: "soft_pop",
      visualSymbol: "spark",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
  ],
};
