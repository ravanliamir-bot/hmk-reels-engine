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
  topic: "لاوبامبینگ و گوست",
  checklistHeader: "لاوبامبینگ و گوست:",
  rescuerQuestion: "دلت برای خودش تنگ شده یا برای اون دو هفته؟",
  durationSec: 46,
  voicePipeline: "Gemini TTS Fenrir (stable locked prompt, NO RVC, آ kept) -> Whisper clean align -> 3-layer SFX + ducked BGM -> -14 LUFS",
  writingStyle: "sarcastic_tehrani_syntactic_loop: pure spoken Tehran Persian, zero English calques, syntactic sentence-continuation loop, zero diacritics except آ",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 9,
      title: "غیب شدن",
      subtitle: "نکنه یه حرف بدی زدم؟",
      voText: "انگار از دل آسمون و بهشت افتادی تو دامنش! بعد یهو یه جوری غیبش زد که نشستی خودتو زیر و رو کردی نکنه یه حرف بدی زدم.",
      emotion: "anger",
      intensity: 8,
      sfx: "tension_riser",
      visualSymbol: "spark",
      voiceDirection: "crisp Tehran Persian, light dry irony",
    },
    {
      id: "sign1",
      startSec: 9,
      endSec: 18,
      title: "شروع تند",
      subtitle: "تا دستت گرم شد کشید کنار",
      voText: "ولی میدونی مسخره ترین جاش کجاست؟ تو هیچ کار بدی نکردی. اون از همون روز اول انقدر تند اومد جلو که زود بهش عادت کنی؛ تا دستت بهش گرم شد، کشید کنار و تو موندی با یه عالمه سوال بی جواب.",
      emotion: "despair",
      intensity: 8,
      sfx: "tick_reveal",
      visualSymbol: "battery_drain",
      voiceDirection: "crisp knowing honesty, steady pace",
    },
    {
      id: "sign2",
      startSec: 18,
      endSec: 28,
      title: "قفلی رو گوشیت",
      subtitle: "منتظر یه پیام سه کلمه ای",
      voText: "الان هم دلتنگ خود اون آدم نشدی؛ دلتنگ همون دو هفته ای که حالت خوب بود. برای همینه هی گوشیتو چک می کنی و منتظر یه پیام سه کلمه ای هستی تا دوباره بشی همون آدم اول.",
      emotion: "anxiety",
      intensity: 9,
      sfx: "heartbeat_low",
      visualSymbol: "bandage",
      voiceDirection: "warm blunt clarity, steady pace",
    },
    {
      id: "sign3",
      startSec: 28,
      endSec: 38,
      title: "جواب همینه",
      subtitle: "دیگه پیگیری نکن",
      voText: "یه چیزو بذار رو میز: آدمی که بدون یه کلمه خداحافظی میره، جواب تمام سوال هاتو داده. دیگه پیگیری نکن؛ جوابشو گرفتی، فقط خوشت نمیاد قبولش کنی.",
      emotion: "calm",
      intensity: 6,
      sfx: "warm_chime_resolve",
      visualSymbol: "anchor",
      voiceDirection: "steady calm firmness",
    },
    {
      id: "reframe",
      startSec: 38,
      endSec: 46,
      title: "راستشو بگو",
      subtitle: "یادت نرفته دو هفته اول...",
      voText: "راستشو بگو؛ دلت برای خودش تنگ شده، یا هنوز یادت نرفته دو هفته اول جوری دورت گشت که",
      emotion: "insight",
      intensity: 6,
      sfx: "warm_chime_resolve",
      visualSymbol: "unlocked_gate",
      voiceDirection: "natural mid-sentence trail into Beat 1",
    },
  ],
};
