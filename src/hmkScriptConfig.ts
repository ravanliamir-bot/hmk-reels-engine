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
  topic: "وقتی با خانوادت خوبی و دعوا هم نشده، چرا بعدش احساس تخلیه و خالی شدن داری؟",
  checklistHeader: "خستگی بعد از جمع:",
  rescuerQuestion: "تو هم این تجربه رو داشتی؟ بعد از دیدن خانواده چه حسی میاد سراغت؟",
  durationSec: 30,
  voicePipeline: "gemini-tts-fenrir-f0-gated-no-rvc",
  writingStyle: "tehrani-lepera-gibson-hook-script-in-beat4-broken-loop-open-cta",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 5,
      title: "دعوا نشد، ولی یهو خالی شدی",
      subtitle: "خستگی پنهان",
      voText: "می‌ری خونه خانواده، همه‌چی ظاهرا خوبه و دعوایی هم نمی‌شه، ولی برمی‌گردی یهو حس می‌کنی جونت کشیده شده؟",
      directedVoText: "[calm, knowing] می‌ری خونه خانواده، همه‌چی ظاهرا خوبه و دعوایی هم نمی‌شه، [soft, tired empathy] ولی برمی‌گردی یهو حس می‌کنی جونت کشیده شده؟",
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
      title: "داره نقش بازی می‌کنی که دعوا نشه",
      subtitle: "هشدار همیشگی بدن",
      voText: "مشکل از بی‌محبتی تو نیست؛ تو تمام مدت داری خودتو سانسور می‌کنی که کسی ناراحت نشه یا بحثی باز نشه.",
      directedVoText: "[firm, clear] مشکل از بی‌محبتی تو نیست؛ [quiet, honest warmth] تو تمام مدت داری خودتو سانسور می‌کنی که کسی ناراحت نشه یا بحثی باز نشه.",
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
      title: "بدنت همه‌چی رو یادشه",
      subtitle: "لبخند با اضطراب",
      voText: "شاید روی میز فقط لبخند بزنی، ولی ذهنت مدام داره دنبال نشانه‌های ناراحتی تو نگاه بقیه می‌گرده.",
      directedVoText: "[slightly tense, observant] شاید روی میز فقط لبخند بزنی، [lower, reflective honesty] ولی ذهنت مدام داره دنبال نشانه‌های ناراحتی تو نگاه بقیه می‌گرده.",
      emotion: "anger",
      intensity: 0.82,
      sfx: "pulse",
      visualSymbol: "shield",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "sign3",
      startSec: 17,
      endSec: 24,
      title: "یه جمله آماده برای استراحت",
      subtitle: "بی‌دعوا فاصله بگیر",
      voText: "بعد از برگشتن، به‌جای عذاب وجدان به خودت بگو: دوستشون دارم، ولی الان نیازم اینه که یکم تنها و ساکت باشم.",
      directedVoText: "[warm, grounded] به‌جای عذاب وجدان به خودت بگو: [reassuring, steady calm] دوستشون دارم، ولی الان نیازم اینه که یکم تنها و ساکت باشم.",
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
      voText: "تو هم این تجربه رو داشتی؟ تو کامنت برام بنویس بعد از جمع چه حسی داشتی. راستی، تو هم وقتی",
      directedVoText: "[gentle, open invitation] تو هم این تجربه رو داشتی؟ تو کامنت برام بنویس بعد از جمع چه حسی داشتی. [light, natural bridge] راستی، تو هم وقتی",
      emotion: "insight",
      intensity: 0.92,
      sfx: "soft_pop",
      visualSymbol: "spark",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
  ],
};
