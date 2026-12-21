import type { HmkVisualSymbol } from "./HmkVisualMetaphor";
import type { HmkEmotionCategory } from "./hmkMotionConfig";

export interface HmkScriptBeat {
  id: "hook" | "sign1" | "sign2" | "sign3" | "reframe";
  startSec: number;
  endSec: number;
  title: string;
  subtitle: string;
  voText: string; // Unvocalized natural Tehrani Persian (ZERO diacritics for Gemini TTS Iapetus)
  emotion: HmkEmotionCategory;
  intensity: number; // 1..10
  sfx: string;
  visualSymbol: HmkVisualSymbol;
}

export const HMK_LOCKED_SCRIPT: {
  topic: string;
  durationSec: number;
  voicePipeline: string;
  writingStyle: string;
  beats: HmkScriptBeat[];
} = {
  topic: "تله ناجی‌بازی و ترس از بی‌ارزش شدن",
  durationSec: 50,
  voicePipeline: "Gemini TTS Iapetus (no diacritics) -> RVC HMK_v3 (-14.3 LUFS)",
  writingStyle: "Hamid direct Tehran voice + suggestive framing + sharp contrast",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 4,
      title: "قلاب (Hook)",
      subtitle: "اسمش مهربونیه… ولی واقعاً نیست!",
      voText: "اسمشو گذاشتی مهربونی، ولی ته دلت خودتم می‌دونی یه فراره؛ این تله ناجی‌بازیه که آروم‌آروم تو رو خالی کرده.",
      emotion: "anxiety",
      intensity: 7,
      sfx: "tension_riser",
      visualSymbol: "bandage",
    },
    {
      id: "sign1",
      startSec: 4,
      endSec: 14,
      title: "نشونه ۱",
      subtitle: "اول: دنبال آدم سالم نمی‌گردی، دنبال پروژه می‌گردی",
      voText: "نشونه اول، نه سمت آدمای سالم، بلکه ناخودآگاه سمت کسایی میری که خرابن؛ تا با درست کردن اونا، خودتو ارزشمند حس کنی.",
      emotion: "anxiety",
      intensity: 5,
      sfx: "tick_reveal",
      visualSymbol: "anchor",
    },
    {
      id: "sign2",
      startSec: 14,
      endSec: 28,
      title: "نشونه ۲ (اوج)",
      subtitle: "دوم: تا کمک نخوان = احساس بی‌مصرف بودن",
      voText: "دومیش ترسناک‌تره؛ همین که یکی مشکلی نداشته باشه و ازت کمک نخواد، یهویی حس می‌کنی اضافه‌ای و هیچ‌کس تو رو نمی‌خواد.",
      emotion: "anxiety",
      intensity: 8,
      sfx: "heartbeat_low",
      visualSymbol: "shield",
    },
    {
      id: "sign3",
      startSec: 28,
      endSec: 40,
      title: "نشونه ۳ (خستگی)",
      subtitle: "سوم: همه پر شدن… فقط تو خالی موندی",
      voText: "سومین نشونه، همه از کنارت سبک و پرانرژی میرن، ولی تو وسط شلوغی یهو باتریت می‌افته و حتی ته دلت خودتو مقصر می‌دونی.",
      emotion: "depression",
      intensity: 7,
      sfx: "tension_riser",
      visualSymbol: "battery_drain",
    },
    {
      id: "reframe",
      startSec: 40,
      endSec: 50,
      title: "سوال کلیدی + لوپ",
      subtitle: "واقعاً مهربونی… یا از نبودنش می‌ترسی؟",
      voText: "یه لحظه وایسا و روراست بگو: اگه امروز هیچ‌کس ازت کمک نخواد، بازم خودتو کافی می‌بینی؟ یا دقیقاً همین ترسه که…",
      emotion: "insight",
      intensity: 6,
      sfx: "warm_chime_resolve",
      visualSymbol: "unlocked_gate",
    },
  ],
};
