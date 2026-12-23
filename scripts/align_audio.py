#!/usr/bin/env python3
"""
Persian-hardened word-level audio alignment + RMS envelope generator for HMK Reels Engine.

Key fixes for spoken Tehran Persian (eliminates greedy Whisper jumping & 0.05s crushed cues):
1. Passes exact script text as `initial_prompt` to faster-whisper (much higher Persian recall).
2. Uses global monotonic difflib.SequenceMatcher alignment (NOT greedy wi+14 jumping on common words like که/از/تو).
3. Prunes any anchor that implies impossible speech rate (< 0.12s per word).
4. Uses character-weighted monotonic interpolation across unmatched spans so long words get proportionally more time.
5. Enforces smooth, non-overlapping cue durations across the full audioDurationSec so NO cue is ever crushed into 0.05s.
"""
import argparse
import difflib
import json
import math
import os
import re
import struct
import wave


STOPWORDS_FA = {"و", "که", "از", "به", "با", "در", "رو", "را", "این", "اون", "هم", "یه", "یا", "نه", "تا", "بر", "تو"}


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


def whisper_word_timestamps(wav_path: str, model_size: str = "small", initial_prompt: str = "") -> list[dict]:
    from faster_whisper import WhisperModel
    audio_16k = load_16k_mono_float32(wav_path)
    model = WhisperModel(model_size, device="cpu", compute_type="int8")
    segments, _ = model.transcribe(
        audio_16k,
        language="fa",
        word_timestamps=True,
        beam_size=2,
        vad_filter=False,
        condition_on_previous_text=True,
        initial_prompt=(initial_prompt[:500] if initial_prompt else None),
    )
    words = []
    for seg in segments:
        if getattr(seg, "words", None):
            for wd in seg.words:
                txt = (wd.word or "").strip()
                if txt:
                    words.append({"word": txt, "start": float(wd.start), "end": float(wd.end)})
    return words


def char_weight(word: str) -> float:
    base = max(1, len(norm_fa(word)))
    # Slight extra weight for punctuation pauses at end of phrase
    pause_bonus = 0.0
    if re.search(r"[.؟!…]$", word):
        pause_bonus = 3.2
    elif re.search(r"[،؛:,]$", word):
        pause_bonus = 1.6
    return base + pause_bonus


