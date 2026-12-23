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
  topic: "خستگی از فهمیدن",
  checklistHeader: "خستگی از فهمیدن:",
  rescuerQuestion: "انقدر کوتاه اومدی که دیگه حتی نمی ترسه از دستت بده؟",
  durationSec: 46,
  voicePipeline: "Gemini TTS Fenrir (native per-beat acting, NO RVC, آ kept) -> 3-layer SFX + ducked BGM -> -14 LUFS",
  writingStyle: "sarcastic_tehrani_reversal: pure spoken Tehran Persian, zero English calques, aggressive need hook + clear reversal, zero diacritics except آ",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 8,
      title: "آدم خوب",
      subtitle: "دیگه لازم نیست براش زحمت بکشن",
      voText: "ایول، چقدر خوب و با درک بودی! همه چی رو فهمیدی، همه چی رو ماست مالی کردی... تهش چی شد؟ شدی همونی که مطمئنن هیچ جا نمی ره، پس دیگه لازم نیست براش زحمت بکشن.",
      emotion: "anger",
      intensity: 7,
      sfx: "tension_riser",
      visualSymbol: "spark",
      voiceDirection: "dry knowing Tehrani sarcasm and soft mocking smile on ایول چقدر خوب و با درک بودی, half-second pause, cold flat drag on ماست مالی کردی, sudden blunt drop on پس دیگه لازم نیست براش زحمت بکشن",
    },
    {
      id: "sign1",
      startSec: 8,
      endSec: 17,
      title: "معکوس ماجرا",
      subtitle: "دیگه حتی نمی ترسه از دستت بده",
      voText: "فکر می کنی با کوتاه اومدن رابطه رو نگه داشتی؟ برعکس؛ بهش یاد دادی که حتی اگه بد با تو تا کنه، تهش خودت میای و اوضاع رو جمع می کنی. دیگه حتی نمی ترسه از دستت بده.",
      emotion: "despair",
      intensity: 8,
      sfx: "tick_reveal",
      visualSymbol: "battery_drain",
      voiceDirection: "biting fast question, crisp pause right after برعکس, lower voice with cold bitter weight on دیگه حتی نمی ترسه از دستت بده",
    },
    {
      id: "sign2",
      startSec: 17,
      endSec: 27,
      title: "ارزون فروختن",
      subtitle: "وقت و دلتو ریختی پای این آدم",
      voText: "یه شب می بینی کنارشی ولی حوصله ت از خودت هم سر رفته؛ نه حال دعوا داری، نه دل حرف زدن. فقط ته دلت می سوزی که چقدر ارزون وقت و دلتو ریختی پای این آدم.",
      emotion: "anger",
      intensity: 9,
      sfx: "heartbeat_low",
      visualSymbol: "bandage",
      voiceDirection: "tired close-mic intimacy, zero shouting, suppressed bitter ache on چقدر ارزون وقت و دلتو ریختی پای این آدم",
    },
    {
      id: "sign3",
      startSec: 27,
      endSec: 37,
      title: "سنگینی سکوت",
      subtitle: "اگه با یه جمله بره، مال تو نبوده",
      voText: "بذار یه بار جای اینکه عیبی نداره بگی، همون لحظه صاف بگی: این رفتارت برام سنگین بود. اگه می ترسی با همین یه جمله بره، یعنی از اول هم مال تو نبوده.",
      emotion: "calm",
      intensity: 6,
      sfx: "warm_chime_resolve",
      visualSymbol: "anchor",
      voiceDirection: "calm cutting bluntness, brief steady pause before اگه می ترسی با همین یه جمله بره, warm firm closure",
    },
    {
      id: "reframe",
      startSec: 37,
      endSec: 46,
      title: "روراست بگو",
      subtitle: "آروم بودی یا از تنهایی ترسیدی؟",
      voText: "حالا روراست بگو، تو این رابطه واقعا آروم بودی، یا انقدر از تنها شدن ترسیدی که هی به خودت گفتی...",
      emotion: "insight",
      intensity: 6,
      sfx: "warm_chime_resolve",
      visualSymbol: "unlocked_gate",
      voiceDirection: "warm subtle irony on واقعا آروم بودی, soft trailing pause on ellipsis looping cleanly into ایول چقدر خوب و با درک بودی",
    },
  ],
};
