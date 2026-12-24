#!/usr/bin/env python3
"""
Safe dead-pause trimmer (tightcut + frame_margin) for HMK Reels Engine.

Combines:
1. Whisper word-level gap detection (from align_audio.py render_props.json).
2. jumpcutter-style frame_margin padding (default 0.10s) on both sides of every
   kept word so Persian soft consonant endings (س، ش، ف، ه...) are never clipped.
3. Acoustic RMS silence gate (-38 dBFS) inside each candidate cut zone so even
   if Whisper marks a word end slightly early, audible speech tails stay intact.
4. Exact piecewise-linear remapping of captionCues, words, beatTimings,
   audioDurationSec, and recomputed RMS envEnvelope.
5. 12ms linear crossfade at every splice point to eliminate audio clicks.
"""
import argparse
import json
import math
import os
import shutil
import struct
import wave


def db_to_amp_i16(db: float) -> float:
    return (10.0 ** (db / 20.0)) * 32768.0


def read_wav_stereo_i16(path: str):
    with wave.open(path, "rb") as w:
        sr = w.getframerate()
        nch = w.getnchannels()
        sw = w.getsampwidth()
        nframes = w.getnframes()
        raw = w.readframes(nframes)
    if sw != 2:
        raise ValueError(f"Expected 16-bit PCM WAV, got {sw * 8}-bit")
    data = list(struct.unpack(f"<{nframes * nch}h", raw))
    if nch == 1:
        stereo = []
        for s in data:
            stereo.extend((s, s))
        return sr, stereo, nframes
    if nch == 2:
        return sr, data, nframes
    raise ValueError(f"Unsupported channel count: {nch}")


