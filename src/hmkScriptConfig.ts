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
  topic: "یه «نه» ساده گفتی؛\nچرا تا صبح عذاب داری؟",
  checklistHeader: "دام نه نگفتن:",
  rescuerQuestion: "چرا هر چی طرف بیشتر فاصله می‌گیره، تو بیشتر دلت می‌خواد دنبالش بدوی؟",
  durationSec: 44,
  voicePipeline: "gemini-tts-fenrir-f0-gated-no-rvc",
  writingStyle: "persian-clinical-boundary-saying-no-5beat-zero-translationese",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 8,
      title: "یه «نه» ساده گفتی؛ چرا عذاب داری؟",
      subtitle: "پاک کردن پیام قبل از ارسال",
      voText: "پیام رو باز می‌کنی، فقط نوشتی «امشب نمی‌رسم»؛ هنوز ارسال نشده، سه بار پاکش می‌کنی و دستت می‌لرزه.",
      directedVoText: "[calm, sharp curiosity] پیام رو باز می‌کنی، فقط نوشتی «امشب نمی‌رسم»؛ [soft, honest empathy] هنوز ارسال نشده، سه بار پاکش می‌کنی و دستت می‌لرزه.",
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
      title: "آلارم قدیمی تو بدنت",
      subtitle: "دل‌شوره از ترس دلخوری",
      voText: "اون دل‌شوره از بد بودن تو نیست. فقط بدنت عادت کرده هر وقت هوای خودتو داری، سریع آلارم بده که نکنه طرف دلخور شه.",
      directedVoText: "[firm, clear] اون دل‌شوره از بد بودن تو نیست. [quiet, warm honesty] فقط بدنت عادت کرده هر وقت هوای خودتو داری، سریع آلارم بده که نکنه طرف دلخور شه.",
      emotion: "depression",
      intensity: 0.85,
      sfx: "whoosh",
      visualSymbol: "anchor",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "sign2",
      startSec: 16,
      endSec: 25,
      title: "ظاهرا در برابر در واقع",
      subtitle: "ریختن خشم کهنه تو خودت",
      voText: "ظاهرا داری ادب به خرج می‌دی که جمع نشکنه؛ ولی در واقع داری یه خشم کهنه می‌ریزی تو خودت، فقط برای اینکه نیم ساعت اول راحت‌تر بگذره.",
      directedVoText: "[steady, direct] ظاهرا داری ادب به خرج می‌دی که جمع نشکنه؛ [lower, reflective weight] ولی در واقع داری یه خشم کهنه می‌ریزی تو خودت، فقط برای اینکه نیم ساعت اول راحت‌تر بگذره.",
      emotion: "anger",
      intensity: 0.84,
      sfx: "pulse",
      visualSymbol: "shield",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "sign3",
      startSec: 25,
      endSec: 36,
      title: "یه جمله کوتاه و واقعی",
      subtitle: "روان‌درمانی کوتاه‌مدت فشرده",
      voText: "توی روان‌درمانی کوتاه‌مدت فشرده دقیقا روی همین گلوگاه کار می‌کنیم که سر دوراهی بله یا نه گیر نکنی. این بار فقط بنویس: «الان دستم پره، نمی‌رسم؛ فردا یه تایم می‌ذاریم.»",
      directedVoText: "[warm, grounded] توی روان‌درمانی کوتاه‌مدت فشرده دقیقا روی همین گلوگاه کار می‌کنیم که سر دوراهی بله یا نه گیر نکنی. [clear, calm confidence] این بار فقط بنویس: «الان دستم پره، نمی‌رسم؛ فردا یه تایم می‌ذاریم.»",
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
      title: "گره بعدی: فاصله و دویدن",
      subtitle: "دلبستگی اضطرابی-اجتنابی",
      voText: "ویدیوی بعدی سراغ یه گره نزدیک‌تر می‌ریم: چرا هر چی طرف بیشتر فاصله می‌گیره، تو بیشتر دلت می‌خواد دنبالش بدوی؟",
      directedVoText: "[gentle, calm bridge] ویدیوی بعدی سراغ یه گره نزدیک‌تر می‌ریم: چرا هر چی طرف بیشتر فاصله می‌گیره، تو بیشتر دلت می‌خواد دنبالش بدوی؟",
      emotion: "insight",
      intensity: 0.90,
      sfx: "soft_pop",
      visualSymbol: "spark",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
  ],
};
