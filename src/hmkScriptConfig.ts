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
  topic: "معذرت‌خواهیِ بی‌جا",
  checklistHeader: "سه نشونه معذرت‌خواهی از روی ترس:",
  rescuerQuestion: "الان واقعاً اشتباهی کردی یا فقط می‌ترسی طرف ناراحت شه؟",
  durationSec: 42,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "tehrani-raw-sarcastic-loop",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 7,
      title: "باز تو معذرت خواستی؟",
      subtitle: "تقصیر اون بود، ببخشید از تو",
      voText: "طرف خودش تقصیر داره، باز تو میگی ببخشید؟ انگار اگه نگی، آسمون میاد زمین.",
      emotion: "anxiety",
      intensity: 0.9,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "warm slightly sarcastic Tehrani friend tone, sharp crisp opening",
    },
    {
      id: "sign1",
      startSec: 7,
      endSec: 15,
      title: "نشونه اول",
      subtitle: "سه تا ببخشید قبل از یه نظر ساده",
      voText: "اولین نشونه‌ش همین جمله‌های ریزه. یه نظر ساده میدی، قبلش سه تا ببخشید می‌چسبونی بهش که مبادا کسی اخم کنه.",
      emotion: "calm",
      intensity: 0.78,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "steady warm observant tone, everyday relatable cadence",
    },
    {
      id: "sign2",
      startSec: 15,
      endSec: 24,
      title: "نشونه دوم",
      subtitle: "ترس قدیمی پشت ادب اضافه",
      voText: "ولی پشت این ادب اضافه، یه ترس قدیمیه. بدنت یاد گرفته هر جا هوا سنگین شد، سریع بگه تقصیر منه که فقط دعوا نشه.",
      emotion: "anger",
      intensity: 0.86,
      sfx: "impact",
      visualSymbol: "battery_drain",
      voiceDirection: "grounded empathetic intensity, slight pause before badanet yad gerefte",
    },
    {
      id: "sign3",
      startSec: 24,
      endSec: 33,
      title: "نشونه سوم",
      subtitle: "وقتی حقتو پای معذرت‌خواهی می‌بازی",
      voText: "مشکل اینجاست کم‌کم حق خودتو یادت میره. حتی وقتی دلت شکسته، بازم داری از طرف معذرت می‌خوای که چرا ناراحت شدی.",
      emotion: "depression",
      intensity: 0.82,
      sfx: "impact",
      visualSymbol: "bandage",
      voiceDirection: "gentle honest tone, quiet emotional weight",
    },
    {
      id: "reframe",
      startSec: 33,
      endSec: 42,
      title: "دو ثانیه مکث کن",
      subtitle: "واقعاً کاری کردی یا فقط عادته؟",
      voText: "یه بار امتحان کن: قبل از اینکه باز بگی ببخشید، دو ثانیه سکوت کن و ببین واقعاً کاری کردی یا نه. اگه نکرده بودی، یه سوال از خودت بپرس:",
      emotion: "insight",
      intensity: 0.94,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "soft liberating clarity, smooth rising ending for seamless loop back to hook",
    },
  ],
};
