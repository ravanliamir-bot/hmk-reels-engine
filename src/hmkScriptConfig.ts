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
  topic: "محبت قطره چکانی در رابطه",
  checklistHeader: "نشونه های تروما باندینگ:",
  rescuerQuestion: "تو واقعا عاشقشی یا منتظر همون یه روز خوب قدیمی هستی؟",
  durationSec: 45,
  voicePipeline: "Gemini TTS Fenrir (stable locked prompt, NO RVC, آ kept) -> Persian SequenceMatcher align -> 3-layer SFX + ducked BGM -> -14 LUFS",
  writingStyle: "abuse_campaign_04_trauma_bonding: pure spoken Tehran Persian, zero homographs, syntactic seamless loop, zero diacritics except آ",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 9,
      title: "محبت قطره چکانی",
      subtitle: "عشقت نیست؛ مغزت معتاد شده",
      voText: "دلت براش تنگ نشده؛ مغزت فقط دنبال همون یه ذره آرامشیه که بعد از سه روز سردی بهت می ده!",
      emotion: "anger",
      intensity: 8,
      sfx: "tension_riser",
      visualSymbol: "spark",
      voiceDirection: "crisp Tehran Persian, dry sharp irony",
    },
    {
      id: "sign1",
      startSec: 9,
      endSec: 18,
      title: "سرد و گرم ناگهانی",
      subtitle: "یه روز بهشت، سه روز سکوت",
      voText: "سه روز کامل با یه جواب خشک یا سکوت سنگین عذابت می ده، بعد یهو یه پیام گرم می فرسته و کل هفته تو رو می خره.",
      emotion: "despair",
      intensity: 8,
      sfx: "tick_reveal",
      visualSymbol: "battery_drain",
      voiceDirection: "clear blunt honesty, steady pace",
    },
    {
      id: "sign2",
      startSec: 18,
      endSec: 28,
      title: "توهم روز اول",
      subtitle: "فکر می کنی شاید درست شه",
      voText: "درست لحظه ای که می خوای تمومش کنی، یه لبخند کوچک می بینی و مغزت سریع همه بدی هاشو می شوره و می گه دیدی عوض شد؟",
      emotion: "anxiety",
      intensity: 9,
      sfx: "heartbeat_low",
      visualSymbol: "bandage",
      voiceDirection: "warm calm seriousness, steady pace",
    },
    {
      id: "sign3",
      startSec: 28,
      endSec: 38,
      title: "ترازوی واقعیت",
      subtitle: "یه لحظه خوبو با یه ماه درد بسنج",
      voText: "یه بار یه پیام خوبشو جدا نبین؛ فقط روی کاغذ بنویس توی سی روز گذشته چند شبش با آرامش خوابیدی و چند شبش با استرس.",
      emotion: "calm",
      intensity: 6,
      sfx: "warm_chime_resolve",
      visualSymbol: "anchor",
      voiceDirection: "steady calm firmness",
    },
    {
      id: "reframe",
      startSec: 38,
      endSec: 45,
      title: "روراست بگو",
      subtitle: "همه چیو بذاری کنار...",
      voText: "راستشو بگو؛ اگه همون یه ذره محبت گاه به گاهو برداری، دیگه واقعا",
      emotion: "insight",
      intensity: 6,
      sfx: "warm_chime_resolve",
      visualSymbol: "unlocked_gate",
      voiceDirection: "natural mid-sentence trail into Beat 1",
    },
  ],
};
