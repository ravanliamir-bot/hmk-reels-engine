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
  topic: "دهقان فداکار: کمک کردن از روی انتخاب، نه عادت به نجات‌دادن",
  checklistHeader: "وقتی یکی از اطرافیانمون تو دردسره:",
  rescuerQuestion: "کمک کردن قشنگه، فقط حواست باشه هر بار که برای یکی دیگه می‌سوزی، واقعا قطار داره از ریل خارج می‌شه یا فقط عادت کردی همیشه خودت نجات‌دهنده باشی.",
  durationSec: 40,
  voicePipeline: "gemini-tts-fenrir-f0-gated-no-rvc",
  writingStyle: "narrative_story-known-tale-natural-persian-no-tanvin",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 9,
      title: "سنگ روی ریل و آتش پالتو",
      subtitle: "شب سرد کوهستانی و واکنش فوری ریزعلی",
      voText: "تو داستان دهقان فداکار، ریزعلی توی یه شب سرد کوهستانی می‌بینه سنگ روی ریل قطار ریخته؛ پالتوشو آتیش می‌زنه و می‌دوئه سمت قطار تا جون مسافرا رو نجات بده.",
      directedVoText: "[crisp, engaging storyteller] تو داستان دهقان فداکار، ریزعلی توی یه شب سرد کوهستانی می‌بینه سنگ روی ریل قطار ریخته؛ پالتوشو آتیش می‌زنه و می‌دوئه سمت قطار تا جون مسافرا رو نجات بده.",
      emotion: "anxiety",
      intensity: 0.90,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "steady adult male Tehran storyteller voice, crisp opener",
    },
    {
      id: "sign1",
      startSec: 9,
      endSec: 14,
      title: "اوج فداکاری در مدرسه",
      subtitle: "تصویری که یاد گرفتیم تحسینش کنیم",
      voText: "تو مدرسه یاد گرفتیم این کار اوج فداکاری و ازخودگذشتگیه.",
      directedVoText: "[steady, calm reflection] تو مدرسه یاد گرفتیم این کار اوج فداکاری و ازخودگذشتگیه.",
      emotion: "depression",
      intensity: 0.85,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "steady adult male Tehran voice with calm narrative pace",
    },
    {
      id: "sign2",
      startSec: 14,
      endSec: 31,
      title: "از خودمون می‌زنیم تا اوضاع آروم شه",
      subtitle: "خستگی و کلافگی خاموش",
      voText: "ولی تو زندگی واقعی، خیلی از ما وقتی می‌بینیم یکی از اطرافیانمون توی دردسر افتاده، بی‌درنگ همون کاری رو می‌کنیم که ریزعلی کرد: از وقت و انرژی و آرامش خودمون می‌زنیم تا اوضاع اون آروم بشه. بعد یواش‌یواش خسته و کلافه می‌شیم و نمی‌فهمیم چرا هیچ‌کس حواسش به خودمون نیست.",
      directedVoText: "[reflective, warm curiosity] ولی تو زندگی واقعی، خیلی از ما وقتی می‌بینیم یکی از اطرافیانمون توی دردسر افتاده، بی‌درنگ همون کاری رو می‌کنیم که ریزعلی کرد: از وقت و انرژی و آرامش خودمون می‌زنیم تا اوضاع اون آروم بشه. [clear, grounded insight] بعد یواش‌یواش خسته و کلافه می‌شیم و نمی‌فهمیم چرا هیچ‌کس حواسش به خودمون نیست.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "pulse",
      visualSymbol: "battery_drain",
      voiceDirection: "steady adult male Tehran voice with clear mid-sentence pivot",
    },
    {
      id: "reframe",
      startSec: 31,
      endSec: 40,
      title: "نجات‌دهنده همیشگی؟",
      subtitle: "واقعا قطار داره از ریل خارج می‌شه؟",
      voText: "کمک کردن قشنگه، فقط حواست باشه هر بار که برای یکی دیگه می‌سوزی، واقعا قطار داره از ریل خارج می‌شه یا فقط عادت کردی همیشه خودت نجات‌دهنده باشی.",
      directedVoText: "[quiet, lingering insight] کمک کردن قشنگه، فقط حواست باشه هر بار که برای یکی دیگه می‌سوزی، واقعا قطار داره از ریل خارج می‌شه یا فقط عادت کردی همیشه خودت نجات‌دهنده باشی.",
      emotion: "calm",
      intensity: 0.84,
      sfx: "chime",
      visualSymbol: "anchor",
      voiceDirection: "calm lingering close",
    },
  ],
};
