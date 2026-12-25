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
  topic: "چرا وقتی تو جمع یا رابطه سکوت می‌شه، سریع استرس می‌گیری؟",
  checklistHeader: "ترس از سکوت:",
  rescuerQuestion: "تو هم این تجربه رو داشتی؟ تو اون سکوت، دقیقن چه حسی میاد سراغت؟",
  durationSec: 28,
  voicePipeline: "gemini-tts-fenrir-f0-gated-no-rvc",
  writingStyle: "tehrani-broken-sentence-loop-mid-sentence-emotion-open-cta",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 5,
      title: "از سکوت می‌ترسی یا از فکرش؟",
      subtitle: "استرس لحظه سکوت",
      voText: "تو رابطه یا جمع یهو سکوت می‌شه، حس می‌کنی باید سریع یه چیزی بگی تا فضا سنگین نشه؟",
      directedVoText: "[calm, curious] تو رابطه یا جمع یهو سکوت می‌شه، [slightly tense, empathetic] حس می‌کنی باید سریع یه چیزی بگی تا فضا سنگین نشه؟",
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
      title: "سکوت یعنی خطر در ذهنت",
      subtitle: "ترس از ناراحت شدن طرف",
      voText: "مغزت از سکوت نمی‌ترسه؛ فکر می‌کنه اگه حرفی زده نشه، یه نفر از دستت ناراحته یا داره فاصله می‌گیره.",
      directedVoText: "[firm, clear] مغزت از سکوت نمی‌ترسه؛ [soft, vulnerable honesty] فکر می‌کنه اگه حرفی زده نشه، یه نفر از دستت ناراحته یا داره فاصله می‌گیره.",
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
      title: "خودتو مسئول حال بقیه می‌دونی",
      subtitle: "پر کردن جای خالی با اضطراب",
      voText: "انقدر عادت کردی حال فضا رو خوب نگه داری، که یه لحظه آرامش بی‌حرف هم برات سنگین می‌شه.",
      directedVoText: "[warm, observant] انقدر عادت کردی حال فضا رو خوب نگه داری، [quiet, tired empathy] که یه لحظه آرامش بی‌حرف هم برات سنگین می‌شه.",
      emotion: "anger",
      intensity: 0.82,
      sfx: "pulse",
      visualSymbol: "shield",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "sign3",
      startSec: 17,
      endSec: 23,
      title: "سکوتِ امن هم وجود داره",
      subtitle: "رها کردن اجبار حرف زدن",
      voText: "اما رابطه واقعی جاییه که می‌تونی ساکت بشی، بدون اینکه بترسی داری از دستش می‌دی.",
      directedVoText: "[grounded, calm] اما رابطه واقعی جاییه که می‌تونی ساکت بشی، [warm, reassuring clarity] بدون اینکه بترسی داری از دستش می‌دی.",
      emotion: "calm",
      intensity: 0.85,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "reframe",
      startSec: 23,
      endSec: 28,
      title: "تو هم این تجربه رو داشتی؟",
      subtitle: "حستو تو کامنت بنویس",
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
