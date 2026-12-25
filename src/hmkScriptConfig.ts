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
  topic: "چرا وقتی می‌خوای از خانواده‌ات فاصله بگیری عذاب وجدان می‌گیری؟",
  checklistHeader: "گناه ترک والدین:",
  rescuerQuestion: "تو هم این حسو داشتی؟ وقتی خواستی برای خودت تصمیم بگیری، چی تو دلت اومد؟",
  durationSec: 28,
  voicePipeline: "gemini-tts-fenrir-f0-gated-no-rvc",
  writingStyle: "tehrani-broken-sentence-loop-mid-sentence-emotion-open-cta",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 5,
      title: "حس می‌کنی دارن تنها می‌شن؟",
      subtitle: "گناه جلو رفتن",
      voText: "می‌خوای به زندگی خودت برسی، حس می‌کنی داری پدر و مادرتو تنها می‌ذاری؟",
      directedVoText: "[calm, curious] می‌خوای به زندگی خودت برسی، [soft, heavy empathy] حس می‌کنی داری پدر و مادرتو تنها می‌ذاری؟",
      emotion: "calm",
      intensity: 0.90,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "sign1",
      startSec: 5,
      endSec: 11,
      title: "اسمش بی‌معرفتی نیست",
      subtitle: "فداکاری اجباری",
      voText: "اسمش بی‌معرفتی نیست؛ سال‌ها یاد گرفتی برای اینکه خوب بمونی، باید خودتو عقب بذاری.",
      directedVoText: "[firm, clear] اسمش بی‌معرفتی نیست؛ [quiet, reflective warmth] سال‌ها یاد گرفتی برای اینکه خوب بمونی، باید خودتو عقب بذاری.",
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
      title: "وقتی شادی هم سنگین می‌شه",
      subtitle: "ترس از خیانت به خانواده",
      voText: "وقتی تصمیم می‌گیری مستقل شی، یه صدای تو سرت می‌گه تو داری بهشون بد می‌کنی.",
      directedVoText: "[slightly tense, honest] وقتی تصمیم می‌گیری مستقل شی، [lower, vulnerable whisper] یه صدای تو سرت می‌گه تو داری بهشون بد می‌کنی.",
      emotion: "anxiety",
      intensity: 0.88,
      sfx: "pulse",
      visualSymbol: "battery_drain",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "sign3",
      startSec: 17,
      endSec: 23,
      title: "رشد کردن، ترک کردن نیست",
      subtitle: "حق زندگی مستقل",
      voText: "اما دوست داشتن یعنی کنارشون بمونی، نه اینکه زندگی خودتو برای آروم کردن نگرانی اونا متوقف کنی.",
      directedVoText: "[warm, grounded] اما دوست داشتن یعنی کنارشون بمونی، [steady, firm clarity] نه اینکه زندگی خودتو برای آروم کردن نگرانی اونا متوقف کنی.",
      emotion: "anger",
      intensity: 0.82,
      sfx: "chime",
      visualSymbol: "shield",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "reframe",
      startSec: 23,
      endSec: 28,
      title: "تو هم این حسو داشتی؟",
      subtitle: "تجربه‌ات رو بنویس",
      voText: "تو هم این تجربه رو داشتی؟ تو کامنت برام بنویس اون لحظه چه حسی داشتی. راستی، تو هم وقتی",
      directedVoText: "[gentle, open invitation] تو هم این تجربه رو داشتی؟ تو کامنت برام بنویس اون لحظه چه حسی داشتی. [light, natural bridge] راستی، تو هم وقتی",
      emotion: "insight",
      intensity: 0.92,
      sfx: "soft_pop",
      visualSymbol: "spark",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
  ],
};
