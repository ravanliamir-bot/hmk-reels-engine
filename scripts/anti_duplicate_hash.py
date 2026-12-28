#!/usr/bin/env python3
"""
HMK Anti-Duplicate Visual Hash Gate (pure ffmpeg + ffprobe + stdlib).
Computes 64-bit dHash fingerprints across the FULL video timeline:
- Opening checkpoints: 0.0s, 1.5s, 3.0s (t0_0, t1_5, t3_0)
- Mid/late checkpoints clamped to video duration: 25%, 50%, 75% (p25, p50, p75)

Remains 100% backward compatible with legacy 3-hash entries in queue/videohashes.json
by comparing only the intersection of available hash keys without crashing.
"""
import argparse
import json
import subprocess
from pathlib import Path
from typing import Dict, List


def get_video_duration(video_path: str) -> float:
    try:
        out = subprocess.check_output(
            [
                "ffprobe", "-v", "error",
                "-show_entries", "format=duration",
                "-of", "default=noprint_wrappers=1:nokey=1",
                video_path,
            ],
            stderr=subprocess.DEVNULL,
            text=True,
        ).strip()
        return max(0.0, float(out))
    except Exception:
        return 0.0


def build_checkpoints(duration_sec: float) -> List[tuple[str, float]]:
    max_ts = max(0.0, duration_sec - 0.1) if duration_sec > 0 else 3.0
    clamp = lambda ts: round(max(0.0, min(ts, max_ts)), 2)

    points: List[tuple[str, float]] = [
        ("t0_0", clamp(0.0)),
        ("t1_5", clamp(1.5)),
        ("t3_0", clamp(3.0)),
    ]
    if duration_sec > 0:
        for label, frac in [("p25", 0.25), ("p50", 0.50), ("p75", 0.75)]:
            points.append((label, clamp(duration_sec * frac)))
    return points


def dhash_frame(video_path: str, timestamp_sec: float) -> str:
    cmd = [
        "ffmpeg", "-v", "error", "-ss", str(timestamp_sec),
        "-i", video_path, "-vframes", "1",
        "-vf", "scale=9:8,format=gray", "-f", "rawvideo", "-"
    ]
    raw = subprocess.check_output(cmd)
    if len(raw) < 72:
        return "0" * 16
    bits = 0
    for y in range(8):
        row = y * 9
        for x in range(8):
            bits = (bits << 1) | (1 if raw[row + x] > raw[row + x + 1] else 0)
    return f"{bits:016x}"


def hamming(h1: str, h2: str) -> int:
    return bin(int(h1, 16) ^ int(h2, 16)).count("1")


def compare_against_registry(
    hashes: Dict[str, str],
    records: List[dict],
    episode_id: str,
) -> Dict[str, object]:
    recent = records[-10:]
    min_t0 = 64
    min_avg = 64.0
    min_frame = 64
    compared_keys = 0
    closest_id = "none"

    for rec in recent:
        if rec.get("episode_id") == episode_id:
            continue
        other = rec.get("hashes", {})
        if not isinstance(other, dict):
            continue
        common_keys = [k for k in hashes if k in other and other[k]]
        if not common_keys:
            continue
        dists = [hamming(hashes[k], str(other[k])) for k in common_keys]
        t0_d = hamming(hashes["t0_0"], str(other["t0_0"])) if ("t0_0" in hashes and "t0_0" in other) else min(dists)
        avg_d = sum(dists) / len(dists)
        if avg_d < min_avg or (avg_d == min_avg and t0_d < min_t0):
            min_avg = avg_d
            min_t0 = t0_d
            min_frame = min(dists)
            compared_keys = len(common_keys)
            closest_id = rec.get("episode_id", "unknown")

    return {
        "min_t0": min_t0,
        "min_avg": min_avg,
        "min_frame": min_frame,
        "compared_keys": compared_keys,
        "closest_id": closest_id,
    }


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--video", required=True)
    ap.add_argument("--episode-id", required=True)
    ap.add_argument("--registry", default="queue/videohashes.json")
    ap.add_argument("--min-distance", type=int, default=10)
    ap.add_argument("--min-avg-distance", type=float, default=12.0)
    ap.add_argument("--out", default="")
    args = ap.parse_args()

    duration_sec = get_video_duration(args.video)
    checkpoints = build_checkpoints(duration_sec)
    hashes = {label: dhash_frame(args.video, ts) for label, ts in checkpoints}

    reg_path = Path(args.registry)
    records = json.loads(reg_path.read_text(encoding="utf-8")) if reg_path.exists() else []
    stats = compare_against_registry(hashes, records, args.episode_id)

    min_t0 = int(stats["min_t0"])
    min_avg = float(stats["min_avg"])
    min_frame = int(stats["min_frame"])
    compared_keys = int(stats["compared_keys"])
    closest_id = str(stats["closest_id"])

    dup_risk = (min_t0 < args.min_distance) or (min_avg < args.min_avg_distance)
    lines = [
        f"anti_dup_episode={args.episode_id}",
        f"anti_dup_duration_sec={duration_sec:.2f}",
        f"anti_dup_checkpoints={json.dumps({k: ts for k, ts in checkpoints})}",
        f"anti_dup_hashes={json.dumps(hashes)}",
        f"anti_dup_compared_keys={compared_keys}",
        f"anti_dup_t0_hamming={min_t0}",
        f"anti_dup_avg_hamming={min_avg:.2f}",
        f"anti_dup_min_hamming={min_frame}",
        f"anti_dup_closest={closest_id}",
        f"anti_dup_risk={'TRUE' if dup_risk else 'FALSE'}",
    ]
    report = "\n".join(lines) + "\n"
    print(report, end="")
    if args.out:
        with open(args.out, "a", encoding="utf-8") as fh:
            fh.write(report)
    if dup_risk:
        print(f"::warning::Visual similarity risk detected vs {closest_id} (t0={min_t0}, avg={min_avg:.2f}, keys={compared_keys})")


if __name__ == "__main__":
    main()
