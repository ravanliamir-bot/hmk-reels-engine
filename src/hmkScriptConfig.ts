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
  topic: "لاو بامبینگ و تغییر ناگهانی رفتار",
  checklistHeader: "سه نشونه لاو بامبینگ:",
  rescuerQuestion: "اون واقعا عاشق تو شد یا فقط می‌خواست زود به دستت بیاره؟",
  durationSec: 44,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "tehrani-colloquial-syntactic-loop",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 8,
      title: "وقتی یهو همه‌چیز زیادی خوبه",
      subtitle: "هفته اول رویا، هفته بعد غریبه",
      voText: "کسی که هفته اول بهت می‌گه کل عمرم منتظر تو بودم، عاشق نشده. داره با سرعت ازت اعتبار می‌گیره که زود وابسته‌ت کنه.",
      emotion: "anxiety",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "spark",
      voiceDirection: "calm knowing Tehran Persian, subtle pause before the turn",
    },
    {
      id: "sign1",
      startSec: 8,
      endSec: 17,
      title: "نشونه اول",
      subtitle: "توجه افراطی و بی‌وقفه",
      voText: "از صبح تا شب پیام می‌ده، تعریف‌های سنگین می‌کنه و برنامه آینده می‌چینه، قبل از اینکه حتی اخلاق واقعیت رو بشناسه.",
      emotion: "anxiety",
      intensity: 0.85,
      sfx: "whoosh",
      visualSymbol: "battery_drain",
      voiceDirection: "warm grounded pace with gentle warning",
    },
    {
      id: "sign2",
      startSec: 17,
      endSec: 26,
      title: "نشونه دوم",
      subtitle: "حس بد وقتی یکم فاصله می‌گیری",
      voText: "کافیه یه شب بگی خسته‌م یا دیر جواب بدی، یهو قیافه می‌گیره یا ناراحت می‌شه تا خودت رو موظف بدونی دائم بهش اطمینان بدی.",
      emotion: "anger",
      intensity: 0.84,
      sfx: "impact",
      visualSymbol: "anchor",
      voiceDirection: "steady analytical cadence, firm articulation",
    },
    {
      id: "sign3",
      startSec: 26,
      endSec: 35,
      title: "نشونه سوم",
      subtitle: "سقوط ناگهانی بعد از مطمئن شدن",
      voText: "تا حس کرد دلت قرص شده، اون آدم گرم یهو غیب می‌شه. تو می‌مونی و شکایت می‌کنی که چی شد، ولی انگار هیچ‌وقت اون نبوده.",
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
      subtitle: "عشق واقعی عجله نداره",
      voText: "اون واقعا عاشق تو شد یا فقط می‌خواست زود به دستت بیاره؟ کلمه «هشدار» رو کامنت کن تا چک‌لیست رو برات بفرستم، چون یادت باشه که",
      emotion: "insight",
      intensity: 0.95,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "soft liberating clarity, stop mid-clause smoothly for seamless loop",
    },
  ],
};
