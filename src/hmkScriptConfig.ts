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
  topic: "ترس از پیام دادن",
  checklistHeader: "وقتی می‌ترسی آویزون باشی:",
  rescuerQuestion: "تو هم پیامتو می‌نویسی و پاک می‌کنی؟ آره یا نه؟",
  durationSec: 33,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "tehrani-short-hook-anti-skip-loop",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 4,
      title: "پیامو می‌نویسی و پاک می‌کنی",
      subtitle: "نکنه آویزون به نظر برسم؟",
      voText: "ده بار پیامو می‌نویسی و پاک می‌کنی که نکنه آویزون باشی؟",
      emotion: "anxiety",
      intensity: 0.94,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "intimate knowing Tehrani tone, zero dead air, instant hook punch",
    },
    {
      id: "sign1",
      startSec: 4,
      endSec: 11,
      title: "ساعت می‌گیری برای جواب",
      subtitle: "تأخیر عمدی از ترس",
      voText: "گوشیو می‌ذاری زمین و صبر می‌کنی دو ساعت بگذره، فقط برای این‌که طرف فکر نکنه منتظرش بودی.",
      emotion: "calm",
      intensity: 0.80,
      sfx: "whoosh",
      visualSymbol: "battery_drain",
      voiceDirection: "calm ironic clarity, slight smile on do saat begzare",
    },
    {
      id: "sign2",
      startSec: 11,
      endSec: 19,
      title: "دلت می‌خواد ولی سرد میشی",
      subtitle: "جنگ غرور و دلتنگی",
      voText: "تو دلت پر از دلتنگیه، ولی یه استیکر خشک می‌فرستی تا مبادا بفهمه چقدر برات مهمه.",
      emotion: "depression",
      intensity: 0.88,
      sfx: "tick",
      visualSymbol: "shield",
      voiceDirection: "soft emotional contrast between deltangi and sticker khoshk",
    },
    {
      id: "sign3",
      startSec: 19,
      endSec: 26,
      title: "صمیمیت واقعی بازی نیست",
      subtitle: "کسی که بخواد، نمی‌ترسه",
      voText: "آدمی که واقعا تو رو بخواد از گرم بودن تو فرار نمی‌کنه، اتفاقا کنار همین صداقت آروم می‌گیره.",
      emotion: "acceptance",
      intensity: 0.84,
      sfx: "impact",
      visualSymbol: "anchor",
      voiceDirection: "warm steady reassurance, grounded pacing",
    },
    {
      id: "reframe",
      startSec: 26,
      endSec: 33,
      title: "تو هم پاکش می‌کنی؟",
      subtitle: "آره یا نه بنویس",
      voText: "تو هم پاکش می‌کنی؟ تو کامنت بنویس آره یا نه. ولی اگه هنوز",
      emotion: "insight",
      intensity: 0.94,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "friendly direct binary comment CTA, seamless loop into hook",
    },
  ],
};
