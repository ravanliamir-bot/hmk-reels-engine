import type { HmkVisualSymbol } from "./HmkVisualMetaphor";
import type { HmkEmotionCategory } from "./hmkMotionConfig";

export interface HmkScriptBeat {
  id: "hook" | "sign1" | "sign2" | "sign3" | "reframe";
  startSec: number;
  endSec: number;
  title: string;
  subtitle: string;
  voText: string;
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
  topic: "عوض‌کردن معیار",
  checklistHeader: "سه نشونه خط پایان متحرک:",
  rescuerQuestion: "وقتی خط پایان هی عقب میره، تقصیر تو چیه؟",
  durationSec: 42,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "tehrani-raw-sarcastic-loop",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 7,
      title: "باز یه بهونه تازه؟",
      subtitle: "هر چی کوتاه میای، باز راضی نمیشه",
      voText: "هر چی کوتاه میای، باز یه بهونه تازه؟ انگار هیچ‌وقت قرار نیست ازت راضی شه.",
      emotion: "anxiety",
      intensity: 0.9,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "warm slightly sarcastic Tehrani friend tone, sharp crisp opening",
    },
    {
      id: "sign1",
      startSec: 7,
      endSec: 15,
      title: "نشونه اول",
      subtitle: "خط پایانی که هی جابه‌جا میشه",
      voText: "اولین نشونه‌ش همین جابه‌جا شدن خط پایانه. دیروز می‌گفت فقط اینو درست کن، امروز که درستش کردی یه ایراد دیگه می‌تراشه.",
      emotion: "calm",
      intensity: 0.78,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "steady warm observant tone, everyday relatable cadence",
    },
    {
      id: "sign2",
      startSec: 15,
      endSec: 24,
      title: "نشونه دوم",
      subtitle: "دویدن بی‌وقفه روی تردمیل",
      voText: "تو هم مثل آدمی که داره رو تردمیل می‌دوه، هی نفست بند میاد ولی به هیچ‌جا نمی‌رسی. هر چی تلاش می‌کنی، بازم کم میاری.",
      emotion: "anger",
      intensity: 0.86,
      sfx: "impact",
      visualSymbol: "battery_drain",
      voiceDirection: "grounded empathetic intensity, slight pause after nemiresi",
    },
    {
      id: "sign3",
      startSec: 24,
      endSec: 33,
      title: "نشونه سوم",
      subtitle: "وقتی باور می‌کنی تو کافی نیستی",
      voText: "مشکل اینجاست کم‌کم باورت میشه شاید واقعا تو کافی نیستی. حتی شب که میای بخوابی، تو ذهنت دنبال اینی فردا چطوری جبران کنی.",
      emotion: "depression",
      intensity: 0.82,
      sfx: "impact",
      visualSymbol: "bandage",
      voiceDirection: "gentle honest tone, quiet emotional weight",
    },
    {
      id: "reframe",
      startSec: 33,
      endSec: 42,
      title: "یه بار وایسا",
      subtitle: "وقتی خط پایان هی عقب میره",
      voText: "یه بار وایسا و به جای دویدن فقط نگاه کن. وقتی خط پایان هی عقب میره، تقصیر تو نیست. بعد دوباره از خودت می‌پرسی:",
      emotion: "insight",
      intensity: 0.94,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "soft liberating clarity, smooth rising ending for seamless loop back to hook",
    },
  ],
};
