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
  topic: "سکوت تنبیهی وسط بحث",
  checklistHeader: "در سکوت تنبیهی:",
  rescuerQuestion: "تو داری زمان می خری که آروم شی یا با سکوتت طرفو می سوزونی؟",
  durationSec: 44,
  voicePipeline: "Gemini TTS Fenrir (native per-beat acting, NO RVC, آ kept) -> 3-layer SFX + ducked BGM -> -14 LUFS",
  writingStyle: "dialogue_flip: spoken Tehran Persian, zero calques, zero homographs, seamless loop bridge",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 8,
      title: "شروع سکوت",
      subtitle: "اینکه یهو وسط بحث ساکت می شی و می ری",
      voText: "اینکه یهو وسط بحث ساکت می شی و جواب نمی دی، اسمش متانت نیست. تو داری طرف مقابلتو تو ابهام می سوزونی و اسمشو می ذاری آرامش.",
      emotion: "anger",
      intensity: 6,
      sfx: "tension_riser",
      visualSymbol: "shield",
      voiceDirection: "dry subtle sarcasm, intimate close-mic spoken Tehran Persian",
    },
    {
      id: "sign1",
      startSec: 8,
      endSec: 17,
      title: "بازی حدس",
      subtitle: "گفتگو تبدیل به بازی سکوت و حدس می شه",
      voText: "ببین چطور پیش می ره؛ حرفش هنوز تموم نشده که می گی باشه هر چی تو می گی، بعد دو روز سرد می شی و می ذاری خودش حدس بزنه چی شده.",
      emotion: "anxiety",
      intensity: 7,
      sfx: "tick_reveal",
      visualSymbol: "battery_drain",
      voiceDirection: "empathetic irony shifting into quiet honesty, natural spoken cadence",
    },
    {
      id: "sign2",
      startSec: 17,
      endSec: 27,
      title: "فشار روانی",
      subtitle: "سکوت بی خبر فشار رو چند برابر می کنه",
      voText: "وقتی بی خبر قفل می کنی، بدنت فکر می کنه برنده شدی، ولی اون سمت یه نفر داره با تپش قلب و نگرانی تمام شب تو ذهنش با خودش می جنگه.",
      emotion: "anger",
      intensity: 9,
      sfx: "heartbeat_low",
      visualSymbol: "bandage",
      voiceDirection: "quiet controlled anger, raw emotional weight, tight pace",
    },
    {
      id: "sign3",
      startSec: 27,
      endSec: 36,
      title: "وقفه ی سالم",
      subtitle: "وقفه ی شفاف با قهر تنبیهی فرق داره",
      voText: "فرق یه آدم بالغ با قهر تنبیهی فقط یه جمله ست؛ الان داغم و درست نمی تونم حرف بزنم، نیم ساعت دیگه برمی گردم که تمومش کنیم.",
      emotion: "calm",
      intensity: 5,
      sfx: "warm_chime_resolve",
      visualSymbol: "anchor",
      voiceDirection: "grounded clear calm realization, warm steady tone",
    },
    {
      id: "reframe",
      startSec: 36,
      endSec: 44,
      title: "سوال آخر",
      subtitle: "یه سوال روراست قبل از اینکه دوباره قفل کنی",
      voText: "اگه می خوای پیجمو گم نکنی فالو کن و راستی، آخرین باری که قهر کردی واقعا خسته بودی یا...",
      emotion: "insight",
      intensity: 6,
      sfx: "warm_chime_resolve",
      visualSymbol: "unlocked_gate",
      voiceDirection: "warm playful firmness, seamless open-loop ending straight into Beat 1",
    },
  ],
};
