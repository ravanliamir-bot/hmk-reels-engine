#!/usr/bin/env python3
"""
HMK Anti-Duplicate Visual Hash Gate (pure ffmpeg + stdlib).
Computes 64-bit dHash fingerprints for key opening frames (0.0s, 1.5s, 3.0s)
and checks Hamming distance against queue/videohashes.json to block near-duplicate
Instagram Trial Reels before publishing.
"""
import argparse
import json
import subprocess
import sys
from pathlib import Path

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

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--video", required=True)
    ap.add_argument("--episode-id", required=True)
    ap.add_argument("--registry", default="queue/videohashes.json")
    ap.add_argument("--min-distance", type=int, default=10)
    ap.add_argument("--out", default="")
    args = ap.parse_args()

    ts_list = [0.0, 1.5, 3.0]
    hashes = {f"t{str(t).replace('.', '_')}": dhash_frame(args.video, t) for t in ts_list}

    reg_path = Path(args.registry)
    records = json.loads(reg_path.read_text(encoding="utf-8")) if reg_path.exists() else []
    recent = records[-10:]

    min_found = 64
    closest_id = "none"
    for rec in recent:
        if rec.get("episode_id") == args.episode_id:
            continue
        other = rec.get("hashes", {})
        dists = [hamming(hashes[k], other[k]) for k in hashes if k in other]
        if dists:
            avg_d = min(dists)
            if avg_d < min_found:
                min_found = avg_d
                closest_id = rec.get("episode_id", "unknown")

    dup_risk = min_found < args.min_distance
    lines = [
        f"anti_dup_episode={args.episode_id}",
        f"anti_dup_hashes={json.dumps(hashes)}",
        f"anti_dup_min_hamming={min_found}",
        f"anti_dup_closest={closest_id}",
        f"anti_dup_risk={'TRUE' if dup_risk else 'FALSE'}",
    ]
    report = "\n".join(lines) + "\n"
    print(report, end="")
    if args.out:
        with open(args.out, "a", encoding="utf-8") as fh:
            fh.write(report)
    if dup_risk:
        print(f"::warning::Visual similarity risk detected vs {closest_id} (hamming={min_found} < {args.min_distance})")

if __name__ == "__main__":
    main()
