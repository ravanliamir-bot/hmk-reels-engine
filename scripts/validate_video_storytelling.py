#!/usr/bin/env python3
"""
Strict video storytelling, retention, Modern Story Arc (70 -> 90),
taste-skill & Persian clinical validator for ravanliamir-bot/hmk-reels-engine.

Zero external dependencies (Python 3 stdlib only).
Reads rules from hmk_video_storytelling_rules.json (adjacent or repo root)
and validates either:
- JSON script payload
- Plain text script with "|||" beat separators
- Built-in --self-test suite (boundary-setting passing script + failing anti-pattern script)
"""
import argparse
import json
import re
import sys
from pathlib import Path
from typing import Any, Dict, List

DEFAULT_RULES_PATH = Path(__file__).resolve().parent.parent / "hmk_video_storytelling_rules.json"


def load_rules(rules_path: str | None = None) -> Dict[str, Any]:
    path = Path(rules_path) if rules_path else DEFAULT_RULES_PATH
    if not path.exists():
        alt = Path.cwd() / "hmk_video_storytelling_rules.json"
        if alt.exists():
            path = alt
        else:
            raise FileNotFoundError(f"Rules file not found: {path}")
    return json.loads(path.read_text(encoding="utf-8"))


def load_payload(input_path: str) -> Dict[str, Any]:
    raw = Path(input_path).read_text(encoding="utf-8").strip()
    if input_path.endswith(".json"):
        obj = json.loads(raw)
        if not isinstance(obj, dict):
            raise ValueError("JSON input must be an object.")
        beats = obj.get("beats")
        if not isinstance(beats, list):
            vo = str(obj.get("voiceover", ""))
            beats = [b.strip() for b in vo.split("|||") if b.strip()] if "|||" in vo else [b.strip() for b in vo.splitlines() if b.strip()]
        else:
            beats = [str(b).strip() for b in beats if str(b).strip()]
        return {
            "cover_headline": str(obj.get("cover_headline", "")).strip(),
            "beats": beats,
            "meta": obj.get("meta", {}) if isinstance(obj.get("meta"), dict) else {},
        }
    beats = [b.strip() for b in raw.split("|||") if b.strip()] if "|||" in raw else [b.strip() for b in raw.splitlines() if b.strip()]
    return {"cover_headline": "", "beats": beats, "meta": {}}


def normalize_persian(text: str) -> str:
    return (
        text.replace("ي", "ی")
        .replace("ك", "ک")
        .replace("\u064b", "")
        .replace("\u200c", " ")
        .strip()
    )


def split_sentences(text: str) -> List[str]:
    parts = re.split(r"[.!؟؛\n]+", text)
    return [p.strip() for p in parts if p.strip()]


