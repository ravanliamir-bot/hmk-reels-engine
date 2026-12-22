import base64
import datetime
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

TTS_PROVIDER_LOCK = "gemini-fenrir-native-3layer-fa-IR"
DIACRITICS_RE = re.compile(r"[\u064B-\u0652]")
URL_RE = re.compile(r"https?://\S+|www\.\S+", re.IGNORECASE)

QUEUE_PATH = Path("queue/keywords.json")
SPEC_PATH = Path("out/episode_spec.json")
SCRIPT_TEXT_PATH = Path("out/script_text.txt")
THEME_TS_PATH = Path("src/hmkThemeConfig.ts")
SCRIPT_TS_PATH = Path("src/hmkScriptConfig.ts")
IG_PUBLISH_OUT = Path("out/ig_publish.json")

VALID_EMOTIONS = {"anger", "anxiety", "depression", "despair", "calm", "acceptance", "insight"}
VALID_SYMBOLS = {"battery_drain", "shield", "bandage", "anchor", "spark", "unlocked_gate"}

FORBIDDEN_WORDS = [
    "راوی", "لگو", "لوگو", "قسمت ۱", "قسمت ۲", "قسمت 1", "قسمت 2",
    "تحلیل سولو", "Solo", "نشسته", "صبر کن ببینم",
]

THEME_PRESETS = [
    {
        "name": "obsidian-gold-editorial",
        "bgColor": "#070B14", "glowColor": "#38BDF8", "glowStrength": 18, "vignette": 72,
        "compassShow": True, "compassOp": 28, "compassColor": "#475569",
        "charFill": "#111827", "charStroke": "#E2E8F0", "charStrokeWidth": 2.8,
        "heartColor": "#FBBF24", "heartGlow": 74, "pose": "calm", "charScale": 1.18,
        "clShow": False, "clStyle": "minimal", "spStyle": "gold-edge", "subStyle": "pill",
        "cardAccent": "#FBBF24", "cardAlpha": 36, "spWidth": 650,
    },
    {
        "name": "midnight-indigo-crimson",
        "bgColor": "#0B1020", "glowColor": "#E11D48", "glowStrength": 16, "vignette": 76,
        "compassShow": False, "compassOp": 20, "compassColor": "#64748B",
        "charFill": "#15192B", "charStroke": "#E2E8F0", "charStrokeWidth": 3.0,
        "heartColor": "#F43F5E", "heartGlow": 70, "pose": "open", "charScale": 1.2,
        "clShow": False, "clStyle": "glass", "spStyle": "glass-clean", "subStyle": "clean",
        "cardAccent": "#38BDF8", "cardAlpha": 32, "spWidth": 660,
    },
    {
        "name": "charcoal-copper-amber",
        "bgColor": "#12110E", "glowColor": "#EA580C", "glowStrength": 17, "vignette": 74,
        "compassShow": True, "compassOp": 35, "compassColor": "#78716C",
        "charFill": "#1C1917", "charStroke": "#D6D3D1", "charStrokeWidth": 3.0,
        "heartColor": "#FB923C", "heartGlow": 72, "pose": "guard", "charScale": 1.22,
        "clShow": False, "clStyle": "minimal", "spStyle": "minimal-badge", "subStyle": "clean",
        "cardAccent": "#F59E0B", "cardAlpha": 34, "spWidth": 660,
    },
    {
        "name": "deep-teal-slate",
        "bgColor": "#061519", "glowColor": "#14B8A6", "glowStrength": 19, "vignette": 70,
        "compassShow": True, "compassOp": 24, "compassColor": "#334155",
        "charFill": "#0F1E24", "charStroke": "#CCFBF1", "charStrokeWidth": 2.6,
        "heartColor": "#2DD4BF", "heartGlow": 68, "pose": "shrug", "charScale": 1.16,
        "clShow": False, "clStyle": "solid", "spStyle": "accent-bar", "subStyle": "bar",
        "cardAccent": "#2DD4BF", "cardAlpha": 30, "spWidth": 640,
    },
    {
        "name": "plum-noir-sand",
        "bgColor": "#140D19", "glowColor": "#A855F7", "glowStrength": 15, "vignette": 78,
        "compassShow": False, "compassOp": 18, "compassColor": "#6B7280",
        "charFill": "#1E1626", "charStroke": "#F3E8FF", "charStrokeWidth": 2.8,
        "heartColor": "#E879F9", "heartGlow": 66, "pose": "calm", "charScale": 1.2,
        "clShow": False, "clStyle": "glass", "spStyle": "gold-edge", "subStyle": "pill",
        "cardAccent": "#F5D0FE", "cardAlpha": 30, "spWidth": 655,
    },
]

