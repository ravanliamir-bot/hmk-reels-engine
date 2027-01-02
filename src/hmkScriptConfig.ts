import type { HmkVisualSymbol } from "./HmkVisualMetaphor";
import type { HmkEmotionCategory } from "./hmkMotionConfig";

export interface HmkScriptBeat {
  id: string;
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
  topic: "به تعویق انداختن کار مهم از ترس بد شدنش (kw-p-07)",
  checklistHeader: "وقتی کار مهم رو هی عقب می ندازی:",
  rescuerQuestion: "اون یه کاری که از ترس بد شدنش عقب انداختی چیه؟",
  durationSec: 36,
  voicePipeline: "gemini-tts-fenrir-f0-gated-no-rvc",
  writingStyle: "tehrani-colloquial-viral-hook-scientific-wrapup-loop",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 6,
      title: "صفحه سفید و تمیزکاری میز",
      subtitle: "فرار آروم از کاری که برات مهمه",
      voText: "فایل رو باز می کنی، ده دقیقه به صفحه سفید زل می زنی؛ بعد یهو می ری سراغ تمیز کردن میزت.",
      directedVoText: "[vivid, natural, relatable Tehran voice] فایل رو باز می کنی، ده دقیقه به صفحه سفید زل می زنی؛ بعد یهو می ری سراغ تمیز کردن میزت.",
      emotion: "anxiety",
      intensity: 0.9,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "steady adult male Tehran voice, concrete everyday procrastination scene",
    },
    {
      id: "mirror",
      startSec: 6,
      endSec: 13,
      title: "برچسب اشتباه تنبلی",
      subtitle: "آخر شب فقط خودت رو سرزنش می کنی",
      voText: "آخر شب هم به خودت می گی چقدر تنبل شدم؛ ولی خودت می دونی اون کار واقعا برات مهم بوده.",
      directedVoText: "[empathetic, candid, grounded beat] آخر شب هم به خودت می گی چقدر تنبل شدم؛ ولی خودت می دونی اون کار واقعا برات مهم بوده.",
      emotion: "depression",
      intensity: 0.87,
      sfx: "whoosh",
      visualSymbol: "battery_drain",
      voiceDirection: "steady adult male Tehran voice, warm honest recognition",
    },
    {
      id: "trap",
      startSec: 13,
      endSec: 20,
      title: "چرا برنامه نوشتن جواب نمی ده",
      subtitle: "هر چی نزدیک می شی، مغز ترمز می کشه",
      voText: "همه می گن فقط برنامه بنویس و شروع کن؛ ولی تا می آی بنویسی، مغزت ترمز می کشه.",
      directedVoText: "[slightly wry, honest pace] همه می گن فقط برنامه بنویس و شروع کن؛ ولی تا می آی بنویسی، مغزت ترمز می کشه.",
      emotion: "despair",
      intensity: 0.85,
      sfx: "pulse",
      visualSymbol: "shield",
      voiceDirection: "steady adult male Tehran voice, relatable contrast",
    },
    {
      id: "insight",
      startSec: 20,
      endSec: 29,
      title: "نسخه علمی: دفاع در برابر شرم",
      subtitle: "تعلل مشکل زمان نیست، تنظیم هیجانه",
      voText: "واقعیت علمی اینه که تعلل تنبلی نیست؛ دفاع مغزه از احساس شرم. وقتی می ترسی نتیجه خوب از آب درنیاد، عقب انداختنش موقتا آرومت می کنه.",
      directedVoText: "[clear clinical insight, calm pivot] واقعیت علمی اینه که تعلل تنبلی نیست؛ دفاع مغزه از احساس شرم. وقتی می ترسی نتیجه خوب از آب درنیاد، عقب انداختنش موقتا آرومت می کنه.",
      emotion: "insight",
      intensity: 0.93,
      sfx: "pulse",
      visualSymbol: "unlocked_gate",
      voiceDirection: "steady adult male Tehran voice, crisp scientific wrap-up",
    },
    {
      id: "reframe",
      startSec: 29,
      endSec: 36,
      title: "همون یه کار عقب افتاده",
      subtitle: "فقط اسمش رو بیار",
      voText: "فقط بگو اون یه کاری که از ترس بد شدنش عقب انداختی چیه؟",
      directedVoText: "[warm, lingering, empathetic close into loop] فقط بگو اون یه کاری که از ترس بد شدنش عقب انداختی چیه؟",
      emotion: "calm",
      intensity: 0.86,
      sfx: "chime",
      visualSymbol: "anchor",
      voiceDirection: "warm calm Tehran close linking seamlessly back to beat 1",
    },
  ],
};
