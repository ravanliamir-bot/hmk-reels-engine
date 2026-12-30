# IG Anti-Skip Hook & Retention Playbook

High-retention opener rules for `hmk-auto-keyword-to-trial.yml` (Instagram Reels & YouTube Shorts via Remotion/Chromium + Google TTS `Fenrir`, zero RVC, zero Pillow/PIL).

## 1. First 1.5 Seconds — Pattern Interrupt Rules
- **0.2s black-frame flash / immediate cut:** Start in medias res with motion on frame 0 — zero slow fade-ins.
- **Zero dead lead silence:** Trim leading silence before the first consonant so voiceover hits immediately.
- **Concrete visual object anchor:** Place one sharp, recognizable metaphor/object in beat 1 before revealing the psychological takeaway.
- **Bold short first-line text:** Keep the cover/hook headline to **<= 7 Persian words** in `Vazirmatn` so it reads at a glance on mobile.
- **Staging lock:** Keep `HmkActorRigV2` intact (`left=140`, `top=233`, `scale=0.78`) and HUD/badges above `y=560`.

## 2. High-Contrast Thumb-Stopping Palettes (`src/hmkThemeConfig.ts`)
Rotate across all 6 editorial palettes to reduce feed fatigue and pass `scripts/anti_duplicate_hash.py`:
- `obsidian_amber` (`#0B0D12` bg / `#F59E0B` amber / `#F5F2EB` bone ivory)
- `oxblood_ivory` (`#2A0E14` bg / `#E5B887` sand / `#F4EDE4` electric ivory)
- `emerald_coral` (`#0F2421` bg / `#E06D53` coral-terracotta / `#F5F2EB` ivory)
- Baselines: `dark_editorial`, `crisp_ivory`, `warm_terracotta`

## 3. Curiosity-Gap & Contrast Hook Templates (Zero AI Clichés)
- **Known-tale opener:** «یادته شعر [قصه] رو؟»
- **Concrete-scene opener:** «همین که [اتفاق روزمره]...»
- **Direct tension question:** «چرا وقتایی که [رفتار]، بیشتر [نتیجه ناخواسته]؟»
- **Cost/trade-off opener:** «وقتی [کار خوب ظاهری]، کمر خودت می‌شکنه.»

## 4. Hard Voiceover Guardrails (IG/YT)
- **Zero tanvin (`U+064B`)** in Instagram voiceovers (write natural spoken Tehrani Persian).
- **Banned AI clichés:** never use «فلانی X نبود، Y بود» or «واقعیت اینه که…».
- Keep clinical terms (e.g. ISTDP concepts) in captions, not spoken VO hooks.
- Always render Persian text inside **Remotion/Chromium** (`dir="rtl"`, `Vazirmatn`), never Pillow/PIL.
