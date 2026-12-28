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
  topic: "چرا هر چی فاصله می‌گیره،\nبیشتر دنبالش می‌دوی؟",
  checklistHeader: "چرخه اضطراب و فاصله:",
  rescuerQuestion: "تو هم وقتی سکوتش طولانی می‌شه، بیشتر دلت می‌خواد پیام بدی؟",
  durationSec: 44,
  voicePipeline: "gemini-tts-fenrir-f0-gated-no-rvc",
  writingStyle: "modern-story-arc-70-90-natural-persian-clinical-istdp",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 8,
      title: "یه تیک آبی، سه بار تایپ و پاک",
      subtitle: "دوباره صفحه رو رفرش می‌کنی",
      voText: "فقط یه کلمه نوشت «باشه»؛ بیست دقیقه‌ست سه بار تایپ می‌کنی و پاکش می‌کنی، فقط منتظر یه نشونه که هنوز نرفته.",
      directedVoText: "[calm, sharp curiosity] فقط یه کلمه نوشت «باشه»؛ [soft, honest empathy] بیست دقیقه‌ست سه بار تایپ می‌کنی و پاکش می‌کنی، فقط منتظر یه نشونه که هنوز نرفته.",
      emotion: "anxiety",
      intensity: 0.90,
      sfx: "impact",
      visualSymbol: "battery_drain",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "sign1",
      startSec: 8,
      endSec: 16,
      title: "وقتی سکوتش، آلارم خطر می‌شه",
      subtitle: "عشق نیست؛ ترس از رها شدنه",
      voText: "این دویدن دنبالش از شدت دوست داشتن نیست. مغزت سکوت کوتاه اونو مثل خطر جدی می‌خونه و همه‌ش هلت می‌ده نزدیک‌تر شی.",
      directedVoText: "[firm, clear] این دویدن دنبالش از شدت دوست داشتن نیست. [quiet, warm honesty] مغزت سکوت کوتاه اونو مثل خطر جدی می‌خونه و همه‌ش هلت می‌ده نزدیک‌تر شی.",
      emotion: "depression",
      intensity: 0.85,
      sfx: "whoosh",
      visualSymbol: "anchor",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "sign2",
      startSec: 16,
      endSec: 26,
      title: "ظاهراً پیگیری؛ در واقع وحشت",
      subtitle: "تو جلو میری، اون عقب‌تر می‌ره",
      voText: "ظاهراً داری برای رابطه می‌جنگی که سرد نشه؛ ولی در واقع هر چی محکم‌تر می‌چسبی، فشارش بیشتر می‌شه و بیشتر عقب می‌کشه.",
      directedVoText: "[steady, direct] ظاهراً داری برای رابطه می‌جنگی که سرد نشه؛ [lower, reflective weight] ولی در واقع هر چی محکم‌تر می‌چسبی، فشارش بیشتر می‌شه و بیشتر عقب می‌کشه.",
      emotion: "anger",
      intensity: 0.86,
      sfx: "pulse",
      visualSymbol: "shield",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "sign3",
      startSec: 26,
      endSec: 36,
      title: "یه مکث ده دقیقه‌ای واقعی",
      subtitle: "روان‌درمانی کوتاه‌مدت فشرده",
      voText: "توی روان‌درمانی کوتاه‌مدت فشرده دقیقاً روی همین موج اضطراب کار می‌کنیم که قبل از پیام، تو بدنت جاش بدی. ده دقیقه گوشی رو بذار کنار.",
      directedVoText: "[warm, grounded] توی روان‌درمانی کوتاه‌مدت فشرده دقیقاً روی همین موج اضطراب کار می‌کنیم که قبل از پیام، تو بدنت جاش بدی. [clear, calm confidence] ده دقیقه گوشی رو بذار کنار.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "reframe",
      startSec: 36,
      endSec: 44,
      title: "گره بعدی: چرا عقب می‌کشه؟",
      subtitle: "فالو کن تا بعدی رو از دست ندی",
      voText: "ویدیوی بعدی می‌ریم سراغ اون طرف ماجرا: چرا وقتی تو آروم می‌شی، تازه اون شروع می‌کنه به نزدیک شدن؟ فالو کن که از دستش ندی.",
      directedVoText: "[gentle, open invitation] ویدیوی بعدی می‌ریم سراغ اون طرف ماجرا: چرا وقتی تو آروم می‌شی، تازه اون شروع می‌کنه به نزدیک شدن؟ [light, natural bridge] فالو کن که از دستش ندی.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "soft_pop",
      visualSymbol: "spark",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
  ],
};
