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
  topic: "لبخند زدی، «اشکال نداره»؛\nتو سرت جدا می‌شدی",
  checklistHeader: "پشت این لبخند آروم چیه:",
  rescuerQuestion: "چرا وقتی ناراحتی، باز هم می‌گی مهم نیست؟",
  durationSec: 36,
  voicePipeline: "gemini-tts-fenrir-f0-gated-no-rvc",
  writingStyle: "modern-story-arc-70-90-sharp-contrast-natural-persian-istdp",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 5,
      title: "لبخند زدی؛ ولی تو سرت خداحافظی",
      subtitle: "«اشکال نداره» بیرون، انفجار داخل",
      voText: "لبخند زدی گفتی «اشکال نداره»؛ ولی تو سرت داشتی جدا می‌شدی.",
      directedVoText: "[sharp, visceral contrast] لبخند زدی گفتی «اشکال نداره»؛ [quiet, heavy drop] ولی تو سرت داشتی جدا می‌شدی.",
      emotion: "anger",
      intensity: 0.92,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "same steady adult male Tehran voice with sharp mid-sentence drop",
    },
    {
      id: "sign1",
      startSec: 5,
      endSec: 13,
      title: "مهربونی نیست؛ خشم بی‌صداست",
      subtitle: "هر بار کوتاه اومدن، یه کم دوری میاره",
      voText: "این مهربونی نیست؛ خشم بی‌صداییه که قورتش دادی. هر بار کوتاه میای که دعوا نشه، یه تیکه از نزدیکیت کم می‌شه.",
      directedVoText: "[firm, direct] این مهربونی نیست؛ خشم بی‌صداییه که قورتش دادی. [calm, honest] هر بار کوتاه میای که دعوا نشه، یه تیکه از نزدیکیت کم می‌شه.",
      emotion: "depression",
      intensity: 0.86,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "same steady adult male Tehran voice with calm clinical clarity",
    },
    {
      id: "sign2",
      startSec: 13,
      endSec: 21,
      title: "ظاهرا آروم؛ در واقع پر از خشم",
      subtitle: "جمع کردن تا لحظه انفجار",
      voText: "ظاهرا داری آروم می‌مونی؛ ولی در واقع داری تو دلت صورت‌حساب جمع می‌کنی تا یه روز سر یه چیز کوچیک بترکی.",
      directedVoText: "[steady, sharp contrast] ظاهرا داری آروم می‌مونی؛ [lower, weighty] ولی در واقع داری تو دلت صورت‌حساب جمع می‌کنی تا یه روز سر یه چیز کوچیک بترکی.",
      emotion: "anxiety",
      intensity: 0.88,
      sfx: "pulse",
      visualSymbol: "battery_drain",
      voiceDirection: "same steady adult male Tehran voice with subtle tension rise",
    },
    {
      id: "sign3",
      startSec: 21,
      endSec: 29,
      title: "یه جمله ساده به جای انفجار",
      subtitle: "روان‌درمانی کوتاه‌مدت فشرده",
      voText: "توی روان‌درمانی کوتاه‌مدت فشرده دقیقا یاد می‌گیری این خشم رو تو بدنت بشناسی. این بار فقط بگو: «الان ناراحت شدم، بعدا حرف می‌زنیم.»",
      directedVoText: "[warm, grounded] توی روان‌درمانی کوتاه‌مدت فشرده دقیقا یاد می‌گیری این خشم رو تو بدنت بشناسی. [clear, calm confidence] این بار فقط بگو: «الان ناراحت شدم، بعدا حرف می‌زنیم.»",
      emotion: "calm",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "same steady adult male Tehran voice with calm grounded pacing",
    },
    {
      id: "reframe",
      startSec: 29,
      endSec: 36,
      title: "ویدیوی بعدی: وقتی یهو سرد می‌شی",
      subtitle: "فالو کن که از دستش ندی",
      voText: "ویدیوی بعدی می‌ریم سراغ لحظه‌ای که دیگه صبر نمی‌کنی و یهو سرد می‌شی. فالو کن که از دستش ندی.",
      directedVoText: "[gentle, open invitation] ویدیوی بعدی می‌ریم سراغ لحظه‌ای که دیگه صبر نمی‌کنی و یهو سرد می‌شی. [light, crisp close] فالو کن که از دستش ندی.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "soft_pop",
      visualSymbol: "anchor",
      voiceDirection: "same steady adult male Tehran voice with light crisp close",
    },
  ],
};
