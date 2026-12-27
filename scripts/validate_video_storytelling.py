#!/usr/bin/env python3
"""
Strict video storytelling, retention, taste-skill & Persian clinical validator
for ravanliamir-bot/hmk-reels-engine.

Zero external dependencies (Python 3 stdlib only).
Reads rules from hmk_video_storytelling_rules.json (adjacent or repo root)
and validates either:
- JSON script payload:
  {
    "cover_headline": "...",
    "beats": ["...", ...],
    "meta": {
      "hud_max_y": 560,
      "stagger_frames": 4,
      "dim_active": 1.0,
      "dim_inactive": 0.35,
      "clean_cut_empty_frames": 18,
      "renderer": "chromium_rtl_harfbuzz_vazirmatn",
      "uses_pillow": false,
      "single_palette": true,
      "next_topic_bridge": "..."
    }
  }
- Plain text script with "|||" beat separators.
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
        .replace("\u200c", " ")
        .strip()
    )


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
        "issues": issues,
        "warnings": warnings,
        "passed": len(issues) == 0,
    }


def main() -> None:
    parser = argparse.ArgumentParser(description="Validate HMK Persian video scripts against retention & taste-skill rules.")
    parser.add_argument("input", help="Path to JSON payload or plain text script (||| separated)")
    parser.add_argument("--rules", default=None, help="Optional path to hmk_video_storytelling_rules.json")
    parser.add_argument("--strict", action="store_true", help="Exit non-zero if any hard issues exist")
    args = parser.parse_args()

    rules = load_rules(args.rules)
    payload = load_payload(args.input)
    report = validate_payload(payload, rules)
    print(json.dumps(report, ensure_ascii=False, indent=2))
    if args.strict and not report["passed"]:
        sys.exit(1)


if __name__ == "__main__":
    main()