NARRATIVE_STYLES = [
    ("contrast_story", "داستان کوتاه تضادی: با یک صحنه روزمره واقعی شروع کن که ظاهرش آروم یا عادیه ولی زیرش فشار یا ترس پنهانه. بدون لیست سه نشانه!"),
    ("sensory_confession", "اعتراف حسی و درونی: مستقیم از زبان حس بدنی یا ذهنی مخاطب حرف بزن (مثلا سنگینی سینه، خستگی بی‌دلیل، قفل شدن صدا) و لایه‌لایه بازش کن."),
    ("myth_vs_reality", "باور غلط در برابر واقعیت: یک برچسب رایج که آدم‌ها به خودشون می‌زنن رو به چالش بکش و مکانیزم واقعی روان‌شناختیش رو ساده و زنده نشون بده."),
    ("dialogue_flip", "چرخش دیالوگ درونی: یک جمله تکراری که تو سر آدم می‌چرخه یا تو رابطه‌ها گفته می‌شه رو بیار و معنی پنهان پشتش رو برعکس نشون بده."),
]


def strip_diacritics_keep_alef_madda(text: str) -> str:
    return DIACRITICS_RE.sub("", text).strip()


def sanitize_caption(caption: str) -> str:
    cleaned = URL_RE.sub("", caption or "")
    cleaned = re.sub(r"\n{3,}", "\n\n", cleaned).strip()
    return cleaned


def post_json(url: str, payload: dict, timeout: int = 120) -> dict:
    data = json.dumps(payload).encode("utf-8")
    for attempt in range(4):
        try:
            req = urllib.request.Request(
                url,
                data=data,
                headers={"Content-Type": "application/json"},
                method="POST",
            )
            return json.loads(urllib.request.urlopen(req, timeout=timeout).read().decode("utf-8"))
        except urllib.error.HTTPError as e:
            err_body = ""
            try:
                err_body = e.read().decode("utf-8", errors="ignore")[:300]
            except Exception:
                pass
            print(f"HTTP {e.code} on attempt {attempt + 1}: {err_body}")
            if e.code in (429, 500, 503) and attempt < 3:
                time.sleep(15 * (attempt + 1))
                continue
            raise
        except Exception as e:
            print(f"Request error on attempt {attempt + 1}: {e}")
            if attempt < 3:
                time.sleep(10 * (attempt + 1))
                continue
            raise
    raise RuntimeError("Unreachable")


def post_form(url: str, data: dict, timeout: int = 60) -> dict:
    req = urllib.request.Request(
        url,
        data=urllib.parse.urlencode(data).encode("utf-8"),
        method="POST",
    )
    return json.loads(urllib.request.urlopen(req, timeout=timeout).read().decode("utf-8"))


def ts_str(val: str) -> str:
    return json.dumps(val, ensure_ascii=False)


