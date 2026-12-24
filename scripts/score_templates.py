#!/usr/bin/env python3
"""
HMK Reels Template & Performance Scorer (zero external deps).
Reads published reels from queue/keywords.json + optional live insights JSON,
computes composite engagement/retention score vs Golden Baseline median,
and recommends the next non-repeating openerTemplate (A/B/C/D).
"""
import argparse
import json
import statistics
from pathlib import Path

TEMPLATES = ["B", "C", "D", "A"]

def composite_score(m: dict) -> float:
    views = max(0, float(m.get("views") or 0))
    saves = max(0, float(m.get("saved") or 0))
    shares = max(0, float(m.get("shares") or 0))
    likes = max(0, float(m.get("likes") or 0))
    avg_watch_sec = float(m.get("avg_watch_ms") or m.get("ig_reels_avg_watch_time") or 0) / 1000.0
    if views <= 0:
        return 0.0
    save_rate = (saves / views) * 100.0
    share_rate = (shares / views) * 100.0
    like_rate = (likes / views) * 100.0
    return round(views * 0.02 + save_rate * 4.0 + share_rate * 5.0 + like_rate * 1.5 + avg_watch_sec * 1.2, 2)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--keywords", default="queue/keywords.json")
    ap.add_argument("--insights", default="", help="Optional JSON mapping ig_media_id -> insights dict")
    ap.add_argument("--out", default="")
    args = ap.parse_args()

    q = json.loads(Path(args.keywords).read_text(encoding="utf-8"))
    items = q.get("items", q) if isinstance(q, dict) else q
    ins_map = json.loads(Path(args.insights).read_text(encoding="utf-8")) if args.insights and Path(args.insights).exists() else {}

    published = [it for it in items if it.get("status") == "published"]
    last_tpl = next((it.get("template") for it in reversed(published) if it.get("template") in TEMPLATES), None)

    rows = []
    for it in published[-15:]:
        mid = str(it.get("ig_media_id") or "")
        m = ins_map.get(mid, {})
        rows.append({
            "id": it.get("id"),
            "template": it.get("template", "A"),
            "ig_media_id": mid,
            "views": m.get("views", 0),
            "saved": m.get("saved", 0),
            "shares": m.get("shares", 0),
            "likes": m.get("likes", 0),
            "avg_watch_sec": round(float(m.get("ig_reels_avg_watch_time") or 0) / 1000.0, 2),
            "score": composite_score(m),
        })

    scored = [r["score"] for r in rows if r["score"] > 0]
    median_score = round(statistics.median(scored), 2) if scored else 0.0

    # Pick next template guaranteeing zero consecutive repeat
    tpl_avgs = {}
    for t in TEMPLATES:
        vals = [r["score"] for r in rows if r["template"] == t and r["score"] > 0]
        if vals:
            tpl_avgs[t] = round(sum(vals) / len(vals), 2)

    candidates = [t for t in TEMPLATES if t != last_tpl]
    if last_tpl in TEMPLATES:
        next_idx = (TEMPLATES.index(last_tpl) + 1) % len(TEMPLATES)
        recommended_tpl = TEMPLATES[next_idx]
    else:
        recommended_tpl = "B"

    summary = {
        "published_count": len(published),
        "last_template": last_tpl,
        "recommended_next_template": recommended_tpl,
        "median_score": median_score,
        "template_avg_scores": tpl_avgs,
        "candidates_no_repeat": candidates,
        "recent": rows[-6:],
    }
    text = json.dumps(summary, ensure_ascii=False, indent=2)
    print(text)
    if args.out:
        Path(args.out).write_text(text + "\n", encoding="utf-8")

if __name__ == "__main__":
    main()
