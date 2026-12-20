# AGENT HANDOFF NOTE — HMK Reels Engine V4.2 (`ravanliamir-bot/hmk-reels-engine`)

Updated: 2026-12-20

## 1. Non-Negotiable Production Rules
- **Brand:** `حمید کتابفروش | hamidhmk.ir`
- **Voiceover Chain:** `Gemini TTS Iapetus (fa-IR, zero diacritics, natural Tehrani Persian)` -> **`RVC HMK_v3`**. NEVER publish raw un-cloned `Iapetus` and NEVER use Fish Audio.
- **Audio Target:** `-14.0 ± 1.0 LUFS`, `tempo=1.10`, subtle SFX (`sub-tick`, `whoosh`, `sub-thud`, `-24dB` tick).
- **Duration:** `32–42s` (fail-closed if `> 50s`).
- **Layout:** Characters MUST stay in the **vertical center stage** (`alignItems: "center"` in `src/v4/StoryTemplateV4.tsx`, `transformOrigin: "50% 50%"`). Bottom safe zone `>= 240–270px` (`bottom: 270`, `subtitleBottom: 296`).
- **Visual Style:** `grain` (`opacity: 0.04`) + soft radial vignette + `HMK_V4_PALETTE`. **Mute-first glassmorphic chart/diagram/shape popups** so the message is understood without audio or subtitles. No raw emojis.
- **Sync:** Captions & popups MUST sync to real audio timestamps (word/phrase boundaries), not hardcoded static frames.
- **Banned Labels:** `تحلیل سولو`, `Solo`, `قطب‌نمای روان`, `راوی`, `صدای راوی`, `bridgeBackFa`.
- **CTA:** `فالو کن + مقاله کامل: hamidhmk.ir`
- **Publishing:** Upload binary MP4 to **Google Drive** (`anyoneWithLink` -> `drive.usercontent.google.com`), then publish as **Instagram Trial Reel** (`trial_params: {"graduation_strategy": "MANUAL"}`) via **Composio** (`instagram_matta-rubbed`).

## 2. Current Verified Code State
- Commit `7190f65` (remote `main`): clean `.github/workflows/hmk-v4-gemini-trial.yml` (removed broken `IG_ACCESS_TOKEN` step).
- Commit `218f4a1` (local `main`, `TSC_OK`): center-stage characters, `grain` (`0.04`) + soft vignette, updated `motionTokens.ts` safe zone (`bottom: 270`, `subtitleBottom: 296`).

## 3. Queued 10 V4 Trial Keywords (`queue/keywords.json`)
1. `hyper-vigilance` (گوش‌به‌زنگی عاطفی) — «از لحنِ «سلام»ش می‌فهمی دعوا در راهه»
2. `emotional-burnout` (خستگی از فهمیدن) — «همیشه تو کوتاه اومدی، واسه همین دیگه هیچی حس نمی‌کنی»
3. `breadcrumbing-vs-busy` (شلوغه یا بی‌تفاوت؟) — «آدمِ شلوغ وقتش کمه، نه حوصله‌ی تو»
4. `over-apologizing` (معذرت‌خواهیِ بی‌جا) — «تقصیرِ اون بوده، ولی باز تو داری معذرت می‌خوای»
5. `moving-the-goalposts` (عوض‌کردنِ معیار) — «هرچی بهتر می‌شی، باز یه ایراد تازه پیدا می‌کنه»
6. `darvo` (جا‌به‌جاییِ شاکی و متهم) — «دردِ خودت رو گفتی، آخرش باید دلداریش می‌دادی»
7. `reactive-abuse` (انفجارِ بعد از صبوری) — «آن‌قدر تحت فشارت می‌ذاره تا داد بزنی، بعد می‌گه تو عصبی‌ای»
8. `weaponized-incompetence` (نابلدیِ عمدی) — «بلد نیست، یا فقط می‌دونه تو آخرش انجامش می‌دی؟»
9. `intermittent-affection` (مهربانیِ گاه‌به‌گاه) — «یه روز عاشقانه‌ست، یه روز غریبه؛ همینه که قفلت می‌کنه»
10. `resentment-buildup` (خشمِ انباشته‌شده) — «سرِ یه لیوان آب منفجر نشدی؛ سرِ یک سال سکوت بود»

## 4. Clean RVC `HMK_v3` Anti-Noise / Anti-Choppy Settings
- Model source (Google Drive backup): `https://drive.google.com/file/d/1FHHDHlw0abXe_4yKUd2GHPl35FCNmBY0/view?usp=drivesdk` (`HMK_v3_model.zip`, 77 MB)
- GitHub Release tag: `voice-models` on `ravanliamir-bot/hmk-reels-engine` (`scripts/bootstrap_rvc.sh`)
- Recommended clean inference params:
  - `f0method`: `rmvpe` (prevents choppy pitch breaks)
  - `index_rate`: `0.65–0.75` (natural tone without metallic/robotic noise)
  - `filter_radius`: `3` (smooths rapid F0 jitter)
  - `protect`: `0.33` (protects Persian voiceless consonants from clipping)
  - Pre-filter: `highpass=f=75,lowpass=f=14500` (clean input, no DC hum/hiss)
  - Final master: `loudnorm=I=-14.0:TP=-1.0:LRA=9`, `tempo=1.10`

## 5. Locked Visual Style: #2 Minimal Editorial
- Canvas: warm paper `#F9F5EE -> #F1E9DC` with subtle dot grid (`rgba(21,24,30,0.065)`) and `0.035` ink grain.
- Ink & Accents: `#15181E` charcoal ink, coral `#E85D4A` / `#B93829` tension accent, teal `#0D9488` calm accent.
- Glassmorphic Popups: frosted light cards (`rgba(255,252,247,0.90)`) with high-contrast mute-first SVG diagrams/bars.
- Rule: Rewrite in place, zero duplicate leftover files, verify surrounding imports/types after every edit.
