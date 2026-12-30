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
  topic: "حسنک کجایی: رفتن بی‌توضیح و ماندن وسط بلاتکلیفی",
  checklistHeader: "وقتی یکی بدون خداحافظی کامل می‌ره:",
  rescuerQuestion: "بعضی رفتن‌ها فقط یه سوال بی‌پاسخ به جا می‌ذارن؛ مهم اینه کی بپذیری دیگه قرار نیست جوابی بیاد و جای خودتو تو زندگی خودت دوباره پیدا کنی.",
  durationSec: 42,
  voicePipeline: "gemini-tts-fenrir-f0-gated-no-rvc",
  writingStyle: "narrative_story-known-tale-natural-persian-no-tanvin",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 9,
      title: "حسنک کجایی؟",
      subtitle: "همه دنبال یه نشانه از رفتنش",
      voText: "تو داستان حسنک کجایی، همه حیوونای مزرعه دنبال حسنک می‌گردن و با خودشون می‌گن کجا رفته که پیداش نیست و سر آخر می‌فهمن رفته شهر و دیگه برنمی‌گرده.",
      directedVoText: "[crisp, engaging storyteller] تو داستان حسنک کجایی، همه حیوونای مزرعه دنبال حسنک می‌گردن و با خودشون می‌گن کجا رفته که پیداش نیست و سر آخر می‌فهمن رفته شهر و دیگه برنمی‌گرده.",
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
      title: "یه قصه ساده با حس دلتنگی",
      subtitle: "تصویری که از مدرسه یادمونه",
      voText: "تو مدرسه این قصه رو با حس دلتنگی و ساده می‌خوندیم.",
      directedVoText: "[steady, calm reflection] تو مدرسه این قصه رو با حس دلتنگی و ساده می‌خوندیم.",
      emotion: "depression",
      intensity: 0.85,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "steady adult male Tehran voice with calm narrative pace",
    },
    {
      id: "sign2",
      startSec: 14,
      endSec: 32,
      title: "رفتن بی‌توضیح و بلاتکلیفی",
      subtitle: "مرور پیام‌های قدیمی و انتظار",
      voText: "ولی تو زندگی واقعی، خیلی از ما وقتی یکی بدون خداحافظی کامل و روشن از رابطه‌مون فاصله می‌گیره، همون‌جوری می‌مونیم وسط بلاتکلیفی؛ دائم تو ذهنمون دنبالش می‌گردیم، پیامای قدیمی رو می‌خونیم و منتظریم شاید یه روز برگرده و توضیح بده.",
      directedVoText: "[reflective, warm curiosity] ولی تو زندگی واقعی، خیلی از ما وقتی یکی بدون خداحافظی کامل و روشن از رابطه‌مون فاصله می‌گیره، همون‌جوری می‌مونیم وسط بلاتکلیفی؛ دائم تو ذهنمون دنبالش می‌گردیم، پیامای قدیمی رو می‌خونیم و منتظریم شاید یه روز برگرده و توضیح بده.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "pulse",
      visualSymbol: "battery_drain",
      voiceDirection: "steady adult male Tehran voice with clear mid-sentence pivot",
    },
    {
      id: "reframe",
      startSec: 32,
      endSec: 42,
      title: "جای خودت تو زندگی خودت",
      subtitle: "پذیرفتن سوال بی‌جواب",
      voText: "بعضی رفتن‌ها فقط یه سوال بی‌پاسخ به جا می‌ذارن؛ مهم اینه کی بپذیری دیگه قرار نیست جوابی بیاد و جای خودتو تو زندگی خودت دوباره پیدا کنی.",
      directedVoText: "[quiet, lingering insight] بعضی رفتن‌ها فقط یه سوال بی‌پاسخ به جا می‌ذارن؛ مهم اینه کی بپذیری دیگه قرار نیست جوابی بیاد و جای خودتو تو زندگی خودت دوباره پیدا کنی.",
      emotion: "calm",
      intensity: 0.84,
      sfx: "chime",
      visualSymbol: "anchor",
      voiceDirection: "calm lingering close",
    },
  ],
};