def align_script_to_whisper(beat_texts: list[str], w_words: list[dict], total_dur: float) -> tuple[list[dict], list[dict]]:
    script_words = []
    for b_idx, btext in enumerate(beat_texts):
        for w in btext.strip().split():
            if w:
                script_words.append({
                    "word": w,
                    "norm": norm_fa(w),
                    "weight": char_weight(w),
                    "beatIndex": b_idx,
                    "start": None,
                    "end": None,
                })

    n = len(script_words)
    if n == 0:
        return [], []

    # 1. Global monotonic SequenceMatcher alignment (prevents greedy jumping on common Persian words)
    anchors = []
    if w_words:
        s_norms = [sw["norm"] for sw in script_words]
        w_norms = [norm_fa(x["word"]) for x in w_words]
        sm = difflib.SequenceMatcher(None, s_norms, w_norms, autojunk=False)
        for block in sm.get_matching_blocks():
            if block.size == 0:
                continue
            for offset in range(block.size):
                si = block.a + offset
                wi = block.b + offset
                sn = s_norms[si]
                # Require either multi-word block or distinctive non-stopword
                if block.size == 1 and (len(sn) < 3 or sn in STOPWORDS_FA):
                    continue
                st = float(w_words[wi]["start"])
                en = max(st + 0.08, float(w_words[wi]["end"]))
                if 0.0 <= st < total_dur:
                    anchors.append((si, st, min(total_dur, en)))

    # 2. Prune anchors that violate realistic speaking pace (prevents bunching/crushing!)
    MIN_SEC_PER_WORD = 0.14
    clean_anchors = []
    for si, st, en in anchors:
        # Must stay consistent with global timeline (within ±35% of proportional position)
        prop_t = total_dur * (sum(x["weight"] for x in script_words[:si]) / max(1.0, sum(x["weight"] for x in script_words)))
        if abs(st - prop_t) > max(6.0, total_dur * 0.25):
            continue
        if clean_anchors:
            prev_si, prev_st, prev_en = clean_anchors[-1]
            word_gap = si - prev_si
            if word_gap <= 0:
                continue
            if (st - prev_st) < word_gap * MIN_SEC_PER_WORD:
                continue
        clean_anchors.append((si, st, en))

    for si, st, en in clean_anchors:
        script_words[si]["start"] = st
        script_words[si]["end"] = en

    matched_idx = [i for i, sw in enumerate(script_words) if sw["start"] is not None]
    print(f"SequenceMatcher kept {len(matched_idx)}/{n} clean monotonic Persian anchors")

    # 3. Character-weighted monotonic interpolation across all gaps
    def fill_span(indices: list[int], t0: float, t1: float):
        if not indices:
            return
        span = max(0.05 * len(indices), t1 - t0)
        total_w = max(1e-6, sum(script_words[i]["weight"] for i in indices))
        cur = t0
        for i in indices:
            d = span * (script_words[i]["weight"] / total_w)
            script_words[i]["start"] = cur
            script_words[i]["end"] = cur + d
            cur += d

    if len(matched_idx) < max(6, n // 10):
        # Safety fallback: pure character/pause-weighted timing across whole audio (NEVER crushes!)
        print("Too few clean Whisper anchors; using full pause-weighted Persian alignment")
        fill_span(list(range(n)), 0.0, total_dur)
    else:
        first = matched_idx[0]
        if first > 0:
            fill_span(list(range(0, first)), 0.0, max(0.15 * first, script_words[first]["start"]))
        for a, b in zip(matched_idx, matched_idx[1:]):
            if b - a > 1:
                fill_span(list(range(a + 1, b)), script_words[a]["end"], script_words[b]["start"])
        last = matched_idx[-1]
        if last < n - 1:
            rem_start = script_words[last]["end"]
            rem_end = total_dur
            if rem_end - rem_start < (n - 1 - last) * MIN_SEC_PER_WORD:
                # Re-balance entire tail proportionally if Whisper stopped early
                print("Whisper ended early; smoothly rebalancing tail with pause-weighted timing")
                fill_span(list(range(n)), 0.0, total_dur)
            else:
                fill_span(list(range(last + 1, n)), rem_start, rem_end)

    # Final clamp & monotonic pass
    for i in range(n):
        script_words[i]["start"] = round(max(0.0, min(total_dur - 0.05, float(script_words[i]["start"]))), 3)
        script_words[i]["end"] = round(max(script_words[i]["start"] + 0.05, min(total_dur, float(script_words[i]["end"]))), 3)
        if i > 0 and script_words[i]["start"] < script_words[i - 1]["end"]:
            mid = round((script_words[i]["start"] + script_words[i - 1]["end"]) / 2.0, 3)
            script_words[i - 1]["end"] = max(script_words[i - 1]["start"] + 0.05, mid)
            script_words[i]["start"] = script_words[i - 1]["end"]
            script_words[i]["end"] = max(script_words[i]["start"] + 0.05, script_words[i]["end"])

    # 4. Exact beat timings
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
    for i in range(len(beat_timings) - 1):
        mid = round((beat_timings[i]["endSec"] + beat_timings[i + 1]["startSec"]) / 2.0, 2)
        beat_timings[i]["endSec"] = mid
        beat_timings[i + 1]["startSec"] = mid

    # 5. Build crisp RTL kinetic caption cues (2-4 words, breaking at punctuation)
    def _make_cue(items, beat_idx):
        return {
            "startSec": round(float(items[0]["start"]), 3),
            "endSec": round(float(max(items[0]["start"] + 0.35, items[-1]["end"])), 3),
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

    for i in range(len(cues) - 1):
        if cues[i]["endSec"] > cues[i + 1]["startSec"]:
            cues[i]["endSec"] = max(cues[i]["startSec"] + 0.25, round(cues[i + 1]["startSec"] - 0.01, 3))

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
        prompt_hint = " ".join(beat_texts)
        w_words = whisper_word_timestamps(args.audio, model_size=args.model, initial_prompt=prompt_hint)
        print(f"Whisper returned {len(w_words)} word timestamps")
    except Exception as e:
        aligned_mode = "fallback"
        print(f"WARNING: faster-whisper failed ({e}); using pause-weighted fallback")

    beat_timings, caption_cues = align_script_to_whisper(beat_texts, w_words, total_dur)
    if len(beat_timings) != len(beat_texts):
        raise RuntimeError(f"Beat alignment mismatch: expected {len(beat_texts)} beats, got {len(beat_timings)}")

    # Diagnostic sanity check: print min cue duration
    min_cue = min((c["endSec"] - c["startSec"] for c in caption_cues), default=0.0)
    print(f"Wrote {args.output} (mode={aligned_mode}, beats={len(beat_timings)}, cues={len(caption_cues)}, minCue={min_cue:.2f}s)")
    for bt in beat_timings:
        print(f"  beat {bt['beatIndex']}: {bt['startSec']:.2f}s -> {bt['endSec']:.2f}s")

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


if __name__ == "__main__":
    main()
