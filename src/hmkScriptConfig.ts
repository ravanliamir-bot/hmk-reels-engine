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
  topic: "دلتنگی بعد از کات و خودسرزنشی فردای دعوا",
  checklistHeader: "چرخه پنهان بعد دعوا:",
  rescuerQuestion: "فردای دعوا کدومی: ۱) عذرخواهی می‌کنی یا ۲) منتظر پیامش می‌مونی؟",
  durationSec: 26,
  voicePipeline: "gemini-tts-fenrir-f0-gated-no-rvc",
  writingStyle: "tehrani-short-hook-emotion-curve-25s",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 4,
      title: "فردای دعوا بازم من مقصرم؟",
      subtitle: "۱) عذرخواهی سریع یا ۲) انتظار پیام؟",
      voText: "وسط دعوا می‌دونی داری خراب می‌شی، ولی فرداش خودتو سرزنش می‌کنی؟",
      emotion: "calm",
      intensity: 0.90,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "calm steady adult male Tehran voice",
    },
    {
      id: "sign1",
      startSec: 4,
      endSec: 9,
      title: "این دلتنگی نیست",
      subtitle: "درد ترک‌شدن و ترس",
      voText: "اسمش دلتنگی نیست؛ این فقط درد یهو تنها شدنه.",
      emotion: "depression",
      intensity: 0.84,
      sfx: "whoosh",
      visualSymbol: "bandage",
      voiceDirection: "quiet tired honesty, same male voice",
    },
    {
      id: "sign2",
      startSec: 9,
      endSec: 15,
      title: "فشار روی سینه",
      subtitle: "برگشتن برای خاموش کردن اضطراب",
      voText: "یه‌ساعت بعد قفسه سینت می‌سوزه و مغزت می‌گه شاید من زیاده‌روی کردم.",
      emotion: "anxiety",
      intensity: 0.88,
      sfx: "tick",
      visualSymbol: "battery_drain",
      voiceDirection: "slightly tense and urgent, same male voice",
    },
    {
      id: "sign3",
      startSec: 15,
      endSec: 20,
      title: "عصبانی از خودت نباش",
      subtitle: "چرخه عادت به تنش",
      voText: "هر بار که دوباره پیام می‌دی، فقط داری اضطراب اون لحظه رو آروم می‌کنی.",
      emotion: "anger",
      intensity: 0.86,
      sfx: "impact",
      visualSymbol: "shield",
      voiceDirection: "firm controlled frustration, same male voice",
    },
    {
      id: "reframe",
      startSec: 20,
      endSec: 26,
      title: "۱ یا ۲؟ تو کامنت بنویس",
      subtitle: "بشناس کدوم دفاع فعاله",
      voText: "فردای دعوا کدومی؟ یک، سریع عذر می‌خوای، دو، فقط منتظر پیامش می‌مونی؟ بنویس یک یا دو. چون هنوز",
      emotion: "insight",
      intensity: 0.90,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "clear knowing emphasis, same male voice",
    },
  ],
};