def write_theme_ts(preset: dict) -> None:
    tpl = 'export type HmkChecklistStyle = "glass" | "solid" | "minimal";\nexport type HmkSpotlightStyle = "gold-edge" | "glass-clean" | "accent-bar" | "minimal-badge";\nexport type HmkSubtitleStyle = "pill" | "bar" | "clean";\nexport type HmkActorPose = "open" | "calm" | "shrug" | "guard";\n\nexport interface HmkThemeConfig {\n  bgColor: string;\n  glowColor: string;\n  glowStrength: number;\n  vignette: number;\n  compassShow: boolean;\n  compassOp: number;\n  compassColor: string;\n  charFill: string;\n  charStroke: string;\n  charStrokeWidth: number;\n  heartColor: string;\n  heartGlow: number;\n  pose: HmkActorPose;\n  charScale: number;\n  clShow: boolean;\n  clStyle: HmkChecklistStyle;\n  spStyle: HmkSpotlightStyle;\n  subStyle: HmkSubtitleStyle;\n  cardAccent: string;\n  cardAlpha: number;\n  spWidth: number;\n  cl: { x: number; y: number };\n  ch: { x: number; y: number };\n  sp: { x: number; y: number };\n  sub: { x: number; y: number };\n}\n\nexport const HMK_THEME: HmkThemeConfig = {\n  bgColor: __BG_COLOR__,\n  glowColor: __GLOW_COLOR__,\n  glowStrength: __GLOW_STRENGTH__,\n  vignette: __VIGNETTE__,\n  compassShow: __COMPASS_SHOW__,\n  compassOp: __COMPASS_OP__,\n  compassColor: __COMPASS_COLOR__,\n  charFill: __CHAR_FILL__,\n  charStroke: __CHAR_STROKE__,\n  charStrokeWidth: __CHAR_STROKE_WIDTH__,\n  heartColor: __HEART_COLOR__,\n  heartGlow: __HEART_GLOW__,\n  pose: __POSE__,\n  charScale: __CHAR_SCALE__,\n  clShow: __CL_SHOW__,\n  clStyle: __CL_STYLE__,\n  spStyle: __SP_STYLE__,\n  subStyle: __SUB_STYLE__,\n  cardAccent: __CARD_ACCENT__,\n  cardAlpha: __CARD_ALPHA__,\n  spWidth: __SP_WIDTH__,\n  cl: { x: 565, y: 220 },\n  ch: { x: 154, y: 285 },\n  sp: { x: 40, y: 1125 },\n  sub: { x: 59, y: 1405 },\n};\n\nexport const hexToRgbString = (hex: string): string => {\n  const clean = hex.replace("#", "");\n  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;\n  const num = parseInt(full, 16);\n  return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;\n};\n'
    replacements = {
        "__BG_COLOR__": ts_str(preset["bgColor"]),
        "__GLOW_COLOR__": ts_str(preset["glowColor"]),
        "__GLOW_STRENGTH__": str(preset["glowStrength"]),
        "__VIGNETTE__": str(preset["vignette"]),
        "__COMPASS_SHOW__": "true" if preset["compassShow"] else "false",
        "__COMPASS_OP__": str(preset["compassOp"]),
        "__COMPASS_COLOR__": ts_str(preset["compassColor"]),
        "__CHAR_FILL__": ts_str(preset["charFill"]),
        "__CHAR_STROKE__": ts_str(preset["charStroke"]),
        "__CHAR_STROKE_WIDTH__": str(preset["charStrokeWidth"]),
        "__HEART_COLOR__": ts_str(preset["heartColor"]),
        "__HEART_GLOW__": str(preset["heartGlow"]),
        "__POSE__": ts_str(preset["pose"]),
        "__CHAR_SCALE__": str(preset["charScale"]),
        "__CL_SHOW__": "true" if preset["clShow"] else "false",
        "__CL_STYLE__": ts_str(preset["clStyle"]),
        "__SP_STYLE__": ts_str(preset["spStyle"]),
        "__SUB_STYLE__": ts_str(preset["subStyle"]),
        "__CARD_ACCENT__": ts_str(preset["cardAccent"]),
        "__CARD_ALPHA__": str(preset["cardAlpha"]),
        "__SP_WIDTH__": str(preset["spWidth"]),
    }
    for k, v in replacements.items():
        tpl = tpl.replace(k, v)
    THEME_TS_PATH.write_text(tpl, encoding="utf-8")


