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
  topic: "گسلایت در رابطه",
  checklistHeader: "گسلایت در رابطه:",
  rescuerQuestion: "واقعا اشتباه کردی یا حواس تو پرت کرد؟",
  durationSec: 46,
  voicePipeline: "Gemini TTS Fenrir (stable locked prompt, NO RVC, آ kept) -> Persian SequenceMatcher align -> 3-layer SFX + ducked BGM -> -14 LUFS",
  writingStyle: "abuse_campaign_01_gaslighting: pure spoken Tehran Persian, sharp manipulation hook, syntactic seamless loop, zero diacritics except آ",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 9,
      title: "شک به خودت",
      subtitle: "نکنه حافظه م قاطی کرده؟",
      voText: "قشنگ به خودت شک کردی نکنه حافظه م قاطی کرده! با چشم های خودت دیدی چی گفت، ولی سه دقیقه بعد جوری قسم خورد که نشستی دنبال اسکرین شات بگردی.",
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
      title: "برچسب حساسیت",
      subtitle: "اصل ماجرا گم میشه",
      voText: "اینجا اسم دقیقش گسلایته؛ به جای اینکه جواب کار خودشو بده، سریع میگه تو زیادی حساسی یا داری شلوغش می کنی. یهو بحث اصلی میره کنار و می افته سر اینکه تو چرا ناراحتی.",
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
      title: "فرسایش ذهن",
      subtitle: "کم کم به خودت هم اعتماد نداری",
      voText: "اگه این بازی دو سه ماه تکرار شه، کم کم دیگه به حس و قضاوت خودت هم اعتماد نداری. هر بار دلت می شکنه، اول از خودت می پرسی نکنه من زیادی سخت می گیرم.",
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
      title: "تکرار نکن",
      subtitle: "آدم سالم حافظه تو زیر سوال نمی بره",
      voText: "یه نشونه ساده بذار جلوی چشمت: آدم سالم حتی اگه اشتباه کرده باشه، سر خودتو و حافظه تو زیر سوال نمی بره. بحثو با سند و اسکرین شات کش نده؛ همون جا وایسا و کوتاه بگو: من یادمه چی شد.",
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
      title: "روراست بگو",
      subtitle: "آخرش خودت معذرت خواستی...",
      voText: "روراست بگو؛ آخرین بار سر اون بحث تو مقصر بودی، یا آخرش جوری بحثو پیچوند که خودت معذرت خواستی و",
      emotion: "insight",
      intensity: 6,
      sfx: "warm_chime_resolve",
      visualSymbol: "unlocked_gate",
      voiceDirection: "natural mid-sentence trail into Beat 1",
    },
  ],
};
