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
  topic: "مظلوم نمایی متجاوز",
  checklistHeader: "مظلوم نمایی متجاوز:",
  rescuerQuestion: "وقتی حقتو خورد آخرش جوری چرخوند که تو معذرت بخوای؟",
  durationSec: 46,
  voicePipeline: "Gemini TTS Fenrir (stable locked prompt, NO RVC, آ kept) -> Persian SequenceMatcher align -> 3-layer SFX + ducked BGM -> -14 LUFS",
  writingStyle: "abuse_campaign_02_darvo: pure spoken Tehran Persian, شکایت instead of گله, syntactic seamless loop, zero diacritics except آ",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 9,
      title: "جابه جایی نقش",
      subtitle: "انگار تو خیانت کردی، نه اون",
      voText: "انگار تو بهش خیانت کرده بودی، نه اون به تو! یه شکایت دو کلمه ای کردی، ولی دو ساعت بعد داشتی با شرمندگی معذرت می خواستی.",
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
      title: "نقش قربانی",
      subtitle: "سریع جاشو عوض می کنه",
      voText: "تا دست می ذاری رو اشتباه خودش، سریع جاشو با قربانی عوض می کنه. یهو لحنش می شکنه، قهر می کنه و کل بحث می ره سر اینکه تو چقدر بی رحم بودی.",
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
      title: "سکوت از ترس",
      subtitle: "ناراحتیت می مونه رو دلت",
      voText: "آخرشم می بینی قبل از اینکه اصلا دهنتو باز کنی، خودت استرس می گیری مبادا باز تو بشی آدم بد ماجرا. یهو ناراحتیت می مونه رو دلت و مجبور می شی حال خود طرفو خوب کنی.",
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
      title: "مرز واضح",
      subtitle: "وسط قهر بازی دنبالش نرو",
      voText: "یه بار وسط همون قهر بازی، دنبالش راه نیفت؛ خیلی ساده و صاف بگو: الان دارم راجع به این کار مشخص حرف می زنم، وقتی آروم شدی برمی گردیم سرش.",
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
      subtitle: "جوری صحنه رو چرخوند که...",
      voText: "راستشو بگو؛ وقتی حقتو خورد، آخرش جوری صحنه رو چرخوند که",
      emotion: "insight",
      intensity: 6,
      sfx: "warm_chime_resolve",
      visualSymbol: "unlocked_gate",
      voiceDirection: "natural mid-sentence trail into Beat 1",
    },
  ],
};