def write_script_ts(spec: dict, narrative_name: str) -> None:
    beat_ids = ['hook', 'sign1', 'sign2', 'sign3', 'reframe']
    ranges = [(0, 8), (8, 17), (17, 26), (26, 35), (35, 43)]
    sfx_defaults = ['tension_riser', 'tick_reveal', 'heartbeat_low', 'warm_chime_resolve', 'warm_chime_resolve']
    sym_defaults = ['spark', 'shield', 'battery_drain', 'bandage', 'unlocked_gate']
    emo_defaults = ['anxiety', 'anxiety', 'anger', 'insight', 'insight']
    nl = chr(10)
    beat_lines = []
    for idx, b in enumerate(spec['beats'][:5]):
        emo = b.get('emotion', emo_defaults[idx])
        if emo not in VALID_EMOTIONS:
            emo = emo_defaults[idx]
        sym = b.get('visualSymbol', sym_defaults[idx])
        if sym not in VALID_SYMBOLS:
            sym = sym_defaults[idx]
        intensity = max(1, min(10, int(b.get('intensity', 6))))
        s_sec, e_sec = ranges[idx]
        vo = strip_diacritics_keep_alef_madda(b.get('voText', ''))
        sub = strip_diacritics_keep_alef_madda(b.get('subtitle', vo[:60]))
        beat_lines.append(nl.join([
            '    {',
            f'      id: {ts_str(beat_ids[idx])},',
            f'      startSec: {s_sec},',
            f'      endSec: {e_sec},',
            '      title: "",',
            f'      subtitle: {ts_str(sub)},',
            f'      voText: {ts_str(vo)},',
            f'      emotion: {ts_str(emo)},',
            f'      intensity: {intensity},',
            f'      sfx: {ts_str(sfx_defaults[idx])},',
            f'      visualSymbol: {ts_str(sym)},',
            f'      voiceDirection: {ts_str(b.get("voiceDirection", ""))},',
            '    },',
        ]))
    lines = [
        'import type { HmkVisualSymbol } from "./HmkVisualMetaphor";',
        'import type { HmkEmotionCategory } from "./hmkMotionConfig";',
        '',
        'export interface HmkScriptBeat {',
        '  id: "hook" | "sign1" | "sign2" | "sign3" | "reframe";',
        '  startSec: number;',
        '  endSec: number;',
        '  title: string;',
        '  subtitle: string;',
        '  voText: string;',
        '  emotion: HmkEmotionCategory;',
        '  intensity: number;',
        '  sfx: string;',
        '  visualSymbol: HmkVisualSymbol;',
        '  voiceDirection?: string;',
        '}',
        '',
        'export const HMK_LOCKED_SCRIPT: {',
        '  topic: string;',
        '  checklistHeader?: string;',
        '  rescuerQuestion?: string;',
        '  durationSec: number;',
        '  voicePipeline: string;',
        '  writingStyle: string;',
        '  beats: HmkScriptBeat[];',
        '} = {',
        f'  topic: {ts_str(strip_diacritics_keep_alef_madda(spec["topic"]))},',
        '  checklistHeader: "",',
        f'  rescuerQuestion: {ts_str(strip_diacritics_keep_alef_madda(spec["rescuerQuestion"]))},',
        '  durationSec: 43,',
        '  voicePipeline: "Gemini TTS Fenrir (native per-beat acting, NO RVC, آ kept) -> 3-layer SFX + ducked BGM -> -14 LUFS",',
        f'  writingStyle: {ts_str("autopilot " + narrative_name + ": natural Tehrani Persian, zero calques, zero homographs, seamless loop")},',
        '  beats: [',
        nl.join(beat_lines),
        '  ],',
        '};',
        '',
    ]
    SCRIPT_TS_PATH.write_text(nl.join(lines), encoding='utf-8')


