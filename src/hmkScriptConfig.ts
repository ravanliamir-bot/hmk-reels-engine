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
  topic: "چرا همیشه جور بقیه رو\nمی‌کشی؟",
  checklistHeader: "دام جور کشیدن:",
  rescuerQuestion: "چطور یه بار واقعی بگی نه، بدون اینکه تا صبح عذاب وجدان ولت نکنه؟",
  durationSec: 48,
  voicePipeline: "gemini-tts-fenrir-f0-gated-no-rvc",
  writingStyle: "persian-clinical-savior-complex-5beat-zero-translationese",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 9,
      title: "چرا همیشه جور بقیه رو می‌کشی؟",
      subtitle: "جواب فوری از خستگی",
      voText: "گوشی زنگ می‌خوره، هنوز سلام‌علیک تموم نشده تو می‌گی «باشه، خودم ردیفش می‌کنم»؛ در حالی که خودت اون لحظه از خستگی جنازه‌ای.",
      directedVoText: "[calm, sharp curiosity] گوشی زنگ می‌خوره، هنوز سلام‌علیک تموم نشده تو می‌گی «باشه، خودم ردیفش می‌کنم»؛ [soft, honest empathy] در حالی که خودت اون لحظه از خستگی جنازه‌ای.",
      emotion: "anxiety",
      intensity: 0.90,
      sfx: "impact",
      visualSymbol: "battery_drain",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "sign1",
      startSec: 9,
      endSec: 18,
      title: "ترس ریز پشت دلسوزی",
      subtitle: "نگرانی از طرد شدن",
      voText: "خیلی وقت‌ها این اسمش دلسوزی نیست. ته دلت یه ترس ریز نشسته: می‌ترسی یه بار بگی نه، دیگه یادت نیفتن یا فکر کنن بدجنس شدی.",
      directedVoText: "[firm, clear] خیلی وقت‌ها این اسمش دلسوزی نیست. [quiet, warm honesty] ته دلت یه ترس ریز نشسته: می‌ترسی یه بار بگی نه، دیگه یادت نیفتن یا فکر کنن بدجنس شدی.",
      emotion: "depression",
      intensity: 0.85,
      sfx: "whoosh",
      visualSymbol: "anchor",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "sign2",
      startSec: 18,
      endSec: 28,
      title: "روی کاغذ در برابر واقعیت",
      subtitle: "ریختن خستگی تو خودت",
      voText: "روی کاغذ داری هوای بقیه رو داری؛ ولی واقعیت اینه که حرص و خستگی خودت رو می‌ریزی تو خودت، فقط که جمع آروم بمونه و کسی ناراحت نشه.",
      directedVoText: "[steady, direct] روی کاغذ داری هوای بقیه رو داری؛ [lower, reflective weight] ولی واقعیت اینه که حرص و خستگی خودت رو می‌ریزی تو خودت، فقط که جمع آروم بمونه و کسی ناراحت نشه.",
      emotion: "anger",
      intensity: 0.84,
      sfx: "pulse",
      visualSymbol: "shield",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "sign3",
      startSec: 28,
      endSec: 40,
      title: "یه مکث قبل از بله گفتن",
      subtitle: "روان‌درمانی کوتاه‌مدت فشرده",
      voText: "توی روان‌درمانی کوتاه‌مدت فشرده دقیقا می‌ریم سراغ همین لحظه‌ای که سریع کوتاه میای. دفعه بعد که خواستی بله بگی، فقط یه مکث کن و توی دلت بگو: «الان کشش ندارم؛ اگه نگم نه، باز تهش خودم می‌سوزم.»",
      directedVoText: "[warm, grounded] توی روان‌درمانی کوتاه‌مدت فشرده دقیقا می‌ریم سراغ همین لحظه‌ای که سریع کوتاه میای. [clear, calm confidence] دفعه بعد که خواستی بله بگی، فقط یه مکث کن و توی دلت بگو: «الان کشش ندارم؛ اگه نگم نه، باز تهش خودم می‌سوزم.»",
      emotion: "calm",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "reframe",
      startSec: 40,
      endSec: 48,
      title: "قدم بعدی: نه گفتن واقعی",
      subtitle: "بدون عذاب وجدان",
      voText: "ویدیوی بعدی دقیقا درباره همین قدم سخته‌ست: چطور یه بار واقعی بگی نه، بدون اینکه تا صبح عذاب وجدان ولت نکنه.",
      directedVoText: "[gentle, calm bridge] ویدیوی بعدی دقیقا درباره همین قدم سخته‌ست: چطور یه بار واقعی بگی نه، بدون اینکه تا صبح عذاب وجدان ولت نکنه.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "soft_pop",
      visualSymbol: "spark",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
  ],
};