def validate_payload(payload: Dict[str, Any], rules: Dict[str, Any]) -> Dict[str, Any]:
    issues: List[str] = []
    warnings: List[str] = []

    beats: List[str] = payload.get("beats", [])
    cover_headline: str = payload.get("cover_headline", "")
    meta: Dict[str, Any] = payload.get("meta", {})

    full_text = " ".join(beats)
    norm_full = normalize_persian(full_text)
    norm_with_cover = normalize_persian(f"{cover_headline} {full_text}")
    words = full_text.split()

    rr = rules["retention_rules"]
    ts = rules["taste_skill_craft"]
    pc = rules["persian_clinical_scriptwriter"]
    ce = rules.get("cultural_equivalents_not_translation", {})
    msa = rules.get("modern_story_arc", {})

    # 1) Tanvin-safe diacritic check (blocks [\u064C-\u0652], allows \u064B e.g. دقیقاً)
    diacritic_re = re.compile(pc["diacritic_ban_regex"])
    if diacritic_re.search(full_text) or (cover_headline and diacritic_re.search(cover_headline)):
        issues.append(f"FOUND_DISALLOWED_DIACRITICS: Remove Arabic harakat matching {pc['diacritic_ban_regex']} (standard tanvin U+064B is allowed).")

    # 2) Beat & word count checks
    min_b, max_b = pc["beat_count_range"]
    if not (min_b <= len(beats) <= max_b):
        warnings.append(f"BEAT_COUNT: Got {len(beats)} beats (target {min_b}-{max_b} separated by '{pc['beat_separator']}').")

    min_w, max_w = pc["word_count_range"]
    if not (min_w <= len(words) <= max_w):
        warnings.append(f"WORD_COUNT: Got {len(words)} words (target {min_w}-{max_w} for ~40-60s spoken script).")

    # 3) Zero translationese & zero marketing jargon
    for calque in pc["forbidden_calques"]:
        if normalize_persian(calque) in norm_full:
            issues.append(f"TRANSLATIONESE: '{calque}' -> rewrite in natural spoken Persian.")

    # 3b) Cultural equivalents check (block literal English-idiom calques)
    if ce.get("enabled"):
        for entry in ce.get("banned_english_idiom_calques", []):
            patterns = entry.get("patterns") or [entry.get("calque", "")]
            matched = next((p for p in patterns if p and normalize_persian(p) in norm_with_cover), None)
            if matched:
                issues.append(
                    f"ENGLISH_IDIOM_CALQUE: '{entry.get('calque')}' (matched '{matched}', from '{entry.get('english_source')}') "
                    f"-> use natural Iranian Persian equivalent: '{entry.get('preferred_persian_equivalent')}'."
                )

    for term in pc["forbidden_marketing_jargon"]:
        if normalize_persian(term) in norm_full:
            issues.append(f"MARKETING_JARGON: '{term}' is forbidden in spoken clinical voiceover.")

    # 4) Exact ISTDP terminology
    for shortcut in pc["forbidden_istdp_shortcuts"]:
        if shortcut in full_text:
            issues.append(f"ISTDP_TERMINOLOGY: Replace '{shortcut}' with exact term '{pc['exact_istdp_term']}'.")

    # 5) Rule A — Cover-to-first-line promise match
    rule_a = rr["rule_a_cover_to_first_line_match"]
    beat_1 = beats[0] if beats else ""
    norm_b1 = normalize_persian(beat_1)
    for opener in rule_a["forbidden_openers"]:
        if norm_b1.startswith(normalize_persian(opener)):
            issues.append(f"RULE_A_GENERIC_OPENER: Beat 1 starts with '{opener}'. Deliver immediate concrete proof of cover headline.")

    if cover_headline:
        cover_lines = [ln.strip() for ln in cover_headline.splitlines() if ln.strip()]
        if len(cover_lines) > 2:
            warnings.append(f"COVER_HEIGHT: Cover headline has {len(cover_lines)} lines (keep 1-2 short lines for HmkCoverStill.tsx).")
    else:
        warnings.append("RULE_A_NO_COVER: No 'cover_headline' provided to cross-check promise match.")

    # 6) Rule B — Concrete drop-off / contrast hook
    rule_b = rr["rule_b_concrete_opening_hook"]
    b1_words = beat_1.split()
    if len(b1_words) > rule_b["max_words_beat_1"]:
        warnings.append(f"RULE_B_LONG_HOOK: Beat 1 has {len(b1_words)} words (target <= {rule_b['max_words_beat_1']}).")
    # 6b) 5x5x5 visceral hook warning (prevent slow wordy openings like DhfHZI8PNFr)
    if len(b1_words) > 14:
        warnings.append(f"VISCERAL_HOOK_WARNING: Beat 1 has {len(b1_words)} words (5x5x5 target <= 14 words).")
    for abstract_lbl in rule_b["forbidden_abstract_openers"]:
        if norm_b1.startswith(normalize_persian(abstract_lbl)):
            issues.append(f"RULE_B_ABSTRACT_OPENER: Beat 1 opens with abstract label '{abstract_lbl}'. Open with a tangible everyday object/behavior.")
    if not any(normalize_persian(c) in norm_b1 for c in rule_b["concrete_cues"]):
        warnings.append("RULE_B_CONCRETE_CUE: Beat 1 may lack a tangible everyday object, body state, or behavior cue.")

    # 7) Rule C — Mid-video pattern shift (15-25s, 2-card contrast)
    rule_c = rr["rule_c_mid_video_pattern_shift"]
    mid_text = normalize_persian(" ".join(beats[1:4])) if len(beats) >= 3 else norm_full
    has_contrast = any(
        normalize_persian(a) in mid_text and normalize_persian(b) in mid_text
        for a, b in rule_c["contrast_pairs"]
    )
    if not has_contrast:
        warnings.append("RULE_C_MID_SHIFT: Mid-video (15-25s) lacks an explicit 2-card contrast pair (e.g., ظاهراً / در واقع).")

    # 8) Rule D — Chained end bridge (no generic follow-me CTA)
    rule_d = rr["rule_d_chained_end_bridge"]
    last_beat = beats[-1] if beats else ""
    norm_last = normalize_persian(last_beat)
    for generic in rule_d["forbidden_generic_ctas"]:
        if normalize_persian(generic) in norm_last:
            issues.append(f"RULE_D_GENERIC_CTA: Replace generic '{generic}' with a specific bridge sentence to the next video/topic.")
    if not any(normalize_persian(cue) in norm_last for cue in rule_d["bridge_cues"]):
        warnings.append("RULE_D_BRIDGE_MISSING: Final beat lacks a clear topic bridge (e.g., 'توی ویدیوی بعدی...').")

    # 8b) Modern Story Arc (70 -> 90)
    arc_status = {"start_at_70": True, "spike_at_90": True, "no_flat_spot": True}
    if msa.get("enabled"):
        s70 = msa.get("start_at_70", {})
        if s70.get("enabled"):
            for slow in s70.get("slow_intro_words", []):
                ns = normalize_persian(slow)
                if ns and norm_b1.startswith(ns):
                    arc_status["start_at_70"] = False
                    issues.append(f"MODERN_ARC_START_AT_70: Beat 1 starts with slow intro '{slow}'. Drop directly into tension/action.")

        s90 = msa.get("spike_at_90", {})
        if s90.get("enabled"):
            idxs = s90.get("window_beats", [1, 2])
            win_text = normalize_persian(" ".join(beats[i] for i in idxs if 0 <= i < len(beats)))
            shift_cues = [normalize_persian(c) for c in s90.get("shift_cues", [])]
            has_spike = has_contrast or any(c and c in win_text for c in shift_cues)
            if not has_spike:
                arc_status["spike_at_90"] = False
                issues.append("MODERN_ARC_SPIKE_AT_90: Beats 2-3 lack a concrete contrast or tension shift (spike to 90).")

        nfs = msa.get("no_flat_spot", {})
        if nfs.get("enabled"):
            max_sent = int(nfs.get("max_words_per_sentence", 28))
            max_beat = int(nfs.get("max_words_per_beat", 42))
            for idx, b in enumerate(beats):
                bw = len(b.split())
                if bw > max_beat:
                    arc_status["no_flat_spot"] = False
                    issues.append(f"MODERN_ARC_FLAT_BEAT: Beat {idx + 1} has {bw} words (max {max_beat}). Tighten to keep pacing sharp.")
                for sent in split_sentences(b):
                    sw = len(sent.split())
                    if sw > max_sent:
                        arc_status["no_flat_spot"] = False
                        issues.append(f"MODERN_ARC_FLAT_SENTENCE: Beat {idx + 1} has a {sw}-word sentence (max {max_sent}). Split or cut filler.")

    # 9) Taste-skill visual/timing metadata checks (if supplied)
    if meta:
        hud_max_y = meta.get("hud_max_y")
        if hud_max_y is not None and hud_max_y > ts["hud_max_y"]:
            issues.append(f"TASTE_HUD_OVERFLOW: hud_max_y={hud_max_y} exceeds {ts['hud_max_y']}.")

        stagger = meta.get("stagger_frames")
        s_min, s_max = ts["stagger_frames"]
        if stagger is not None and not (s_min <= stagger <= s_max):
            warnings.append(f"TASTE_STAGGER: stagger_frames={stagger} outside recommended {s_min}-{s_max}.")

        dim_active = meta.get("dim_active")
        dim_inactive = meta.get("dim_inactive")
        if dim_active is not None and dim_inactive is not None:
            if abs(float(dim_active) - 1.0) > 1e-6 or abs(float(dim_inactive) - 0.35) > 1e-6:
                warnings.append(f"TASTE_DIM_NON_ACTIVE: Expected 1.0 / 0.35, got {dim_active} / {dim_inactive}.")

        clean_cut = meta.get("clean_cut_empty_frames")
        c_min, c_max = rule_c["clean_cut_empty_frames"]
        if clean_cut is not None and not (c_min <= clean_cut <= c_max):
            warnings.append(f"RULE_C_CLEAN_CUT: clean_cut_empty_frames={clean_cut} outside {c_min}-{c_max}.")

        if meta.get("uses_pillow") is True:
            issues.append("TASTE_NO_PILLOW: Persian text rendering via Pillow/PIL is forbidden. Use Chromium RTL HarfBuzz + Vazirmatn.")

    return {
        "rules_version": rules.get("version"),
        "beat_count": len(beats),
        "word_count": len(words),
        "beat_1_word_count": len(b1_words),
        "has_mid_contrast": has_contrast,
        "modern_story_arc": arc_status,
        "issues": issues,
        "warnings": warnings,
        "passed": len(issues) == 0,
    }


