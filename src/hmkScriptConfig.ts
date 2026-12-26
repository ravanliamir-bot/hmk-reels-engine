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
  topic: "وقتی دلت شکسته و می‌گی «مهم نیست»، واقعن تو دلت چی می‌گذره؟",
  checklistHeader: "پشتِ جمله مهم نیست:",
  rescuerQuestion: "تو هم این تجربه رو داشتی؟ وقتی می‌گی مهم نیست، تو دلت چه حسیه؟",
  durationSec: 30,
  voicePipeline: "gemini-tts-fenrir-f0-gated-no-rvc",
  writingStyle: "tehrani-suppressed-anger-boundary-script-beat4-broken-loop-open-cta",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 5,
      title: "وقتی می‌گی «مهم نیست»…",
      subtitle: "خشم سرکوب‌شده",
      voText: "لبخند می‌زنی و می‌گی مهم نیست، ولی شب که می‌شه هنوز همون حرف تو سرت می‌چرخه؟",
      directedVoText: "[calm, knowing] لبخند می‌زنی و می‌گی مهم نیست، [soft, heavy empathy] ولی شب که می‌شه هنوز همون حرف تو سرت می‌چرخه؟",
      emotion: "anger",
      intensity: 0.90,
      sfx: "impact",
      visualSymbol: "battery_drain",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "sign1",
      startSec: 5,
      endSec: 11,
      title: "این آرامش نیست؛ خشمِ پنهانه",
      subtitle: "ترس از ناراحت شدن طرف",
      voText: "اسمش گذشت نیست؛ یاد گرفتی از ترس اینکه رابطه خراب نشه، ناراحتیت رو قورت بدی.",
      directedVoText: "[firm, clear] اسمش گذشت نیست؛ [quiet, honest tension] یاد گرفتی از ترس اینکه رابطه خراب نشه، ناراحتیت رو قورت بدی.",
      emotion: "depression",
      intensity: 0.85,
      sfx: "whoosh",
      visualSymbol: "anchor",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "sign2",
      startSec: 11,
      endSec: 17,
      title: "وقتی جمع می‌شه، سرد می‌شی",
      subtitle: "هزینه سکوت",
      voText: "اما هر بار که می‌گی مهم نیست، یه تکه از خودتو عقب می‌زنی و یهو نسبت بهش سرد می‌شی.",
      directedVoText: "[steady, direct] اما هر بار که می‌گی مهم نیست، [lower, reflective honesty] یه تکه از خودتو عقب می‌زنی و یهو نسبت بهش سرد می‌شی.",
      emotion: "anxiety",
      intensity: 0.84,
      sfx: "pulse",
      visualSymbol: "shield",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "sign3",
      startSec: 17,
      endSec: 24,
      title: "یه جمله آماده برای مرزبندی",
      subtitle: "به‌جای قورت دادن ناراحتی",
      voText: "دفعه بعد می‌تونی آروم بگی: نمی‌خوام دعوا کنم، ولی اون حرف واقعا ناراحتم کرد و برام مهمه.",
      directedVoText: "[warm, grounded] دفعه بعد می‌تونی آروم بگی: [clear, firm kindness] نمی‌خوام دعوا کنم، ولی اون حرف واقعا ناراحتم کرد و برام مهمه.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
    {
      id: "reframe",
      startSec: 24,
      endSec: 30,
      title: "تو هم این تجربه رو داشتی؟",
      subtitle: "حستو تو کامنت بنویس",
      voText: "تو هم این تجربه رو داشتی؟ تو کامنت برام بنویس اون لحظه چه حسی داشتی. راستی، یادته وقتی",
      directedVoText: "[gentle, open invitation] تو هم این تجربه رو داشتی؟ تو کامنت برام بنویس اون لحظه چه حسی داشتی. [light, natural bridge] راستی، یادته وقتی",
      emotion: "insight",
      intensity: 0.92,
      sfx: "soft_pop",
      visualSymbol: "spark",
      voiceDirection: "same steady adult male Tehran voice with subtle mid-sentence shift",
    },
  ],
};
