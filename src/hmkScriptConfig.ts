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
  topic: "چرا وقتی تو رابطه یهو سکوت می‌شه، هم‌زمان می‌ترسی و فاصله می‌گیری؟",
  checklistHeader: "پشتِ سکوت در رابطه:",
  rescuerQuestion: "تو هم این تجربه رو داشتی؟ وقتی سکوت می‌شه، چه حسی میاد سراغت؟",
  durationSec: 30,
  voicePipeline: "gemini-tts-fenrir-f0-gated-no-rvc",
  writingStyle: "tehrani-lepera-gibson-hook-script-in-beat4-broken-loop-open-cta",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 5,
      title: "رازِ پشتِ سکوت در رابطه",
      subtitle: "چیزی که بهت نمی‌گه",
      voText: "یه چیزهایی تو ذهن آدمی که تو رابطه یهو ساکت می‌شه می‌گذره، که هیچ‌وقت بهت نمی‌گه.",
      directedVoText: "[calm, intriguing] یه چیزهایی تو ذهن آدمی که تو رابطه یهو ساکت می‌شه می‌گذره، [quiet, serious weight] که هیچ‌وقت بهت نمی‌گه.",
      emotion: "anxiety",
      intensity: 0.92,
      sfx: "impact",
      visualSymbol: "battery_drain",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "sign1",
      startSec: 5,
      endSec: 11,
      title: "بی‌تفاوتی نیست؛ قفل شدنه",
      subtitle: "ترس از دعوای بیشتر",
      voText: "وقتی جواب نمی‌ده و سرده، الزامن بی‌تفاوت نیست؛ داره از ترس اینکه حرفش دعوا رو بدتر کنه قفل می‌شه.",
      directedVoText: "[firm, clear] وقتی جواب نمی‌ده و سرده، الزامن بی‌تفاوت نیست؛ [soft, honest empathy] داره از ترس اینکه حرفش دعوا رو بدتر کنه قفل می‌شه.",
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
      title: "و تو اون لحظه چی حس می‌کنی؟",
      subtitle: "ترس از از دست دادن",
      voText: "تو هم از اون طرف، حس می‌کنی اولویتش نیستی و اگه سریع حرف نزنی، داری از دستش می‌دی.",
      directedVoText: "[slightly tense, empathetic] تو هم از اون طرف، حس می‌کنی اولویتش نیستی [lower, vulnerable warmth] و اگه سریع حرف نزنی، داری از دستش می‌دی.",
      emotion: "anger",
      intensity: 0.84,
      sfx: "pulse",
      visualSymbol: "shield",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "sign3",
      startSec: 17,
      endSec: 24,
      title: "یه جمله آماده برای اون لحظه",
      subtitle: "به‌جای فشار یا سکوت سرد",
      voText: "به‌جای پر کردن سکوت با استرس، می‌تونی آروم بگی: الان لازم نیست حتما حرف بزنیم، کنار هم بودن همین‌طوری هم خوبه.",
      directedVoText: "[warm, grounded] به‌جای پر کردن سکوت با استرس، می‌تونی آروم بگی: [soft, reassuring clarity] الان لازم نیست حتما حرف بزنیم، کنار هم بودن همین‌طوری هم خوبه.",
      emotion: "calm",
      intensity: 0.86,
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
      voText: "تو هم این تجربه رو داشتی؟ تو کامنت برام بنویس اون لحظه چه حسی داشتی. راستی، می‌دونستی",
      directedVoText: "[gentle, open invitation] تو هم این تجربه رو داشتی؟ تو کامنت برام بنویس اون لحظه چه حسی داشتی. [light, natural bridge] راستی، می‌دونستی",
      emotion: "insight",
      intensity: 0.92,
      sfx: "soft_pop",
      visualSymbol: "spark",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
  ],
};
