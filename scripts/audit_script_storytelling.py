#!/usr/bin/env python3
"""
Lightweight storytelling & anti-translationese auditor for HMK Persian Reels.
Zero external dependencies. Reads either:
- JSON file with {"beats": ["...", ...]} or {"voiceover": "..."}
- Plain text file (beats separated by "|||" or newlines)
"""
import argparse
import json
import os
import re
import sys

DIACRITIC_RE = re.compile(r"[\u064C-\u0652]")
FORBIDDEN_CALQUES = [
    "آیا تا به حال",
    "در این ویدیو",
    "در این ریل",
    "این ویدیو برای شماست",
    "حقیقت شگفت‌انگیز",
    "بیایید بررسی کنیم",
    "نکته‌ای که باید بدانید",
    "شما نیاز دارید که",
    "در پایان این ویدیو",
    "بسیار مهم است که",
    "مهم‌ترین چیز این است که",
    "رازی که هیچکس به تو نمی‌گوید",
    "دقیقاً اینجاست که خیلی‌ها",
    "گوشی رو بذار زمین و از خودت بپرس",
    "داستان برمی‌گرده",
    "قسمت بدترش؟",
]
HOMOGRAPH_BAN = {
    "گله": "شکایت",
}
REHOOK_HINTS = ["ولی", "اما", "دقیقاً", "قسمت بدتر", "اینجاست", "برمی‌گرده", "پشتش", "لایه"]
CONTRAST_HINTS = ["نه،", "نه ", "برعکس", "ولی", "به‌جای", "به جای", "اما", "در واقع", "یعنی"]


def load_beats(path: str) -> list:
    raw = open(path, "r", encoding="utf-8").read().strip()
    if path.endswith(".json"):
        obj = json.loads(raw)
        if isinstance(obj, dict) and isinstance(obj.get("beats"), list):
            return [str(b).strip() for b in obj["beats"] if str(b).strip()]
        if isinstance(obj, dict) and isinstance(obj.get("voiceover"), str):
            raw = obj["voiceover"]
    if "|||" in raw:
        return [b.strip() for b in raw.split("|||") if b.strip()]
    return [b.strip() for b in raw.splitlines() if b.strip()]


def audit_beats(beats: list) -> dict:
    full = " ".join(beats)
    words = full.split()
    issues = []
    warnings = []

    if DIACRITIC_RE.search(full):
        issues.append("FOUND_DIACRITICS: Remove Arabic harakat [\u064B-\u0652] (keep real آ).")

    for phrase in FORBIDDEN_CALQUES:
        if phrase in full:
            issues.append(f"TRANSLATIONESE: '{phrase}' -> rewrite in natural Tehrani Persian.")

    for bad, good in HOMOGRAPH_BAN.items():
        if re.search(rf"(?<![\w\u0600-\u06FF]){re.escape(bad)}(?![\w\u0600-\u06FF])", full):
            issues.append(f"TTS_HOMOGRAPH: '{bad}' -> replace with '{good}'.")

    hook_words = beats[0].split() if beats else []
    if len(hook_words) > 16:
        warnings.append(f"LONG_HOOK: {len(hook_words)} words in beat 0 (target <= 15 for <=3s).")

    if len(beats) >= 2:
        b1 = beats[1]
        if not any(h in b1 for h in REHOOK_HINTS):
            warnings.append("WEAK_REHOOK: Beat 1 (5-7s) lacks a clear re-hook pivot (e.g., ولی/دقیقاً/اینجاست).")

    if not any(h in full for h in CONTRAST_HINTS):
        warnings.append("NO_CONTRAST: Consider adding a contrast pair or 'ولی' pivot in body.")

    if not (75 <= len(words) <= 150):
        warnings.append(f"WORD_COUNT: {len(words)} words (ideal 40-50s spoken Reel is ~90-135 words).")

    return {
        "beat_count": len(beats),
        "word_count": len(words),
        "hook_word_count": len(hook_words),
        "issues": issues,
        "warnings": warnings,
        "passed": len(issues) == 0,
    }


def main():
    p = argparse.ArgumentParser()
    p.add_argument("input", help="Path to script JSON or text file")
    p.add_argument("--strict", action="store_true", help="Exit non-zero on hard issues")
    args = p.parse_args()

    beats = load_beats(args.input)
    res = audit_beats(beats)
    print(json.dumps(res, ensure_ascii=False, indent=2))
    if args.strict and not res["passed"]:
        sys.exit(1)


if __name__ == "__main__":
    main()
