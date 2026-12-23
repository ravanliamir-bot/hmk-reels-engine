#!/usr/bin/env python3
"""
Real word-level audio alignment + RMS envelope generator for HMK Reels Engine.
Uses faster-whisper (CPU int8, language="fa", word_timestamps=True) to attach
real millisecond timestamps from out/audio_master.wav onto the clean Persian script
(NEVER replacing on-screen script spelling with Whisper transcripts).
"""
import argparse
import json
import math
import os
import re
import struct
import wave


def norm_fa(text: str) -> str:
    text = text.replace("ي", "ی").replace("ك", "ک").replace("\u200c", "")
    text = re.sub(r"[\u064B-\u0652\u0670]", "", text)
    text = re.sub(r"[^\w\u0600-\u06FF]+", "", text)
    return text.strip().lower()


def compute_rms_envelope(wav_path: str, fps: int = 30) -> tuple[list[float], float]:
    with wave.open(wav_path, "rb") as w:
        sr = w.getframerate()
        nch = w.getnchannels()
        sw = w.getsampwidth()
        nframes = w.getnframes()
        raw = w.readframes(nframes)
    dur = nframes / float(sr)
    if sw != 2 or nframes == 0:
        count = max(1, int(math.ceil(dur * fps)))
        return [0.25] * count, dur
    samples = struct.unpack(f"<{nframes * nch}h", raw)
    if nch > 1:
        samples = samples[::nch]
    hop = max(1, sr // fps)
    rms_vals = []
    for i in range(0, len(samples), hop):
        chunk = samples[i : i + hop]
        if not chunk:
            break
        ms = sum(s * s for s in chunk) / float(len(chunk))
        rms_vals.append(math.sqrt(ms) / 32768.0)
    peak = max(rms_vals) if rms_vals else 1.0
    if peak > 1e-6:
        rms_vals = [round(min(1.0, v / peak), 4) for v in rms_vals]
    return rms_vals, dur


def load_16k_mono_float32(wav_path: str):
    import subprocess
    import numpy as np
    cmd = [
        "ffmpeg", "-v", "error", "-i", wav_path,
        "-f", "s16le", "-acodec", "pcm_s16le", "-ac", "1", "-ar", "16000", "-"
    ]
    raw = subprocess.check_output(cmd)
    return np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0


def whisper_word_timestamps(wav_path: str, model_size: str = "small") -> list[dict]:
    from faster_whisper import WhisperModel
    audio_16k = load_16k_mono_float32(wav_path)
    model = WhisperModel(model_size, device="cpu", compute_type="int8")
    segments, _ = model.transcribe(
        audio_16k,
        language="fa",
        word_timestamps=True,
        beam_size=1,
        vad_filter=False,
    )
    words = []
    for seg in segments:
        if getattr(seg, "words", None):
            for wd in seg.words:
                txt = (wd.word or "").strip()
                if txt:
                    words.append({"word": txt, "start": float(wd.start), "end": float(wd.end)})
    return words


def align_script_to_whisper(beat_texts: list[str], w_words: list[dict], total_dur: float) -> tuple[list[dict], list[dict]]:
    """
    Monotonic proportional mapping using Whisper word anchors:
    1. Build clean script word list with beat indices.
    2. Anchor matching normalized words to Whisper timestamps (greedy forward window).
    3. Linearly interpolate any unmatched script words between nearest matched anchors.
    """
    script_words = []
    for b_idx, btext in enumerate(beat_texts):
        for w in btext.strip().split():
            if w:
                script_words.append({"word": w, "norm": norm_fa(w), "beatIndex": b_idx, "start": None, "end": None})

    n = len(script_words)
    if n == 0:
        return [], []

    if w_words:
        w_norms = [norm_fa(x["word"]) for x in w_words]
        wi = 0
        for si, sw in enumerate(script_words):
            sn = sw["norm"]
            if not sn:
                continue
            search_end = min(len(w_words), wi + 14)
            found = None
            for k in range(wi, search_end):
                wn = w_norms[k]
                if not wn:
                    continue
                if sn == wn or (len(sn) >= 3 and (sn in wn or wn in sn)):
                    found = k
                    break
            if found is not None:
                sw["start"] = w_words[found]["start"]
                sw["end"] = max(w_words[found]["start"] + 0.08, w_words[found]["end"])
                wi = found + 1

    # Interpolate gaps monotonically
    matched_idx = [i for i, sw in enumerate(script_words) if sw["start"] is not None]
    if not matched_idx:
        # Pure character-weighted fallback if Whisper returned nothing
        total_chars = max(1, sum(max(1, len(sw["word"])) for sw in script_words))
        cur = 0.0
        for sw in script_words:
            d = total_dur * (max(1, len(sw["word"])) / total_chars)
            sw["start"] = round(cur, 3)
            sw["end"] = round(min(total_dur, cur + d), 3)
            cur += d
    else:
        # Before first anchor
        first = matched_idx[0]
        if first > 0:
            span = max(0.05, script_words[first]["start"])
            for i in range(first):
                s = span * (i / first)
                e = span * ((i + 1) / first)
                script_words[i]["start"] = round(s, 3)
                script_words[i]["end"] = round(max(s + 0.05, e), 3)
        # Between anchors
        for a, b in zip(matched_idx, matched_idx[1:]):
            gap = b - a
            if gap > 1:
                t0 = script_words[a]["end"]
                t1 = max(t0 + 0.05, script_words[b]["start"])
                step = (t1 - t0) / gap
                for k in range(1, gap):
                    s = t0 + step * (k - 1)
                    e = t0 + step * k
                    script_words[a + k]["start"] = round(s, 3)
                    script_words[a + k]["end"] = round(max(s + 0.05, e), 3)
        # After last anchor
        last = matched_idx[-1]
        if last < n - 1:
            t0 = script_words[last]["end"]
            rem = max(0.05, total_dur - t0)
            count = n - 1 - last
            step = rem / count
            for k in range(1, count + 1):
                s = t0 + step * (k - 1)
                e = min(total_dur, t0 + step * k)
                script_words[last + k]["start"] = round(s, 3)
                script_words[last + k]["end"] = round(max(s + 0.05, e), 3)

    # Compute exact beat timings
    beat_timings = []
    for b_idx in range(len(beat_texts)):
        bwords = [sw for sw in script_words if sw["beatIndex"] == b_idx]
        if not bwords:
            continue
        start_s = 0.0 if b_idx == 0 else bwords[0]["start"]
        end_s = total_dur if b_idx == len(beat_texts) - 1 else bwords[-1]["end"]
        beat_timings.append({
            "beatIndex": b_idx,
            "startSec": round(float(start_s), 2),
            "endSec": round(float(max(start_s + 0.5, end_s)), 2),
            "text": beat_texts[b_idx],
        })
    # Ensure contiguous beat boundaries (no flickering gaps)
    for i in range(len(beat_timings) - 1):
        mid = round((beat_timings[i]["endSec"] + beat_timings[i + 1]["startSec"]) / 2.0, 2)
        beat_timings[i]["endSec"] = mid
        beat_timings[i + 1]["startSec"] = mid

    # Build crisp RTL kinetic caption cues (2-4 words, breaking at punctuation) WITH per-word timestamps
    def _make_cue(items, beat_idx):
        return {
            "startSec": round(float(items[0]["start"]), 3),
            "endSec": round(float(max(items[0]["start"] + 0.28, items[-1]["end"])), 3),
            "text": " ".join(x["word"] for x in items),
            "emphasis": beat_idx in (0, 2, 4),
            "words": [
                {
                    "word": x["word"],
                    "startSec": round(float(x["start"]), 3),
                    "endSec": round(float(max(x["start"] + 0.06, x["end"])), 3),
                }
                for x in items
            ],
        }

    cues = []
    for b_idx in range(len(beat_texts)):
        bwords = [sw for sw in script_words if sw["beatIndex"] == b_idx]
        chunk = []
        for sw in bwords:
            chunk.append(sw)
            ends_phrase = bool(re.search(r"[.,،؟!؛…:]$", sw["word"]))
            if len(chunk) >= 4 or (ends_phrase and len(chunk) >= 2):
                cues.append(_make_cue(chunk, b_idx))
                chunk = []
        if chunk:
            cues.append(_make_cue(chunk, b_idx))

    # Enforce non-overlapping cue starts/ends
    for i in range(len(cues) - 1):
        if cues[i]["endSec"] > cues[i + 1]["startSec"]:
            cues[i]["endSec"] = max(cues[i]["startSec"] + 0.25, round(cues[i + 1]["startSec"] - 0.02, 2))

    return beat_timings, cues


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--audio", required=True)
    parser.add_argument("--output", required=True)
    parser.add_argument("--script-env", default="SCRIPT_TEXT")
    parser.add_argument("--model", default="small")
    parser.add_argument("--fps", type=int, default=30)
    args = parser.parse_args()

    raw_script = os.environ.get(args.script_env, "").strip()
    beat_texts = [s.strip() for s in raw_script.split("|||") if s.strip()]
    if not beat_texts:
        raise ValueError(f"Empty {args.script_env}")

    env_envelope, total_dur = compute_rms_envelope(args.audio, fps=args.fps)
    print(f"Audio duration: {total_dur:.3f}s | RMS frames: {len(env_envelope)}")

    w_words = []
    aligned_mode = "whisper"
    try:
        w_words = whisper_word_timestamps(args.audio, model_size=args.model)
        print(f"Whisper returned {len(w_words)} word timestamps")
    except Exception as e:
        aligned_mode = "fallback"
        print(f"WARNING: faster-whisper failed ({e}); using proportional fallback")

    beat_timings, caption_cues = align_script_to_whisper(beat_texts, w_words, total_dur)
    out_obj = {
        "alignedData": {
            "mode": aligned_mode,
            "audioDurationSec": round(total_dur, 3),
            "whisperWordCount": len(w_words),
            "beatTimings": beat_timings,
            "captionCues": caption_cues,
            "envEnvelope": env_envelope,
        }
    }
    os.makedirs(os.path.dirname(args.output) or ".", exist_ok=True)
    with open(args.output, "w", encoding="utf-8") as f:
        json.dump(out_obj, f, ensure_ascii=False, indent=2)
    if len(beat_timings) != len(beat_texts):
        raise RuntimeError(f"Beat alignment mismatch: expected {len(beat_texts)} beats, got {len(beat_timings)}")
    print(f"Wrote {args.output} (mode={aligned_mode}, beats={len(beat_timings)}, cues={len(caption_cues)})")
    for bt in beat_timings:
        print(f"  beat {bt['beatIndex']}: {bt['startSec']:.2f}s -> {bt['endSec']:.2f}s")


if __name__ == "__main__":
    main()
