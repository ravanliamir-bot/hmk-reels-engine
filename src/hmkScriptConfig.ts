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
  topic: "دو کاج: همراهی بی‌مرز و جور کشیدن کل زندگی دیگری",
  checklistHeader: "خیلی وقتا اسم «جور بقیه رو کشیدن» رو می‌ذاریم مهربونی و همراهی:",
  rescuerQuestion: "تو زندگیت الان کجای قصه وایسادی؟",
  durationSec: 42,
  voicePipeline: "gemini-tts-fenrir-f0-gated-no-rvc",
  writingStyle: "narrative_story-known-tale-natural-persian-no-tanvin",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 4,
      title: "یادته شعر دو کاج رو؟",
      subtitle: "قصه‌ای که برای همه‌مون آشناست",
      voText: "یادته شعر دو کاج رو؟",
      directedVoText: "[crisp, engaging storyteller] یادته شعر دو کاج رو؟",
      emotion: "anxiety",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "steady adult male Tehran storyteller voice, crisp opener",
    },
    {
      id: "sign1",
      startSec: 4,
      endSec: 14,
      title: "روز پاییزی و باد تند",
      subtitle: "ریشه‌ای که از خاک بیرون اومد",
      voText: "کنار ده، یه روز پاییزی باد تندی زد، ریشه یکی از کاجا از خاک اومد بیرون و افتاد رو دوش رفیقش.",
      directedVoText: "[steady, narrative pace] کنار ده، یه روز پاییزی باد تندی زد، ریشه یکی از کاجا از خاک اومد بیرون و افتاد رو دوش رفیقش.",
      emotion: "depression",
      intensity: 0.84,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "steady adult male Tehran voice with calm narrative pace",
    },
    {
      id: "sign2",
      startSec: 14,
      endSec: 22,
      title: "فقط چند روز تحملم کن",
      subtitle: "مهربونی که همه وزن رو نگه داشت",
      voText: "گفت فقط چند روز تحملم کن. کاج دوم هم با مهربونی قبول کرد و همه‌ی وزنشو نگه داشت.",
      directedVoText: "[warm, empathetic reflection] گفت فقط چند روز تحملم کن. کاج دوم هم با مهربونی قبول کرد و همه‌ی وزنشو نگه داشت.",
      emotion: "depression",
      intensity: 0.86,
      sfx: "pulse",
      visualSymbol: "battery_drain",
      voiceDirection: "steady adult male Tehran voice with warm reflective tone",
    },
    {
      id: "sign3",
      startSec: 22,
      endSec: 38,
      title: "جور کل زندگیشو می‌کشی",
      subtitle: "نه ریشه‌ی اون برمی‌گرده، نه کمر تو راست می‌مونه",
      voText: "تو رابطه‌ها هم بعضی وقتا همین کارو می‌کنیم؛ طرف ریشه‌ش لق شده، تو هم به جای اینکه فقط کنارش وایسی، جور کل زندگیشو می‌کشی. تا جایی که نه ریشه‌ی اون برمی‌گرده تو خاک، نه کمر تو دیگه راست می‌مونه.",
      directedVoText: "[reflective, clear pivot] تو رابطه‌ها هم بعضی وقتا همین کارو می‌کنیم؛ طرف ریشه‌ش لق شده، تو هم به جای اینکه فقط کنارش وایسی، جور کل زندگیشو می‌کشی. تا جایی که نه ریشه‌ی اون برمی‌گرده تو خاک، نه کمر تو دیگه راست می‌مونه.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "pulse",
      visualSymbol: "battery_drain",
      voiceDirection: "steady adult male Tehran voice with clear mid-sentence pivot",
    },
    {
      id: "reframe",
      startSec: 38,
      endSec: 42,
      title: "کجای قصه وایسادی؟",
      subtitle: "مرز بین همراهی و جور کشیدن",
      voText: "تو زندگیت الان کجای قصه وایسادی؟",
      directedVoText: "[quiet, lingering insight] تو زندگیت الان کجای قصه وایسادی؟",
      emotion: "calm",
      intensity: 0.85,
      sfx: "chime",
      visualSymbol: "anchor",
      voiceDirection: "calm lingering close",
    },
  ],
};
