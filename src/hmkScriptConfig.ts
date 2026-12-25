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
  topic: "چرا بعد از کات و دعوا باز هم پیام می‌دی؟",
  checklistHeader: "چرخه برگشت به رابطه:",
  rescuerQuestion: "تو هم این تجربه رو داشتی؟ اون لحظه چه حسی داشتی؟",
  durationSec: 26,
  voicePipeline: "gemini-tts-fenrir-f0-gated-no-rvc",
  writingStyle: "tehrani-broken-sentence-loop-mid-sentence-emotion-open-cta",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 5,
      title: "دعوا، کات… و دوباره پیام؟",
      subtitle: "چرا بازم برمی‌گردیم؟",
      voText: "با عشقت دعوا می‌کنی، کات می‌کنی، ولی فرداش خودت پیام می‌دی که شاید مقصر من بودم؟",
      directedVoText: "[calm, curious] با عشقت دعوا می‌کنی، کات می‌کنی، [soft, tired empathy] ولی فرداش خودت پیام می‌دی که شاید مقصر من بودم؟",
      emotion: "calm",
      intensity: 0.90,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "sign1",
      startSec: 5,
      endSec: 10,
      title: "این دلتنگی نیست",
      subtitle: "ترس از یهو تنها شدن",
      voText: "اسمش دلتنگی نیست؛ وقتی یهو تنها می‌شی، بدنت از نبودنش می‌ترسه.",
      directedVoText: "[firm, steady] اسمش دلتنگی نیست؛ [quiet, heavy honesty] وقتی یهو تنها می‌شی، بدنت از نبودنش می‌ترسه.",
      emotion: "depression",
      intensity: 0.84,
      sfx: "whoosh",
      visualSymbol: "bandage",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "sign2",
      startSec: 10,
      endSec: 16,
      title: "دنبال یه بهونه برای برگشت",
      subtitle: "اضطراب جدایی",
      voText: "انقدر حالت بد می‌شه که مغزت دنبال یه بهونه‌ست تا برگردی.",
      directedVoText: "[slightly tense, rising] انقدر حالت بد می‌شه [vulnerable, softer] که مغزت دنبال یه بهونه‌ست تا برگردی.",
      emotion: "anxiety",
      intensity: 0.88,
      sfx: "tick",
      visualSymbol: "battery_drain",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "sign3",
      startSec: 16,
      endSec: 21,
      title: "نه چون درست شده",
      subtitle: "فقط برای خاموش کردن درد لحظه",
      voText: "پس پیام می‌دی، نه چون همه‌چی درست شده؛ فقط می‌خوای اون حال بد همین الان تموم شه.",
      directedVoText: "[firm, direct] پس پیام می‌دی، نه چون همه‌چی درست شده؛ [low, exhausted truth] فقط می‌خوای اون حال بد همین الان تموم شه.",
      emotion: "anger",
      intensity: 0.86,
      sfx: "impact",
      visualSymbol: "shield",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "reframe",
      startSec: 21,
      endSec: 26,
      title: "تو هم این تجربه رو داشتی؟",
      subtitle: "اون لحظه چه حسی داشتی؟ تو کامنت بنویس",
      voText: "تو هم این تجربه رو داشتی؟ تو کامنت برام بنویس اون لحظه چه حسی داشتی. راستی، تو هم بعضی وقتا",
      directedVoText: "[warm, empathetic] تو هم این تجربه رو داشتی؟ تو کامنت برام بنویس اون لحظه چه حسی داشتی. [light, casual curiosity] راستی، تو هم بعضی وقتا",
      emotion: "insight",
      intensity: 0.90,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "same steady adult male Tehran voice leading lightly into loop",
    },
  ],
};
