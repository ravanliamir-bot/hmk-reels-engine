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
  topic: "تصمیم کبری: به‌جای قول سنگین، لحظه حواس‌پرتی رو ببین",
  checklistHeader: "وقتی یه اشتباه کوچیک پیش میاد:",
  rescuerQuestion: "شاید تصمیم واقعی اون جایی نیست که به خودت قول سنگین بدی؛ اون جاییه که یه لحظه بایستی و ببینی دقیقا کی و چرا حواست پرت شده.",
  durationSec: 38,
  voicePipeline: "gemini-tts-fenrir-f0-gated-no-rvc",
  writingStyle: "narrative_story-known-tale-natural-persian-no-tanvin",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 9,
      title: "کتاب خیس‌شده و قرار صبحگاهی",
      subtitle: "یه شب بارونی زیر درخت",
      voText: "تو داستان تصمیم کبری، یه شب بارونی کتابش زیر درخت خیس می‌شه و صبح که می‌شه، همه کتاب‌هاشو دوباره می‌چینه و با خودش قرار می‌ذاره از این به بعد حواسش جمع باشه.",
      directedVoText: "[crisp, engaging storyteller] تو داستان تصمیم کبری، یه شب بارونی کتابش زیر درخت خیس می‌شه و صبح که می‌شه، همه کتاب‌هاشو دوباره می‌چینه و با خودش قرار می‌ذاره از این به بعد حواسش جمع باشه.",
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
      title: "نظم و تصمیم درست در مدرسه",
      subtitle: "تصویری که باهاش بزرگ شدیم",
      voText: "تو مدرسه یاد گرفتیم این داستان درباره نظم و تصمیم درست گرفتنه.",
      directedVoText: "[steady, calm reflection] تو مدرسه یاد گرفتیم این داستان درباره نظم و تصمیم درست گرفتنه.",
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
      title: "قول‌های عجولانه به‌جای دیدن علت",
      subtitle: "چرا بعد از چند روز دوباره تکرار می‌شه",
      voText: "ولی اگه دقت کنی، خیلی از ما وقتی یه اشتباه کوچیک می‌کنیم، به‌جای اینکه ببینیم چی باعثش شد، زود می‌ریم سراغ قول دادن به خودمون و می‌گیم از فردا همه‌چیز عوض می‌شه. این کار شاید همون لحظه یکم آروممون کنه، اما بعد از چند روز دوباره همون داستان تکرار می‌شه.",
      directedVoText: "[reflective, warm curiosity] ولی اگه دقت کنی، خیلی از ما وقتی یه اشتباه کوچیک می‌کنیم، به‌جای اینکه ببینیم چی باعثش شد، زود می‌ریم سراغ قول دادن به خودمون و می‌گیم از فردا همه‌چیز عوض می‌شه. [clear, grounded insight] این کار شاید همون لحظه یکم آروممون کنه، اما بعد از چند روز دوباره همون داستان تکرار می‌شه.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "pulse",
      visualSymbol: "battery_drain",
      voiceDirection: "steady adult male Tehran voice with clear mid-sentence pivot",
    },
    {
      id: "reframe",
      startSec: 29,
      endSec: 38,
      title: "تصمیم واقعی",
      subtitle: "یه لحظه بایست و علت رو ببین",
      voText: "شاید تصمیم واقعی اون جایی نیست که به خودت قول سنگین بدی؛ اون جاییه که یه لحظه بایستی و ببینی دقیقا کی و چرا حواست پرت شده.",
      directedVoText: "[quiet, lingering insight] شاید تصمیم واقعی اون جایی نیست که به خودت قول سنگین بدی؛ اون جاییه که یه لحظه بایستی و ببینی دقیقا کی و چرا حواست پرت شده.",
      emotion: "calm",
      intensity: 0.84,
      sfx: "chime",
      visualSymbol: "anchor",
      voiceDirection: "calm lingering close",
    },
  ],
};
