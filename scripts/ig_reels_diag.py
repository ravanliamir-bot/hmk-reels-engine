#!/usr/bin/env python3
"""Read-only Instagram Reels diagnostic helper (Python 3 stdlib only).

Classifies each Reel from a JSON list or Graph API snapshot into:
- HELD BACK: views <= 15 or is_duplicate_burst is truthy
- BAD HOOK: skip_rate >= 45%
- MID DROP-OFF: avg_watch_time < 7s
- OK: otherwise
"""
import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List


def _num(val: Any, default: float = 0.0) -> float:
    try:
        return float(val) if val is not None else default
    except (TypeError, ValueError):
        return default


def extract_metrics(item: Dict[str, Any]) -> Dict[str, Any]:
    views = item.get("views")
    skip_rate = item.get("skip_rate", item.get("reels_skip_rate"))
    avg_watch_ms = item.get("ig_reels_avg_watch_time")
    avg_watch_sec = item.get("avg_watch_time_sec")

    insights = item.get("insights")
    if isinstance(insights, dict) and isinstance(insights.get("data"), list):
        for entry in insights["data"]:
            name = entry.get("name")
            vals = entry.get("values") or []
            v = vals[0].get("value") if vals and isinstance(vals[0], dict) else None
            if name == "views" and views is None:
                views = v
            elif name in ("reels_skip_rate", "skip_rate") and skip_rate is None:
                skip_rate = v
            elif name == "ig_reels_avg_watch_time" and avg_watch_ms is None:
                avg_watch_ms = v

    if avg_watch_sec is None and avg_watch_ms is not None:
        avg_watch_sec = _num(avg_watch_ms) / 1000.0

    return {
        "id": str(item.get("id") or ""),
        "shortcode": str(item.get("shortcode") or ""),
        "views": _num(views, 0.0),
        "skip_rate": _num(skip_rate, 0.0) if skip_rate is not None else None,
        "avg_watch_time_sec": _num(avg_watch_sec, 0.0) if avg_watch_sec is not None else None,
        "is_duplicate_burst": bool(item.get("is_duplicate_burst", False)),
    }


def classify_reel(metrics: Dict[str, Any]) -> str:
    if metrics.get("is_duplicate_burst") or metrics["views"] <= 15:
        return "HELD BACK"
    if metrics["skip_rate"] is not None and metrics["skip_rate"] >= 45.0:
        return "BAD HOOK"
    if metrics["avg_watch_time_sec"] is not None and metrics["avg_watch_time_sec"] < 7.0:
        return "MID DROP-OFF"
    return "OK"


def diagnose_items(items: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    results = []
    for raw in items:
        m = extract_metrics(raw)
        m["status"] = classify_reel(m)
        results.append(m)
    return results


def run_self_test() -> int:
    sample = [
        {"shortcode": "ok1", "views": 500, "skip_rate": 32.0, "avg_watch_time_sec": 9.2},
        {"shortcode": "hook1", "views": 186, "reels_skip_rate": 54.5, "ig_reels_avg_watch_time": 5150},
        {"shortcode": "mid1", "views": 220, "skip_rate": 38.0, "ig_reels_avg_watch_time": 5800},
        {"shortcode": "dup1", "views": 0, "skip_rate": 0.0, "avg_watch_time_sec": 0.0},
        {"shortcode": "burst1", "views": 120, "is_duplicate_burst": True},
    ]
    out = diagnose_items(sample)
    got = [r["status"] for r in out]
    expected = ["OK", "BAD HOOK", "MID DROP-OFF", "HELD BACK", "HELD BACK"]
    ok = got == expected
    print(json.dumps({"self_test_passed": ok, "got": got, "expected": expected}, ensure_ascii=False, indent=2))
    return 0 if ok else 1


def main() -> int:
    parser = argparse.ArgumentParser(description="Read-only Instagram Reels diagnostic classifier.")
    parser.add_argument("input", nargs="?", help="Path to JSON snapshot file")
    parser.add_argument("--stdin", action="store_true", help="Read JSON snapshot from stdin")
    parser.add_argument("--self-test", action="store_true", help="Run built-in self-test")
    args = parser.parse_args()

    if args.self_test:
        return run_self_test()

    if args.stdin:
        payload = json.loads(sys.stdin.read())
    elif args.input:
        payload = json.loads(Path(args.input).read_text(encoding="utf-8"))
    else:
        parser.error("Provide an input JSON path, --stdin, or --self-test")

    items = payload.get("data", payload) if isinstance(payload, dict) else payload
    if not isinstance(items, list):
        raise ValueError("Expected a JSON list or an object with a 'data' list.")

    print(json.dumps(diagnose_items(items), ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
