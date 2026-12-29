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
  topic: "کوکب خانم: وقتی با بی‌میلی و لبخند، جور انتظار سرزده رو می‌کشی",
  checklistHeader: "وقتی مهمون سرزده یا خواسته‌های بی‌موقع میان:",
  rescuerQuestion: "تو زندگی خودت آخرین باری که با بی‌میلی و لبخند، جور یک انتظار سرزده رو کشیدی کی بود؟",
  durationSec: 36,
  voicePipeline: "gemini-tts-fenrir-f0-gated-no-rvc",
  writingStyle: "narrative_story-known-tale-natural-persian-no-tanvin",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 8,
      title: "مهمون سرزده و سفره فوری",
      subtitle: "ماست و کره و نیمرو در چند دقیقه",
      voText: "تو داستان کوکب خانم، مهمون‌ها بی‌خبر سر می‌رسن و اون در عرض چند دقیقه با ماست و کره و نیمرو یک سفره کامل می‌چینه.",
      directedVoText: "[crisp, engaging storyteller] تو داستان کوکب خانم، مهمون‌ها بی‌خبر سر می‌رسن و اون در عرض چند دقیقه با ماست و کره و نیمرو یک سفره کامل می‌چینه.",
      emotion: "anxiety",
      intensity: 0.90,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "steady adult male Tehran storyteller voice, crisp opener",
    },
    {
      id: "sign1",
      startSec: 8,
      endSec: 14,
      title: "الگوی مهمان‌نوازی مدرسه",
      subtitle: "تصویری که یاد گرفتیم تحسینش کنیم",
      voText: "تو مدرسه این تصویر رو به‌عنوان الگوی مهمان‌نوازی و زن باسلیقه یاد گرفتیم.",
      directedVoText: "[steady, calm reflection] تو مدرسه این تصویر رو به‌عنوان الگوی مهمان‌نوازی و زن باسلیقه یاد گرفتیم.",
      emotion: "depression",
      intensity: 0.85,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "steady adult male Tehran voice with calm narrative pace",
    },
    {
      id: "sign2",
      startSec: 14,
      endSec: 29,
      title: "لبخند روی ظاهر، فشار داخل",
      subtitle: "خجالت از گفتن الان آماده نیستم",
      voText: "ولی اگه دقت کنی، خیلی از آدم‌ها همین امروز هم از مهمون سرزده یا خواسته‌های بی‌موقع بقیه کلافه می‌شن، اما بازم همه چیز رو بی‌نقص آماده می‌کنن چون خجالت می‌کشن بگن الان آماده نیستم یا حوصله ندارم.",
      directedVoText: "[reflective, warm curiosity] ولی اگه دقت کنی، خیلی از آدم‌ها همین امروز هم از مهمون سرزده یا خواسته‌های بی‌موقع بقیه کلافه می‌شن، [clear, grounded insight] اما بازم همه چیز رو بی‌نقص آماده می‌کنن چون خجالت می‌کشن بگن الان آماده نیستم یا حوصله ندارم.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "pulse",
      visualSymbol: "battery_drain",
      voiceDirection: "steady adult male Tehran voice with clear mid-sentence pivot",
    },
    {
      id: "reframe",
      startSec: 29,
      endSec: 36,
      title: "سوال اصلی",
      subtitle: "کی با بی‌میلی و لبخند جواب دادی؟",
      voText: "تو زندگی خودت آخرین باری که با بی‌میلی و لبخند، جور یک انتظار سرزده رو کشیدی کی بود؟",
      directedVoText: "[quiet, lingering question] تو زندگی خودت آخرین باری که با بی‌میلی و لبخند، جور یک انتظار سرزده رو کشیدی کی بود؟",
      emotion: "calm",
      intensity: 0.84,
      sfx: "chime",
      visualSymbol: "anchor",
      voiceDirection: "calm lingering close",
    },
  ],
};
