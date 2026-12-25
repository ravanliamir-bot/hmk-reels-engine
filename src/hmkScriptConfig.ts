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
  topic: "چرا بعد از کات و دعوا باز هم پیام می‌دی؟",
  checklistHeader: "چرخه برگشت به رابطه:",
  rescuerQuestion: "فردای دعوا کدومی: ۱) خودت پیام می‌دی یا ۲) منتظر اون می‌مونی؟",
  durationSec: 27,
  voicePipeline: "gemini-tts-fenrir-f0-gated-no-rvc",
  writingStyle: "tehrani-clear-story-emotion-curve-26s",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 5,
      title: "دعوا، کات… و دوباره پیام؟",
      subtitle: "۱) خودت پیام می‌دی یا ۲) منتظر می‌مونی؟",
      voText: "با عشقت دعوا می‌کنی، کات می‌کنی، ولی فرداش خودت پیام می‌دی که شاید مقصر من بودم؟",
      emotion: "calm",
      intensity: 0.90,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "calm steady adult male Tehran voice",
    },
    {
      id: "sign1",
      startSec: 5,
      endSec: 10,
      title: "این دلتنگی نیست",
      subtitle: "ترس از یهو تنها شدن",
      voText: "اسمش دلتنگی نیست؛ وقتی یهو تنها می‌شی، بدنت از نبودنش می‌ترسه.",
      emotion: "depression",
      intensity: 0.84,
      sfx: "whoosh",
      visualSymbol: "bandage",
      voiceDirection: "quiet tired honesty, same male voice",
    },
    {
      id: "sign2",
      startSec: 10,
      endSec: 16,
      title: "دنبال یه بهونه برای برگشت",
      subtitle: "اضطراب جدایی",
      voText: "انقدر حالت بد می‌شه که مغزت دنبال یه بهونه‌ست تا برگردی.",
      emotion: "anxiety",
      intensity: 0.88,
      sfx: "tick",
      visualSymbol: "battery_drain",
      voiceDirection: "slightly tense and urgent, same male voice",
    },
    {
      id: "sign3",
      startSec: 16,
      endSec: 21,
      title: "نه چون درست شده",
      subtitle: "فقط برای خاموش کردن درد لحظه",
      voText: "پس پیام می‌دی، نه چون همه‌چی درست شده؛ فقط می‌خوای اون حال بد همین الان تموم شه.",
      emotion: "anger",
      intensity: 0.86,
      sfx: "impact",
      visualSymbol: "shield",
      voiceDirection: "firm controlled frustration, same male voice",
    },
    {
      id: "reframe",
      startSec: 21,
      endSec: 27,
      title: "۱ یا ۲؟ تو کامنت بنویس",
      subtitle: "تو کدوم حالتی؟",
      voText: "فردای دعوا کدومی؟ یک، خودت پیام می‌دی و عذر می‌خوای، دو، منتظر می‌مونی اون بیاد؟ تو کامنت بنویس یک یا دو. چون هنوز",
      emotion: "insight",
      intensity: 0.90,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "clear knowing emphasis, same male voice",
    },
  ],
};
