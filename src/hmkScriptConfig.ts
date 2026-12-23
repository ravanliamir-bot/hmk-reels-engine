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
  topic: "فکرخوانی و حدس زدن نیت دیگران",
  checklistHeader: "تو ذهن خوانی:",
  rescuerQuestion: "اون جمله رو واقعا اون گفت یا ترس خودت تو سرت ترجمه اش کرد؟",
  durationSec: 46,
  voicePipeline: "Gemini TTS Fenrir (native per-beat acting, NO RVC, آ kept) -> 3-layer SFX + ducked BGM -> -14 LUFS",
  writingStyle: "late_night_confession: spoken Tehran Persian, zero calques, zero homographs, seamless loop bridge",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 8,
      title: "سایه یه پیام",
      subtitle: "یه پیام سرد می آد و مغزت می سازه",
      voText: "طرف فقط یه باشه خشک فرستاده، ولی تو ده دقیقه تو سرت تموم رابطه رو دفن کردی. این هوشیاری نیست، تو داری از ترس طرد شدن ذهن خوانی می کنی.",
      emotion: "anxiety",
      intensity: 7,
      sfx: "tension_riser",
      visualSymbol: "spark",
      voiceDirection: "warm knowing irony, close-mic spoken Tehran Persian, crisp hook pace",
    },
    {
      id: "sign1",
      startSec: 8,
      endSec: 17,
      title: "ترجمه بدبینانه",
      subtitle: "هر مکث ساده رو خطای خودت می بینی",
      voText: "تند تند پیام رو ده بار می خونی، به لحن نقطه و استیکر گیر می دی و مطمئن می شی حتما از دستت ناراحته؛ بدون اینکه حتی یه سوال واقعی پرسیده باشی.",
      emotion: "anxiety",
      intensity: 8,
      sfx: "tick_reveal",
      visualSymbol: "battery_drain",
      voiceDirection: "tight conversational urgency, relatable everyday honesty",
    },
    {
      id: "sign2",
      startSec: 17,
      endSec: 27,
      title: "خستگی بی دلیل",
      subtitle: "با دشمنی می جنگی که فقط تو سرته",
      voText: "آخر شب بدنت کوفته ست و نفست تنگه، چون تمام روز داشتی تو ذهنت با یه سناریوی خیالی می جنگیدی که طرف مقابل حتی روحش هم ازش خبر نداره.",
      emotion: "despair",
      intensity: 9,
      sfx: "heartbeat_low",
      visualSymbol: "bandage",
      voiceDirection: "quiet heavy truth, slow down slightly on emotional weight",
    },
    {
      id: "sign3",
      startSec: 27,
      endSec: 37,
      title: "یه سوال صاف",
      subtitle: "حدس زدن رو با پرسیدن عوض کن",
      voText: "یه آدم آروم جای قضاوت فقط یه جمله صاف می پرسه؛ پیامت کوتاه بود، سرت شلوغه یا از چیزی ناراحتی؟ همین یه سوال کل بار شب رو از رو دوشت برمی داره.",
      emotion: "calm",
      intensity: 5,
      sfx: "warm_chime_resolve",
      visualSymbol: "anchor",
      voiceDirection: "grounded relief, calm warm steady voice",
    },
    {
      id: "reframe",
      startSec: 37,
      endSec: 46,
      title: "قبل از قضاوت",
      subtitle: "ببین ذهنت دوباره داره چی می بافه",
      voText: "اگه می خوای پیجمو گم نکنی فالو کن و راستی، آخرین باری که قهر کردی یا یهو سرد شدی، واقعا خبر داشتی تو دلش چی می گذره یا...",
      emotion: "insight",
      intensity: 6,
      sfx: "warm_chime_resolve",
      visualSymbol: "unlocked_gate",
      voiceDirection: "playful warm curiosity, seamless open-loop ending into Beat 1",
    },
  ],
};
