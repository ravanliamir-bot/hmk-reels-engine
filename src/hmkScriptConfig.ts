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
  topic: "عصبانی کردنت تا تو بد ماجرا بشی",
  checklistHeader: "عصبانی کردن عمدی تو:",
  rescuerQuestion: "وقتی بالاخره صدات رفت بالا، طوری چرخوند که تو بد ماجرا بشی؟",
  durationSec: 46,
  voicePipeline: "Gemini TTS Fenrir (stable locked prompt, NO RVC, آ kept) -> Persian SequenceMatcher align -> 3-layer SFX + ducked BGM -> -14 LUFS",
  writingStyle: "abuse_campaign_03_reactive_abuse: pure spoken Tehran Persian, zero homographs, syntactic seamless loop, zero diacritics except آ",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 9,
      title: "آدم بد ماجرا",
      subtitle: "دو ساعت روی اعصابت راه رفت",
      voText: "عین یه آدم عصبی و غیرمنطقی به نظر میای، ولی دو ساعت تمام داشت روی اعصابت راه می رفت!",
      emotion: "anger",
      intensity: 8,
      sfx: "tension_riser",
      visualSymbol: "spark",
      voiceDirection: "crisp Tehran Persian, dry sharp irony",
    },
    {
      id: "sign1",
      startSec: 9,
      endSec: 18,
      title: "تیکه ریز و لبخند سرد",
      subtitle: "لحنشو سرد می کنه تا منفجر شی",
      voText: "اول یه تیکه ریز میندازه، لحنشو سرد می کنه یا حرف تو رو وسطش می بره. تو سعی می کنی آروم توضیح بدی، اونم فقط یه لبخند حرص درار می زنه.",
      emotion: "despair",
      intensity: 8,
      sfx: "tick_reveal",
      visualSymbol: "battery_drain",
      voiceDirection: "clear blunt honesty, steady pace",
    },
    {
      id: "sign2",
      startSec: 18,
      endSec: 28,
      title: "برگشت ناگهانی نقش",
      subtitle: "ببین، بازم تو داری داد می زنی",
      voText: "درست لحظه ای که بالاخره از کوره در می ری و صدات می ره بالا، یهو می شه آروم ترین آدم دنیا و می گه: ببین، بازم تو داری داد می زنی.",
      emotion: "anxiety",
      intensity: 9,
      sfx: "heartbeat_low",
      visualSymbol: "bandage",
      voiceDirection: "warm calm seriousness, steady pace",
    },
    {
      id: "sign3",
      startSec: 28,
      endSec: 38,
      title: "توقف وسط بازی",
      subtitle: "قبل از انفجار اتاقو ترک کن",
      voText: "دفعه بعدی وسط همون بازی، قبل اینکه جوابشو بدی یه نفس بکش و فقط بگو: این بحث الان به جایی نمی رسه، نیم ساعت دیگه حرف می زنیم و اتاقو ترک کن.",
      emotion: "calm",
      intensity: 6,
      sfx: "warm_chime_resolve",
      visualSymbol: "anchor",
      voiceDirection: "steady calm firmness",
    },
    {
      id: "reframe",
      startSec: 38,
      endSec: 46,
      title: "راستشو بگو",
      subtitle: "طوری عکس العمل نشون داد که...",
      voText: "راستشو بگو؛ وقتی بالاخره منفجر شدی، طوری عکس العمل نشون داد که",
      emotion: "insight",
      intensity: 6,
      sfx: "warm_chime_resolve",
      visualSymbol: "unlocked_gate",
      voiceDirection: "natural mid-sentence trail into Beat 1",
    },
  ],
};
