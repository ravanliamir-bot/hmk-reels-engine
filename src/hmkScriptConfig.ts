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
  topic: "ناجی گری و حل کردن مشکل بقیه",
  checklistHeader: "تو ناجی گری:",
  rescuerQuestion: "داری کمکش می کنی یا می ترسی اگه نیازت نداشته باشه ولت کنه؟",
  durationSec: 46,
  voicePipeline: "Gemini TTS Fenrir (native per-beat acting, NO RVC, آ kept) -> 3-layer SFX + ducked BGM -> -14 LUFS",
  writingStyle: "quiet_boundary: spoken Tehran Persian, zero calques, zero homographs, seamless loop bridge",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 8,
      title: "دلسوزی یا کنترل",
      subtitle: "همه آتیش های بقیه رو خاموش می کنی",
      voText: "هر کی توی دردسر می افته، قبل از اینکه حتی ازت کمک بخواد، تو می پری وسط و درستش می کنی. اسمش مهربونی نیست؛ تو داری از ترس بی مصرف شدن همه رو نجات می دی.",
      emotion: "anger",
      intensity: 6,
      sfx: "tension_riser",
      visualSymbol: "shield",
      voiceDirection: "calm incisive honesty, close-mic spoken Tehran Persian, zero preachiness",
    },
    {
      id: "sign1",
      startSec: 8,
      endSec: 17,
      title: "بدهی بی صدا",
      subtitle: "بار آدم های بالغ رو به دوش می کشی",
      voText: "قرضشو می دی، جای اون عذرخواهی می کنی، راه حل می چینی و ته دلت هی منتظری یه بار هم اون بفهمه چقدر خسته شدی؛ ولی اون فقط عادت می کنه تو حلش کنی.",
      emotion: "depression",
      intensity: 7,
      sfx: "tick_reveal",
      visualSymbol: "battery_drain",
      voiceDirection: "tired quiet recognition, intimate warm pace",
    },
    {
      id: "sign2",
      startSec: 17,
      endSec: 27,
      title: "خشم ته دل",
      subtitle: "بعد از کمک کردن احساس پوچی داری",
      voText: "آخر شب یهو حس می کنی هیچ کی هواتو نداره و دلت می خواد از دست همه فرار کنی؛ چون از اول هم برای خودت جایی تو این رابطه نذاشته بودی.",
      emotion: "anger",
      intensity: 9,
      sfx: "heartbeat_low",
      visualSymbol: "bandage",
      voiceDirection: "quiet raw ache, tight controlled weight",
    },
    {
      id: "sign3",
      startSec: 27,
      endSec: 37,
      title: "یه قدم عقب",
      subtitle: "بذار خودش هزینه تصمیمشو بده",
      voText: "یه آدم بالغ جای نجات دادن فقط می گه کنارتم، ولی اینو خودت باید حلش کنی. اولش می ترسی سرد شه، ولی دقیقا همون جا احترام واقعی شروع می شه.",
      emotion: "calm",
      intensity: 5,
      sfx: "warm_chime_resolve",
      visualSymbol: "anchor",
      voiceDirection: "grounded relief, calm warm steady tone",
    },
    {
      id: "reframe",
      startSec: 37,
      endSec: 46,
      title: "سوال آخر",
      subtitle: "کی رو باید همین امروز رها کنی؟",
      voText: "اگه می خوای پیجمو گم نکنی فالو کن و راستی، آخرین باری که جای یکی دیگه هزینه دادی، دلت براش سوخت یا...",
      emotion: "insight",
      intensity: 6,
      sfx: "warm_chime_resolve",
      visualSymbol: "unlocked_gate",
      voiceDirection: "warm subtle curiosity, seamless open-loop ending into Beat 1",
    },
  ],
};
