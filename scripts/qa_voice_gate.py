#!/usr/bin/env python3
"""
HMK V2 Gate A: Post-RVC Voiceover Quality Gate.
Checks loudness (LUFS), true peak (dBFS), duration, and clipping before Remotion render.
"""
import json, re, subprocess, sys
from pathlib import Path

def measure_audio(audio_path: Path):
    cmd = [
        "ffmpeg", "-hide_banner", "-nostats", "-i", str(audio_path),
        "-filter_complex", "ebur128=peak=true", "-f", "null", "-"
    ]
    proc = subprocess.run(cmd, capture_output=True, text=True)
    log = proc.stderr
    lufs_m = re.findall(r"I:\s*(-?\d+\.\d+)\s*LUFS", log)
    peak_m = re.findall(r"Peak:\s*(-?\d+\.\d+)\s*dBFS", log)
    dur_cmd = [
        "ffprobe", "-v", "error", "-show_entries", "format=duration",
        "-of", "default=noprint_wrappers=1:nokey=1", str(audio_path)
    ]
    dur_proc = subprocess.run(dur_cmd, capture_output=True, text=True)
    duration = float(dur_proc.stdout.strip()) if dur_proc.stdout.strip() else 0.0
    return {
        "lufs": float(lufs_m[-1]) if lufs_m else None,
        "peak_dbfs": float(peak_m[-1]) if peak_m else None,
        "duration_sec": round(duration, 2),
    }

def main():
    if len(sys.argv) < 2:
        print("Usage: qa_voice_gate.py <audio_file> [min_sec] [max_sec]")
        sys.exit(2)
    audio_path = Path(sys.argv[1])
    min_sec = float(sys.argv[2]) if len(sys.argv) > 2 else 10.0
    max_sec = float(sys.argv[3]) if len(sys.argv) > 3 else 75.0
    if not audio_path.exists():
        print(json.dumps({"status": "FAIL", "reason": f"missing audio file: {audio_path}"}))
        sys.exit(1)

    metrics = measure_audio(audio_path)
    errors = []
    if metrics["lufs"] is None or not (-16.0 <= metrics["lufs"] <= -12.0):
        errors.append(f"LUFS out of range (-16..-12): {metrics['lufs']}")
    if metrics["peak_dbfs"] is None or metrics["peak_dbfs"] > -0.3:
        errors.append(f"Peak too hot (> -0.3 dBFS): {metrics['peak_dbfs']}")
    if not (min_sec <= metrics["duration_sec"] <= max_sec):
        errors.append(f"Duration out of bounds ({min_sec}..{max_sec}s): {metrics['duration_sec']}s")

    report = {"status": "PASS" if not errors else "FAIL", "file": str(audio_path), "metrics": metrics, "errors": errors}
    print(json.dumps(report, ensure_ascii=False, indent=2))
    sys.exit(0 if not errors else 1)

if __name__ == "__main__":
    main()
