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
  topic: "برگشتن بعد از غیب‌شدن و هوورینگ",
  checklistHeader: "سه نشونه هوورینگ:",
  rescuerQuestion: "اون واقعا پشیمون شده یا فقط می‌خواد ببینه هنوز تو مشتشی؟",
  durationSec: 44,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "tehrani-colloquial-syntactic-loop",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 8,
      title: "وقتی بعد از ماه‌ها پیداش می‌شه",
      subtitle: "دلتنگی نیست، تست کنترله",
      voText: "آدمی که دو ماه غیبش زد و یهو نصف شب می‌نویسه دلم برات تنگ شده، پشیمون نیست. داره چک می‌کنه که هنوز تو دسترسش هستی یا نه.",
      emotion: "anxiety",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "calm knowing Tehran Persian, crisp pause before last sentence",
    },
    {
      id: "sign1",
      startSec: 8,
      endSec: 17,
      title: "نشونه اول",
      subtitle: "بی‌عذرخواهی، انگار هیچ‌چی نشده",
      voText: "با یه سلام ساده یا ریپلای روی استوریت برمی‌گرده. هیچ توضیحی درباره اون همه بی‌خبری نمی‌ده تا مجبور شه مسئولیت قبول کنه.",
      emotion: "anger",
      intensity: 0.82,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "steady analytical tone, quiet firmness",
    },
    {
      id: "sign2",
      startSec: 17,
      endSec: 26,
      title: "نشونه دوم",
      subtitle: "برگشتن دقیق وقتی داری آروم می‌شی",
      voText: "تا حس می‌کنه حالت بهتر شده و دیگه منتظرش نیستی، دوباره زنگ می‌زنه یا یه خاطره قدیمی می‌فرسته تا دوباره همه‌چیز رو زنده کنه.",
      emotion: "anxiety",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "battery_drain",
      voiceDirection: "warm grounded tone with gentle tension",
    },
    {
      id: "sign3",
      startSec: 26,
      endSec: 35,
      title: "نشونه سوم",
      subtitle: "تکرار همون سناریو بعد از جواب تو",
      voText: "کافیه دوباره گرم جواب بدی و دلت قرص شه؛ دو روز بعد دوباره سرد می‌شه. اگه شکایت کنی، می‌گه خودت داری بیش از حد جدی می‌گیری.",
      emotion: "depression",
      intensity: 0.82,
      sfx: "impact",
      visualSymbol: "bandage",
      voiceDirection: "quiet empathetic tone, clear ending",
    },
    {
      id: "reframe",
      startSec: 35,
      endSec: 44,
      title: "حقیقت ساده",
      subtitle: "جواب‌ندادن هم یه جواب کامله",
      voText: "اون واقعا پشیمون شده یا فقط می‌خواد ببینه هنوز تو مشتشی؟ کلمه «فاصله» رو کامنت کن تا چک‌لیست رو برات بفرستم، چون یادت باشه که",
      emotion: "insight",
      intensity: 0.95,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "soft liberating clarity, stop mid-clause smoothly for seamless loop",
    },
  ],
};
