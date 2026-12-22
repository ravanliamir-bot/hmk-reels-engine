import type { HmkVisualSymbol } from "./HmkVisualMetaphor";
import type { HmkEmotionCategory } from "./hmkMotionConfig";

export interface HmkScriptBeat {
  id: "hook" | "sign1" | "sign2" | "sign3" | "reframe";
  startSec: number;
  endSec: number;
  title: string;
  subtitle: string;
  voText: string; // Unvocalized natural Tehrani Persian (ZERO diacritics except real letter آ)
  emotion: HmkEmotionCategory;
  intensity: number; // 1..10
  sfx: string;
  visualSymbol: HmkVisualSymbol;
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
  topic: "چرا با اینکه خیلی آرومی، یهو منفجر می شی؟",
  checklistHeader: "",
  rescuerQuestion: "کدوم نه گفتنو این هفته قورت دادی؟",
  durationSec: 44,
  voicePipeline: "Gemini TTS Iapetus (single-call, آ kept) -> RVC HMK_v3 -> silence trim (<=0.06s) -> faster-whisper per-word",
  writingStyle: "copywriting + natural Tehrani concept translation: contrast story, NO 3-signs template, zero calques, seamless loop",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 8,
      title: "",
      subtitle: "تو جمع صبوری، ولی تو خونه یهو آتیش می گیری",
      voText: "همیشه تو جمع بهت می گن چقدر صبوری و اصلا عصبانی نمی شی. ولی تو خونه، رو یه لیوان نشسته یهو آتیش می گیری.",
      emotion: "anger",
      intensity: 7,
      sfx: "tension_riser",
      visualSymbol: "spark",
    },
    {
      id: "sign1",
      startSec: 8,
      endSec: 17,
      title: "",
      subtitle: "خیلی وقته نه گفتنو قورت دادی",
      voText: "داستان این نیست که بی منطق شدی. خیلی وقته جاهایی که باید نه می گفتی و حقتو می گرفتی، فقط لبخند زدی و قورتش دادی.",
      emotion: "anxiety",
      intensity: 6,
      sfx: "tick_reveal",
      visualSymbol: "shield",
    },
    {
      id: "sign2",
      startSec: 17,
      endSec: 27,
      title: "",
      subtitle: "خشم جمع می شه تا یه بهونه ریز پیدا کنه",
      voText: "وقتی اون نه گفتن های کوچیک رو می ریزی تو خودت، خشم از بین نمی ره. فقط یه گوشه جمع می شه تا یه بهونه ریز پیدا کنه.",
      emotion: "anger",
      intensity: 8,
      sfx: "heartbeat_low",
      visualSymbol: "battery_drain",
    },
    {
      id: "sign3",
      startSec: 27,
      endSec: 36,
      title: "",
      subtitle: "آروم واقعی حرفشو همون اول صاف می زنه",
      voText: "آدمی که واقعی آرومه، بی خشم نیست. فقط بلده همون اول، همون جا که ناراحت شد، حرفشو صاف و بی داد و بیداد بزنه.",
      emotion: "clarity",
      intensity: 7,
      sfx: "warm_chime_resolve",
      visualSymbol: "bandage",
    },
    {
      id: "reframe",
      startSec: 36,
      endSec: 44,
      title: "",
      subtitle: "اگه می خوای بدون منفجر شدن نه بگی، فالو کن.",
      voText: "اگه می خوای بدون منفجر شدن نه بگی، فالو کن. چون تا وقتی همه چی رو تو خودت می ریزی،",
      emotion: "insight",
      intensity: 6,
      sfx: "warm_chime_resolve",
      visualSymbol: "unlocked_gate",
    },
  ],
};