def cmd_prepare() -> None:
    Path("out").mkdir(exist_ok=True)
    api_key = os.environ["GEMINI_API_KEY"]
    override_kw = os.environ.get("OVERRIDE_KW", "").strip()
    queue = json.loads(QUEUE_PATH.read_text(encoding="utf-8"))
    published_count = sum(1 for x in queue if x.get("status") == "published")

    if override_kw:
        selected = {
            "id": f"kw-{int(time.time())}",
            "keyword": override_kw,
            "title_fa": override_kw,
            "angle": "autopilot custom topic",
            "hook": "",
        }
    else:
        selected = next((x for x in queue if x.get("status") in ("pending", "queued")), None)

    if not selected:
        with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as f:
            f.write("skip=true\n")
        print("No pending/queued keywords left.")
        return

    kw_text = selected.get("title_fa") or selected.get("keyword") or ""
    angle = selected.get("angle") or ""
    hook_hint = selected.get("hook") or ""
    ep_id = f"auto-{selected['id']}"

    preset = THEME_PRESETS[published_count % len(THEME_PRESETS)]
    narrative_name, narrative_desc = NARRATIVE_STYLES[published_count % len(NARRATIVE_STYLES)]

    prompt = (
        "تو نویسنده ریلزهای فارسی پیج hamidhmk.ir هستی.\n"
        f"موضوع: «{kw_text}»\n"
        f"زاویه: {angle}\n"
        f"ایده شروع: {hook_hint}\n"
        f"ساختار روایی اجباری این قسمت ({narrative_name}): {narrative_desc}\n\n"
        "قوانین سختگیرانه:\n"
        "1. فارسی طبیعی تهرانی، صمیمی، زنده و ملموس. مطلقا ترجمه کلمه به کلمه از انگلیسی نباشه؛ فقط مفهوم رو به زبان واقعی مردم بگو.\n"
        "2. هیچ اعراب یا حرکتی (فتحه کسره ضمه تشدید سکون تنوین) نگذار، ولی حرف واقعی «آ» را حتما حفظ کن.\n"
        "3. از کلمات هم‌نوشت مبهم که بدون اعراب بد خوانده می‌شوند (مثل «نشسته» به جای «کثیف/نشُسته») مطلقا استفاده نکن.\n"
        "4. قالب تکراری «سه نشانه» یا عبارت «صبر کن ببینم» ممنوع.\n"
        "5. دقیقا 5 بیت (beats) بنویس که مجموعا حدود 38 تا 42 ثانیه خوانده شوند (حدود 95 تا 115 کلمه فارسی در کل).\n"
        "6. بیت آخر (reframe) یک CTA کوتاه و شفاف و یک پل گرامری طبیعی برای لوپ شدن به ثانیه اول داشته باشه.\n"
        "7. ig_caption فارسی کوتاه و انسانی باشد و هیچ لینک یا آدرس سایتی داخلش نباشد.\n"
        "8. برای emotion فقط یکی از این مقدارها مجاز است: anger, anxiety, depression, despair, calm, acceptance, insight\n"
        "9. برای visualSymbol فقط یکی از این مقدارها مجاز است: battery_drain, shield, bandage, anchor, spark, unlocked_gate\n"
        f"10. کلمات ممنوعه: {', '.join(FORBIDDEN_WORDS)}\n\n"
        "برای هر بیت یک فیلد کوتاه انگلیسی voiceDirection هم بده (مثلا dry subtle sarcasm, quiet controlled anger, raw tired honesty, intimate firm calm) تا صدای Fenrir احساس واقعی بگیرد. خروجی را فقط به صورت JSON با کلیدهای topic, rescuerQuestion, beats (آرایه 5 تایی با id, subtitle, voText, emotion, intensity, visualSymbol, voiceDirection), ig_caption بده."
    )

    resp = post_json(
        f"https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key={api_key}",
        {
            "contents": [{"parts": [{"text": prompt}]}],
            "generationConfig": {"responseMimeType": "application/json", "temperature": 0.75},
        },
    )
    spec = json.loads(resp["candidates"][0]["content"]["parts"][0]["text"])

    if len(spec.get("beats", [])) < 5:
        raise RuntimeError(f"Expected 5 beats from Gemini, got {len(spec.get('beats', []))}")

    spec["episode_id"] = ep_id
    spec["keyword_id"] = selected["id"]
    spec["keyword"] = kw_text
    spec["voiceover_provider"] = TTS_PROVIDER_LOCK
    spec["theme_name"] = preset["name"]
    spec["narrative_style"] = narrative_name
    spec["ig_caption"] = sanitize_caption(spec.get("ig_caption", ""))

    vo_segments = []
    for b in spec["beats"][:5]:
        b["voText"] = strip_diacritics_keep_alef_madda(b["voText"])
        b["subtitle"] = strip_diacritics_keep_alef_madda(b.get("subtitle", ""))
        if b.get("emotion") not in VALID_EMOTIONS:
            b["emotion"] = "insight"
        if b.get("visualSymbol") not in VALID_SYMBOLS:
            b["visualSymbol"] = "spark"
        vo_segments.append(b["voText"])

    full_vo_check = " ".join(vo_segments)
    hits = [w for w in FORBIDDEN_WORDS if w in full_vo_check]
    if hits:
        print(f"WARNING: forbidden word(s) detected in VO, removing: {hits}")
        for b in spec["beats"][:5]:
            for w in hits:
                b["voText"] = b["voText"].replace(w, "")
        vo_segments = [b["voText"].strip() for b in spec["beats"][:5]]

    write_theme_ts(preset)
    write_script_ts(spec, narrative_name)

    SCRIPT_TEXT_PATH.write_text(" ||| ".join(vo_segments), encoding="utf-8")
    Path("out/beat_directions.json").write_text(json.dumps([{"id": b.get("id", ""), "emotion": b.get("emotion", "insight"), "intensity": b.get("intensity", 6), "voiceDirection": b.get("voiceDirection", ""), "voText": b.get("voText", "")} for b in spec["beats"][:5]], ensure_ascii=False, indent=2), encoding="utf-8")
    SPEC_PATH.write_text(json.dumps(spec, ensure_ascii=False, indent=2), encoding="utf-8")

    with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as f:
        f.write("skip=false\n")
        f.write(f"episode_id={ep_id}\n")
        f.write(f"keyword_id={selected['id']}\n")
        f.write(f"theme_name={preset['name']}\n")
        f.write(f"narrative_style={narrative_name}\n")

    print(
        f"Prepared {ep_id} | topic={spec['topic']} | theme={preset['name']} | "
        f"style={narrative_name} | words={len(full_vo_check.split())}"
    )


