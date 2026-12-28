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
  topic: "بعد از یه شب خوب،\nچرا یهو سرد می‌شی؟",
  checklistHeader: "چرخه ترس از صمیمیت:",
  rescuerQuestion: "تو هم بعد از نزدیک شدن، یهو دلت می‌خواد فاصله بگیری؟",
  durationSec: 44,
  voicePipeline: "gemini-tts-fenrir-f0-gated-no-rvc",
  writingStyle: "modern-story-arc-70-90-natural-persian-clinical-istdp",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 8,
      title: "شب عالی، صبح حس خفگی",
      subtitle: "هنوز دیشب یادت نرفته، ولی عقب می‌کشی",
      voText: "دیشب کلی خندیدید و همه‌چی عالی بود؛ ولی صبح به پیام «رسیدم خونه» نگاه می‌کنی و یهو دلت می‌خواد گوشی رو بذاری رو سایلنت.",
      directedVoText: "[calm, sharp curiosity] دیشب کلی خندیدید و همه‌چی عالی بود؛ [soft, honest empathy] ولی صبح به پیام «رسیدم خونه» نگاه می‌کنی و یهو دلت می‌خواد گوشی رو بذاری رو سایلنت.",
      emotion: "anxiety",
      intensity: 0.90,
      sfx: "impact",
      visualSymbol: "battery_drain",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "sign1",
      startSec: 8,
      endSec: 16,
      title: "بی‌حوصلگی نیست؛ زنگ خطره",
      subtitle: "نزدیکی واقعی، سیستم دفاعی رو بیدار می‌کنه",
      voText: "این عقب کشیدن از دوست نداشتن نیست. وقتی یه نفر واقعی نزدیکت می‌شه، مغزت همون گرمی رو با آسیب‌های قدیمی قاطی می‌کنه و سریع آلارم می‌ده.",
      directedVoText: "[firm, clear] این عقب کشیدن از دوست نداشتن نیست. [quiet, warm honesty] وقتی یه نفر واقعی نزدیکت می‌شه، مغزت همون گرمی رو با آسیب‌های قدیمی قاطی می‌کنه و سریع آلارم می‌ده.",
      emotion: "depression",
      intensity: 0.85,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "sign2",
      startSec: 16,
      endSec: 26,
      title: "ظاهرا سردی؛ در واقع ترس از باختن",
      subtitle: "خودت کات می‌کنی که جا نخوری",
      voText: "ظاهرا دنبال بهونه‌ای که بگی به هم نمی‌خوریم؛ ولی در واقع دلت می‌خواد قبل از اینکه اون رهات کنه، خودت فاصله بگیری و خیالت راحت شه.",
      directedVoText: "[steady, direct] ظاهرا دنبال بهونه‌ای که بگی به هم نمی‌خوریم؛ [lower, reflective weight] ولی در واقع دلت می‌خواد قبل از اینکه اون رهات کنه، خودت فاصله بگیری و خیالت راحت شه.",
      emotion: "anger",
      intensity: 0.86,
      sfx: "pulse",
      visualSymbol: "anchor",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "sign3",
      startSec: 26,
      endSec: 36,
      title: "یه جمله ساده به جای غیب شدن",
      subtitle: "روان‌درمانی کوتاه‌مدت فشرده",
      voText: "توی روان‌درمانی کوتاه‌مدت فشرده دقیقا یاد می‌گیری این موج تنش رو تو بدنت بشناسی. به جای سرد شدن، بگو: «یه کم الان شلوغم، شب بهت زنگ می‌زنم.»",
      directedVoText: "[warm, grounded] توی روان‌درمانی کوتاه‌مدت فشرده دقیقا یاد می‌گیری این موج تنش رو تو بدنت بشناسی. [clear, calm confidence] به جای سرد شدن، بگو: «یه کم الان شلوغم، شب بهت زنگ می‌زنم.»",
      emotion: "calm",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "reframe",
      startSec: 36,
      endSec: 44,
      title: "گره بعدی: چرا این الگو تکرار می‌شه؟",
      subtitle: "فالو کن تا بعدی رو از دست ندی",
      voText: "ویدیوی بعدی می‌ریم سراغ سوال اصلی: چرا حتی وقتی طرف آدم آروم و مطمئنیه، باز هم این حس فرار سراغت میاد؟ فالو کن که از دستش ندی.",
      directedVoText: "[gentle, open invitation] ویدیوی بعدی می‌ریم سراغ سوال اصلی: چرا حتی وقتی طرف آدم آروم و مطمئنیه، باز هم این حس فرار سراغت میاد؟ [light, natural bridge] فالو کن که از دستش ندی.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "soft_pop",
      visualSymbol: "spark",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
  ],
};
