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
  topic: "مهربانی گاه‌به‌گاه",
  checklistHeader: "چرخه قفل‌شدن روانیه:",
  rescuerQuestion: "دلت برا خودشه تنگ میشه یا فقط منتظر یه پیام گرمشی؟",
  durationSec: 43,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "tehrani-microscene-slotmachine-loop",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 7,
      title: "یه پیام، ده تا تپش",
      subtitle: "وقتی دو روز سرد بود و یهو گرم میشه",
      voText: "دو روز سرد و غریبه‌ست، بعد یهو میاد میگه دلم تنگ شده و قلبت می‌ریزه؟",
      emotion: "anxiety",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "spark",
      voiceDirection: "intimate Tehrani friend tone, sudden breathy lift on delam tang shode",
    },
    {
      id: "sign1",
      startSec: 7,
      endSec: 15,
      title: "مغزت معتاد شانسه",
      subtitle: "درست مثل دستگاه قرعه‌کشی",
      voText: "این دیگه عشق نیست، درست مثل دستگاه قرعه‌کشیه که هر از گاهی یه سکه میندازه تا پای دستگاه وایسی.",
      emotion: "depression",
      intensity: 0.80,
      sfx: "whoosh",
      visualSymbol: "battery_drain",
      voiceDirection: "grounded observant tone, steady measured pace",
    },
    {
      id: "sign2",
      startSec: 15,
      endSec: 24,
      title: "اگه همیشه سرد بود می‌رفتی",
      subtitle: "قطره‌های گاه‌به‌گاه نگهت می‌داره",
      voText: "اگه همیشه سرد بود که همون ماه اول خداحافظی می‌کردی، ولی همون دو تا قربون صدقه یهو، قفلت می‌کنه.",
      emotion: "anger",
      intensity: 0.87,
      sfx: "impact",
      visualSymbol: "shield",
      voiceDirection: "quiet sharp clarity, slight irony on ghorboon sadaghe yeho",
    },
    {
      id: "sign3",
      startSec: 24,
      endSec: 33,
      title: "یه روز بهشت، ده روز برزخ",
      subtitle: "چشم‌انتظار نسخه گرمشی",
      voText: "نتیجه چیه؟ نه می‌تونی آروم بمونی نه دل بکنی؛ فقط چشم دوختی به گوشی تا دوباره همون آدم گرم برگرده.",
      emotion: "despair",
      intensity: 0.84,
      sfx: "impact",
      visualSymbol: "anchor",
      voiceDirection: "gentle empathetic drop, quiet exhaustion",
    },
    {
      id: "reframe",
      startSec: 33,
      endSec: 43,
      title: "امنیت قمار نیست",
      subtitle: "عشق سالم با شانس نمی‌چرخه",
      voText: "اگه می‌خوای پیجمو گم نکنی فالو کن. رابطه سالم مثل قمار نیست که سر شانس بچرخه؛ اون‌وقته که می‌فهمی وقتی",
      emotion: "insight",
      intensity: 0.94,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "warm liberating clarity, smooth seamless bridge back to hook",
    },
  ],
};