def cmd_publish(video_url: str) -> None:
    token = os.environ["IG_ACCESS_TOKEN"]
    ig_uid = os.environ["IG_USER_ID"]
    kw_id = os.environ["KEYWORD_ID"]
    spec = json.loads(SPEC_PATH.read_text(encoding="utf-8"))
    caption = sanitize_caption(spec.get("ig_caption", ""))

    # STRICT TRIAL-ONLY PUBLISHING GATE: MANUAL, share_to_feed=false, ZERO links
    container = post_form(
        f"https://graph.instagram.com/v21.0/{ig_uid}/media",
        {
            "media_type": "REELS",
            "video_url": video_url,
            "caption": caption,
            "share_to_feed": "false",
            "trial_params": json.dumps({"graduation_strategy": "MANUAL"}),
            "access_token": token,
        },
    )
    cid = container["id"]
    print(f"Created IG Trial container: {cid}")
    for attempt in range(36):
        time.sleep(5)
        st = json.loads(
            urllib.request.urlopen(
                f"https://graph.instagram.com/v21.0/{cid}?fields=status_code,status&access_token={token}"
            ).read().decode("utf-8")
        )
        code = st.get("status_code")
        print(f"Poll {attempt + 1}: {code}")
        if code == "FINISHED":
            break
        if code == "ERROR":
            raise RuntimeError(f"Container failed: {st}")
    else:
        raise RuntimeError(f"Container {cid} did not finish in time")

    pub = post_form(
        f"https://graph.instagram.com/v21.0/{ig_uid}/media_publish",
        {"creation_id": cid, "access_token": token},
    )
    media_id = pub["id"]
    info = json.loads(
        urllib.request.urlopen(
            f"https://graph.instagram.com/v21.0/{media_id}?fields=permalink&access_token={token}"
        ).read().decode("utf-8")
    )
    permalink = info.get("permalink", "")
    print(f"Published Trial Reel: {permalink} (media_id={media_id})")

    now_iso = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    result = {
        "episode_id": spec.get("episode_id"),
        "keyword_id": kw_id,
        "topic": spec.get("topic"),
        "theme_name": spec.get("theme_name"),
        "narrative_style": spec.get("narrative_style"),
        "media_id": media_id,
        "permalink": permalink,
        "published_at": now_iso,
        "trial_mode": "MANUAL",
    }
    IG_PUBLISH_OUT.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")

    queue = json.loads(QUEUE_PATH.read_text(encoding="utf-8"))
    matched = False
    for item in queue:
        if item.get("id") == kw_id:
            item["status"] = "published"
            item["permalink"] = permalink
            item["published_at"] = now_iso
            item["theme_name"] = spec.get("theme_name")
            item["narrative_style"] = spec.get("narrative_style")
            matched = True
            break
    if not matched:
        queue.append({
            "id": kw_id,
            "keyword": spec.get("keyword", spec.get("topic", "")),
            "status": "published",
            "permalink": permalink,
            "published_at": now_iso,
            "theme_name": spec.get("theme_name"),
            "narrative_style": spec.get("narrative_style"),
        })
    QUEUE_PATH.write_text(json.dumps(queue, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    if "GITHUB_OUTPUT" in os.environ:
        with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as f:
            f.write(f"permalink={permalink}\n")
            f.write(f"media_id={media_id}\n")


if __name__ == "__main__":
    if sys.argv[1] == "prepare":
        cmd_prepare()
    elif sys.argv[1] == "publish":
        cmd_publish(sys.argv[2])