def run_self_test(rules: Dict[str, Any]) -> int:
    # Case 1: Current boundary-setting script from src/hmkScriptConfig.ts (should PASS)
    good_payload = {
        "cover_headline": "یه «نه» ساده گفتی؛\nچرا تا صبح عذاب داری؟",
        "beats": [
            "پیام رو باز می‌کنی، فقط نوشتی «امشب نمی‌رسم»؛ هنوز ارسال نشده، سه بار پاکش می‌کنی و دستت می‌لرزه.",
            "اون دل‌شوره از بد بودن تو نیست. فقط بدنت عادت کرده هر وقت هوای خودتو داری، سریع آلارم بده که نکنه طرف دلخور شه.",
            "ظاهرا داری ادب به خرج می‌دی که جمع نشکنه؛ ولی در واقع داری یه خشم کهنه می‌ریزی تو خودت، فقط برای اینکه نیم ساعت اول راحت‌تر بگذره.",
            "توی روان‌درمانی کوتاه‌مدت فشرده دقیقا روی همین گلوگاه کار می‌کنیم که سر دوراهی بله یا نه گیر نکنی. این بار فقط بنویس: «الان دستم پره، نمی‌رسم؛ فردا یه تایم می‌ذاریم.»",
            "ویدیوی بعدی سراغ یه گره نزدیک‌تر می‌ریم: چرا هر چی طرف بیشتر فاصله می‌گیره، تو بیشتر دلت می‌خواد دنبالش بدوی؟",
        ],
        "meta": {
            "hud_max_y": 540,
            "stagger_frames": 4,
            "dim_active": 1.0,
            "dim_inactive": 0.35,
            "clean_cut_empty_frames": 18,
            "renderer": "chromium_rtl_harfbuzz_vazirmatn",
            "uses_pillow": False,
            "single_palette": True,
        },
    }

    # Case 2: Intentionally bad script (should FAIL multiple gates)
    bad_payload = {
        "cover_headline": "مرزبندی",
        "beats": [
            "سلام دوستان عزیز امروز می‌خوایم درباره موضوعی صحبت کنیم که خیلی مهمه و باید بلد باشید که چرا اینجوری می‌شه",
            "وقتی احساسات رو زیر فرش پنهان می‌کنی و در ISTDP کار نمی‌کنی همه‌چیز سخت‌تر می‌شه و طول می‌کشه تا بفهمی دقیقا چه اتفاقی داره می‌افته چون همیشه عادت کردی ساکت بمونی و چیزی نگی و ادامه بدی",
            "برای همین همه چی پیچیده‌تر می‌شه و اگر این الگو ادامه پیدا کنه فشار بیشتری روی تو میاد",
            "منو فالو کن تا بیشتر یاد بگیری.",
        ],
        "meta": {"dim_active": 1.0, "dim_inactive": 0.35, "clean_cut_empty_frames": 18},
    }

    r_good = validate_payload(good_payload, rules)
    r_bad = validate_payload(bad_payload, rules)

    bad_codes = " | ".join(r_bad["issues"])
    checks = {
        "boundary_script_passed": r_good["passed"] is True,
        "bad_script_failed": r_bad["passed"] is False,
        "caught_start_at_70": "MODERN_ARC_START_AT_70" in bad_codes,
        "caught_spike_at_90": "MODERN_ARC_SPIKE_AT_90" in bad_codes,
        "caught_flat_spot": ("MODERN_ARC_FLAT_BEAT" in bad_codes or "MODERN_ARC_FLAT_SENTENCE" in bad_codes),
        "caught_calque": "ENGLISH_IDIOM_CALQUE" in bad_codes,
        "caught_istdp_shortcut": "ISTDP_TERMINOLOGY" in bad_codes,
        "caught_generic_cta": "RULE_D_GENERIC_CTA" in bad_codes,
    }
    all_ok = all(checks.values())
    print(json.dumps({
        "self_test_passed": all_ok,
        "rules_version": rules.get("version"),
        "checks": checks,
        "boundary_script_result": r_good,
        "bad_script_issues": r_bad["issues"],
    }, ensure_ascii=False, indent=2))
    return 0 if all_ok else 1


def main() -> None:
    parser = argparse.ArgumentParser(description="Validate HMK Persian video scripts against retention, Modern Story Arc & taste-skill rules.")
    parser.add_argument("input", nargs="?", help="Path to JSON payload or plain text script (||| separated)")
    parser.add_argument("--rules", default=None, help="Optional path to hmk_video_storytelling_rules.json")
    parser.add_argument("--strict", action="store_true", help="Exit non-zero if any hard issues exist")
    parser.add_argument("--self-test", action="store_true", help="Run built-in validation self-tests")
    args = parser.parse_args()

    rules = load_rules(args.rules)
    if args.self_test:
        sys.exit(run_self_test(rules))
    if not args.input:
        parser.error("input path is required unless --self-test is provided")

    payload = load_payload(args.input)
    report = validate_payload(payload, rules)
    print(json.dumps(report, ensure_ascii=False, indent=2))
    if args.strict and not report["passed"]:
        sys.exit(1)


if __name__ == "__main__":
    main()
