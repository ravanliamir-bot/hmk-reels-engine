import type { HmkVisualSymbol } from "./HmkVisualMetaphor";
import type { HmkEmotionCategory } from "./hmkMotionConfig";

export interface HmkScriptBeat {
  id: "hook" | "sign1" | "sign2" | "sign3" | "reframe";
  startSec: number;
  endSec: number;
  title: string;
  subtitle: string;
  voText: string;
  directedVoText?: string;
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
  topic: "روباه و زاغ: وقتی برای اثبات خودت، چیزی رو که داشتی ول می‌کنی",
  checklistHeader: "وقتی یکی ازت تعریف می‌کنه:",
  rescuerQuestion: "آخرین باری که برای ثابت کردن خودت، یه چیزی رو ول کردی کی بود؟",
  durationSec: 36,
  voicePipeline: "gemini-tts-fenrir-f0-gated-no-rvc",
  writingStyle: "narrative_story-known-tale-natural-persian-no-tanvin",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 8,
      title: "تعریف روباه، تله‌ی اثبات",
      subtitle: "پای درخت نشست و از پر و بال زاغ تعریف کرد",
      voText: "روباه پای درخت نشست و از پر و بال زاغ تعریف کرد؛ بعد گفت اگه صداتم به همین قشنگی بود، هیچ پرنده‌ای به پات نمی‌رسید.",
      directedVoText: "[crisp, engaging storyteller] روباه پای درخت نشست و از پر و بال زاغ تعریف کرد؛ بعد گفت اگه صداتم به همین قشنگی بود، هیچ پرنده‌ای به پات نمی‌رسید.",
      emotion: "anxiety",
      intensity: 0.90,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "steady adult male Tehran storyteller voice, crisp opener",
    },
    {
      id: "sign1",
      startSec: 8,
      endSec: 17,
      title: "دهن باز شد، پنیر افتاد",
      subtitle: "خواست نشون بده صداشم خوبه",
      voText: "زاغ خواست نشون بده صداشم خوبه؛ دهنش رو باز کرد یه قارقار کنه که پنیر از دهنش افتاد و روباه برداشت و رفت.",
      directedVoText: "[steady, crisp drop] زاغ خواست نشون بده صداشم خوبه؛ دهنش رو باز کرد یه قارقار کنه که پنیر از دهنش افتاد و روباه برداشت و رفت.",
      emotion: "depression",
      intensity: 0.88,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "steady adult male Tehran voice with clean drop on falling cheese",
    },
    {
      id: "sign2",
      startSec: 17,
      endSec: 30,
      title: "هول شدن برای ثابت کردن خودمون",
      subtitle: "همون‌جا چیزی رو که داشتیم از دست می‌دیم",
      voText: "تو مدرسه یاد گرفتیم این شعر درباره ساده‌دلی زاغه. ولی اگه دقت کنی، خیلی از ما وقتی یکی ازمون تعریف می‌کنه، هول می‌شیم خودمون رو ثابت کنیم؛ همون‌جا هم چیزی رو که داشتیم از دست می‌دیم.",
      directedVoText: "[reflective, warm curiosity] تو مدرسه یاد گرفتیم این شعر درباره ساده‌دلی زاغه. [clear, grounded insight] ولی اگه دقت کنی، خیلی از ما وقتی یکی ازمون تعریف می‌کنه، هول می‌شیم خودمون رو ثابت کنیم؛ همون‌جا هم چیزی رو که داشتیم از دست می‌دیم.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "pulse",
      visualSymbol: "battery_drain",
      voiceDirection: "steady adult male Tehran voice with reflective mid-sentence pivot",
    },
    {
      id: "reframe",
      startSec: 30,
      endSec: 36,
      title: "سوال اصلی",
      subtitle: "برای ثابت کردن خودت، چی رو ول کردی؟",
      voText: "آخرین باری که برای ثابت کردن خودت، یه چیزی رو ول کردی کی بود؟",
      directedVoText: "[quiet, lingering question] آخرین باری که برای ثابت کردن خودت، یه چیزی رو ول کردی کی بود؟",
      emotion: "calm",
      intensity: 0.84,
      sfx: "chime",
      visualSymbol: "anchor",
      voiceDirection: "calm lingering close",
    },
  ],
};