def write_wav_stereo_i16(path: str, sr: int, stereo_samples: list):
    tmp = path + ".tmp"
    with wave.open(tmp, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(struct.pack(f"<{len(stereo_samples)}h", *stereo_samples))
    os.replace(tmp, path)


def frame_rms_mono(stereo: list, start_frame: int, end_frame: int) -> float:
    n = end_frame - start_frame
    if n <= 0:
        return 0.0
    acc = 0.0
    for f in range(start_frame, end_frame):
        l = stereo[2 * f]
        r = stereo[2 * f + 1]
        m = 0.5 * (l + r)
        acc += m * m
    return math.sqrt(acc / n)


def compute_env_envelope(stereo: list, sr: int, nframes: int, fps: int = 30) -> list:
    hop = max(1, sr // fps)
    vals = []
    for i in range(0, nframes, hop):
        end = min(nframes, i + hop)
        vals.append(frame_rms_mono(stereo, i, end) / 32768.0)
    peak = max(vals) if vals else 1.0
    if peak > 1e-6:
        vals = [round(min(1.0, v / peak), 4) for v in vals]
    return vals


def collect_words(aligned: dict) -> list:
    words = []
    for cue in aligned.get("captionCues", []):
        for w in cue.get("words", []):
            words.append((float(w["startSec"]), float(w["endSec"]), w.get("word", "")))
    words.sort(key=lambda x: (x[0], x[1]))
    return words


def find_safe_cuts(
    stereo: list,
    sr: int,
    nframes: int,
    words: list,
    min_gap: float,
    target_gap: float,
    frame_margin: float,
    silence_db: float,
    max_single_cut: float,
) -> list:
    """
    Returns non-overlapping cut intervals [(cut_start_sec, cut_end_sec), ...]
    that are BOTH inside a Whisper inter-word gap AND below silence_db in RMS.
    """
    thresh = db_to_amp_i16(silence_db)
    win_frames = max(1, int(sr * 0.01))  # 10ms RMS window
    cuts = []
    dur = nframes / float(sr)

    for i in range(len(words) - 1):
        prev_start, prev_end, _ = words[i]
        next_start, next_end, _ = words[i + 1]
        gap = next_start - prev_end
        if gap < min_gap:
            continue

        # Protect frame_margin on both sides of the gap so Persian tails never clip
        safe_pad = max(frame_margin, target_gap * 0.5)
        zone_s = max(0.0, prev_end + safe_pad)
        zone_e = min(dur, next_start - safe_pad)
        if zone_e - zone_s < 0.08:
            continue

        # Acoustic RMS scan: find the longest contiguous truly-silent run in [zone_s, zone_e]
        f0 = int(zone_s * sr)
        f1 = int(zone_e * sr)
        best_s = best_e = 0
        cur_s = None
        f = f0
        while f < f1:
            fe = min(f1, f + win_frames)
            if frame_rms_mono(stereo, f, fe) <= thresh:
                if cur_s is None:
                    cur_s = f
            else:
                if cur_s is not None:
                    if f - cur_s > best_e - best_s:
                        best_s, best_e = cur_s, f
                    cur_s = None
            f = fe
        if cur_s is not None and f1 - cur_s > best_e - best_s:
            best_s, best_e = cur_s, f1

        cut_len = (best_e - best_s) / float(sr)
        if cut_len < 0.08:
            continue

        # Extra inner margin around acoustic voice boundary (20ms)
        inner_pad = int(sr * 0.02)
        best_s += inner_pad
        best_e -= inner_pad
        if best_e <= best_s:
            continue
        cut_len = (best_e - best_s) / float(sr)
        if cut_len < 0.06:
            continue

        # Optionally cap single cut so dramatic pacing beats still breathe slightly
        if max_single_cut > 0 and cut_len > max_single_cut:
            mid = (best_s + best_e) // 2
            half = int((max_single_cut * sr) / 2)
            best_s = mid - half
            best_e = mid + half

        cs = round(best_s / float(sr), 4)
        ce = round(best_e / float(sr), 4)
        if ce > cs and (not cuts or cs >= cuts[-1][1]):
            cuts.append((cs, ce))

    return cuts


def splice_stereo_with_crossfade(stereo: list, sr: int, nframes: int, cuts: list, fade_ms: float = 12.0) -> tuple:
    keep = []
    cur = 0
    for cs, ce in cuts:
        s = max(cur, min(nframes, int(round(cs * sr))))
        e = max(s, min(nframes, int(round(ce * sr))))
        if s > cur:
            keep.append((cur, s))
        cur = e
    if cur < nframes:
        keep.append((cur, nframes))

    fade_n = max(1, int(sr * fade_ms / 1000.0))
    out = []
    out_frames = 0
    for idx, (ks, ke) in enumerate(keep):
        seg = stereo[2 * ks : 2 * ke]
        seg_frames = ke - ks
        if idx == 0 or out_frames < fade_n or seg_frames < fade_n:
            out.extend(seg)
            out_frames += seg_frames
        else:
            # Linear crossfade across fade_n frames between tail of out and head of seg
            base = 2 * (out_frames - fade_n)
            for j in range(fade_n):
                t = j / float(fade_n)
                ol = out[base + 2 * j]
                or_ = out[base + 2 * j + 1]
                nl = seg[2 * j]
                nr = seg[2 * j + 1]
                out[base + 2 * j] = max(-32768, min(32767, int(ol * (1.0 - t) + nl * t)))
                out[base + 2 * j + 1] = max(-32768, min(32767, int(or_ * (1.0 - t) + nr * t)))
            out.extend(seg[2 * fade_n :])
            out_frames += seg_frames - fade_n

    return out, out_frames


def make_time_mapper(cuts: list, fade_sec: float):
    """Maps an original timestamp t -> trimmed timestamp accounting for cuts + crossfades."""
    def map_t(t: float) -> float:
        removed = 0.0
        for cs, ce in cuts:
            if t <= cs:
                break
            if t >= ce:
                removed += (ce - cs) + fade_sec
            else:
                # Inside a removed silence interval: snap to splice point
                removed += (t - cs)
                break
        return max(0.0, t - removed)
    return map_t


def remap_aligned_data(aligned: dict, cuts: list, new_dur: float, fade_sec: float, new_env: list):
    mt = make_time_mapper(cuts, fade_sec)
    for cue in aligned.get("captionCues", []):
        for w in cue.get("words", []):
            ns = mt(float(w["startSec"]))
            ne = max(ns + 0.05, mt(float(w["endSec"])))
            w["startSec"] = round(min(new_dur, ns), 3)
            w["endSec"] = round(min(new_dur, ne), 3)
        if cue.get("words"):
            cs = cue["words"][0]["startSec"]
            ce = max(cs + 0.25, cue["words"][-1]["endSec"])
        else:
            cs = mt(float(cue["startSec"]))
            ce = max(cs + 0.25, mt(float(cue["endSec"])))
        cue["startSec"] = round(min(new_dur, cs), 3)
        cue["endSec"] = round(min(new_dur, ce), 3)

    cues = aligned.get("captionCues", [])
    for i in range(len(cues) - 1):
        if cues[i]["endSec"] > cues[i + 1]["startSec"]:
            cues[i]["endSec"] = max(cues[i]["startSec"] + 0.2, round(cues[i + 1]["startSec"] - 0.01, 3))

    bts = aligned.get("beatTimings", [])
    for idx, bt in enumerate(bts):
        ns = 0.0 if idx == 0 else mt(float(bt["startSec"]))
        ne = new_dur if idx == len(bts) - 1 else max(ns + 0.5, mt(float(bt["endSec"])))
        bt["startSec"] = round(min(new_dur, ns), 2)
        bt["endSec"] = round(min(new_dur, ne), 2)
    for i in range(len(bts) - 1):
        mid = round((bts[i]["endSec"] + bts[i + 1]["startSec"]) / 2.0, 2)
        bts[i]["endSec"] = mid
        bts[i + 1]["startSec"] = mid

    aligned["audioDurationSec"] = round(new_dur, 3)
    aligned["envEnvelope"] = new_env


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--audio", required=True)
    p.add_argument("--props", required=True)
    p.add_argument("--report", default="out/tightcut_report.txt")
    p.add_argument("--min-gap", type=float, default=0.48)
    p.add_argument("--target-gap", type=float, default=0.22)
    p.add_argument("--frame-margin", type=float, default=0.10)
    p.add_argument("--silence-db", type=float, default=-38.0)
    p.add_argument("--max-single-cut", type=float, default=0.65)
    p.add_argument("--fade-ms", type=float, default=12.0)
    p.add_argument("--fps", type=int, default=30)
    p.add_argument("--min-total-dur", type=float, default=20.0)
    p.add_argument("--dry-run", action="store_true")
    args = p.parse_args()

    sr, stereo, nframes = read_wav_stereo_i16(args.audio)
    orig_dur = nframes / float(sr)
    props_obj = json.load(open(args.props, encoding="utf-8"))
    aligned = props_obj["alignedData"]
    words = collect_words(aligned)

    cuts = find_safe_cuts(
        stereo=stereo,
        sr=sr,
        nframes=nframes,
        words=words,
        min_gap=args.min_gap,
        target_gap=args.target_gap,
        frame_margin=args.frame_margin,
        silence_db=args.silence_db,
        max_single_cut=args.max_single_cut,
    )
    total_cut_raw = sum(ce - cs for cs, ce in cuts)

    report_lines = [
        f"orig_dur={orig_dur:.3f}s",
        f"frame_margin={args.frame_margin:.2f}s",
        f"min_gap={args.min_gap:.2f}s",
        f"target_gap={args.target_gap:.2f}s",
        f"silence_db={args.silence_db:.1f}dB",
        f"candidate_cuts={len(cuts)}",
        f"total_cut_raw={total_cut_raw:.3f}s",
    ]

    if not cuts or total_cut_raw < 0.10:
        report_lines.append("action=skipped_no_safe_cuts")
        os.makedirs(os.path.dirname(args.report) or ".", exist_ok=True)
        open(args.report, "w", encoding="utf-8").write("\n".join(report_lines) + "\n")
        print("\n".join(report_lines))
        return

    new_stereo, new_frames = splice_stereo_with_crossfade(stereo, sr, nframes, cuts, fade_ms=args.fade_ms)
    new_dur = new_frames / float(sr)
    if new_dur < args.min_total_dur:
        report_lines.append(f"action=skipped_too_short_after_cut({new_dur:.2f}s)")
        os.makedirs(os.path.dirname(args.report) or ".", exist_ok=True)
        open(args.report, "w", encoding="utf-8").write("\n".join(report_lines) + "\n")
        print("\n".join(report_lines))
        return

    report_lines.append(f"new_dur={new_dur:.3f}s")
    report_lines.append(f"saved_sec={orig_dur - new_dur:.3f}s")
    for idx, (cs, ce) in enumerate(cuts):
        report_lines.append(f"cut_{idx}={cs:.3f}->{ce:.3f} ({ce - cs:.3f}s)")

    if args.dry_run:
        report_lines.append("action=dry_run")
    else:
        fade_sec = args.fade_ms / 1000.0
        new_env = compute_env_envelope(new_stereo, sr, new_frames, fps=args.fps)
        remap_aligned_data(aligned, cuts, new_dur, fade_sec, new_env)
        write_wav_stereo_i16(args.audio, sr, new_stereo)
        with open(args.props, "w", encoding="utf-8") as f:
            json.dump(props_obj, f, ensure_ascii=False, indent=2)
        dur_txt = os.path.join(os.path.dirname(args.audio) or ".", "audio_duration.txt")
        if os.path.exists(dur_txt):
            with open(dur_txt, "w", encoding="utf-8") as f:
                f.write(f"{new_dur:.3f}")
        report_lines.append("action=applied")

    os.makedirs(os.path.dirname(args.report) or ".", exist_ok=True)
    open(args.report, "w", encoding="utf-8").write("\n".join(report_lines) + "\n")
    print("\n".join(report_lines))


if __name__ == "__main__":
    main()
