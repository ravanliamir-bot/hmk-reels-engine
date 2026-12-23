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
  topic: "گوش به زنگی عاطفی",
  checklistHeader: "گوش به زنگی:",
  rescuerQuestion: "از لحن کی ترسیدی که تا این حد به تک تک کلمه هاش چسبیدی؟",
  durationSec: 46,
  voicePipeline: "Gemini TTS Fenrir (native per-beat acting, NO RVC, آ kept) -> 3-layer SFX + ducked BGM -> -14 LUFS",
  writingStyle: "sharp_tension_twist: zero AI slop, high emotional stakes, 12s open-loop escalation, spoken Tehran Persian, zero diacritics except آ",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 8,
      title: "لحن سلام",
      subtitle: "تنت قبل از ذهنت می فهمه",
      voText: "از همون لحن سلامش یا یه کلمه خشک وسط پیام، کل تنت یهو سفت می شه و تو مغزت زنگ خطر می زنه که الان دعوا می شه. بدترین قسمتش حتی خود دعوا نیست.",
      emotion: "anxiety",
      intensity: 8,
      sfx: "tension_riser",
      visualSymbol: "spark",
      voiceDirection: "close-mic tense intimacy, sharp drop on last sentence, crisp Tehran Persian",
    },
    {
      id: "sign1",
      startSec: 8,
      endSec: 17,
      title: "ترس پنهان",
      subtitle: "همون چیزی رو می سازه که می ترسی",
      voText: "درد اصلی اینه که برای اینکه عصبی نشه، خودتو کوچیک می کنی، حرفتو می بلعی و به جاش سرد و دفاعی می شی؛ دقیقا همون کاری که رابطه تو از درون می پوسونه.",
      emotion: "despair",
      intensity: 8,
      sfx: "tick_reveal",
      visualSymbol: "battery_drain",
      voiceDirection: "quiet cutting truth, deeper weight on the twist, no lecturing",
    },
    {
      id: "sign2",
      startSec: 17,
      endSec: 27,
      title: "فرسودگی تن",
      subtitle: "یه عمر نگهبان حال بقیه بودی",
      voText: "تا شب هیچ اتفاق خاصی هم نیفتاده، ولی گردنت گرفته، قفسه سینت سنگینه و از دست خودت عصبی می شی که چرا یه لحن معمولی کل روزتو خراب می کنه و حتی نمی تونی آروم نفس بکشی.",
      emotion: "anger",
      intensity: 9,
      sfx: "heartbeat_low",
      visualSymbol: "bandage",
      voiceDirection: "raw tight frustration, visceral physical fatigue, controlled anger",
    },
    {
      id: "sign3",
      startSec: 27,
      endSec: 37,
      title: "یه جمله صاف",
      subtitle: "حدس زدن رو همین الان بشکن",
      voText: "دفعه بعدی که قلبت تند شد، دو ثانیه دست نگه دار و مستقیم بپرس: لحنت عوض شد، از چیزی ناراحتی یا فقط خسته ای؟ اگه جوابی نداشتی، هنوز هیچی خراب نشده.",
      emotion: "calm",
      intensity: 5,
      sfx: "warm_chime_resolve",
      visualSymbol: "anchor",
      voiceDirection: "grounded calm release, steady reassuring close-mic tone",
    },
    {
      id: "reframe",
      startSec: 37,
      endSec: 46,
      title: "اولین زخم",
      subtitle: "این عادت از دیروز نیومده",
      voText: "اگه تو هم همیشه نگهبان حال بقیه بودی، اینو نگه دار و بگو، اولین بار تو خونه از چه نشونه کوچیکی سریع می فهمیدی که...",
      emotion: "insight",
      intensity: 6,
      sfx: "warm_chime_resolve",
      visualSymbol: "unlocked_gate",
      voiceDirection: "soft haunting curiosity, seamless open-loop ending into Beat 1",
    },
  ],
};
