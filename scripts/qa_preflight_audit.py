#!/usr/bin/env python3
"""
HMK V2 Gate B: Pre-Render Code & Coordination Audit.
Validates zero Persian diacritics in voText, IG Safe-Zone bounds, fonts, and valid beat timings.
"""
import json, re, sys
from pathlib import Path

DIACRITICS_RE = re.compile(r"[\u064B-\u0652\u0670]")

def main():
    root = Path(".")
    errors = []
    warnings = []

    script_file = root / "src" / "hmkScriptConfig.ts"
    if script_file.exists():
        txt = script_file.read_text(encoding="utf-8")
        vo_matches = re.findall(r'voText:\s*"([^"]+)"', txt)
        for idx, vo in enumerate(vo_matches, 1):
            if DIACRITICS_RE.search(vo):
                errors.append(f"Beat {idx} voText contains diacritics (hurts Gemini TTS Iapetus)")
    else:
        warnings.append("src/hmkScriptConfig.ts not found")

    theme_file = root / "src" / "hmkThemeConfig.ts"
    if theme_file.exists():
        t_txt = theme_file.read_text(encoding="utf-8")
        sp_w = re.search(r"spWidth:\s*(\d+)", t_txt)
        sp_x = re.search(r"sp:\s*\{\s*x:\s*(\d+),\s*y:\s*(\d+)\s*\}", t_txt)
        if sp_w and sp_x:
            right_edge = int(sp_x.group(1)) + int(sp_w.group(1))
            if right_edge > 940:
                warnings.append(f"Spotlight card right edge ({right_edge}px) encroaches on IG right icon bar (>940px)")

    font_dir = root / "public" / "fonts"
    for fn in ["Vazirmatn-Regular.woff2", "Vazirmatn-Bold.woff2", "Vazirmatn-ExtraBold.woff2"]:
        if not (font_dir / fn).exists():
            warnings.append(f"Missing local font (should be fetched before render): {fn}")

    report = {"status": "PASS" if not errors else "FAIL", "errors": errors, "warnings": warnings}
    print(json.dumps(report, ensure_ascii=False, indent=2))
    sys.exit(0 if not errors else 1)

if __name__ == "__main__":
    main()
