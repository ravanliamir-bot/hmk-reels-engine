#!/usr/bin/env python3
"""
HMK V4 Locked Voiceover Pipeline:
  Gemini TTS (Iapetus, fa-IR, zero diacritics)
    -> ffmpeg pre-filter (highpass=75Hz, lowpass=14.5kHz)
    -> RVC HMK_v3 inference (rmvpe, index_rate=0.70, filter_radius=3, protect=0.33)
    -> mastering (EQ, compressor, atempo=1.10, subtle SFX, loudnorm -14.0 LUFS)

By default, fails loudly if RVC HMK_v3 is unavailable so raw Iapetus is never silently published.
Pass --allow-raw-fallback only for local visual dry-runs.
"""

import argparse
import os
import subprocess
import sys
import zipfile
from pathlib import Path


def run(cmd: list[str], cwd: Path | None = None, env: dict | None = None) -> None:
    print("RUN:", " ".join(cmd))
    subprocess.run(cmd, cwd=str(cwd) if cwd else None, env=env, check=True)



def locate_model_files(model_dir: Path, model_name: str) -> tuple[Path, Path | None]:
    """Unzip HMK_v3_model.zip if present and locate .pth + optional .index files."""
    model_dir.mkdir(parents=True, exist_ok=True)
    pths = list(model_dir.rglob(f"{model_name}*.pth"))
    if not pths:
        for zpath in model_dir.glob("*.zip"):
            print(f"Extracting {zpath} ...")
            with zipfile.ZipFile(zpath, "r") as zf:
                zf.extractall(model_dir)
        pths = list(model_dir.rglob(f"{model_name}*.pth")) or list(model_dir.rglob("*.pth"))

    if not pths:
        raise FileNotFoundError(f"No .pth model found for {model_name} in {model_dir}")

    pth_path = pths[0].resolve()
    indexes = list(model_dir.rglob(f"{model_name}*.index")) or list(model_dir.rglob("*.index"))
    index_path = indexes[0].resolve() if indexes else None
    return pth_path, index_path


def run_rvc_inference(
    input_wav: Path,
    output_wav: Path,
    rvc_repo: Path,
    rvc_python: Path,
    pth_path: Path,
    index_path: Path | None,
    f0_method: str,
    index_rate: float,
    filter_radius: int,
    protect: float,
    f0_up_key: int,
) -> None:
    env = os.environ.copy()
    env["weight_root"] = str(pth_path.parent)
    env["index_root"] = str(index_path.parent if index_path else pth_path.parent)
    env["rmvpe_root"] = str((rvc_repo / "assets" / "rmvpe").resolve())

    infer_script = next(
        (p for p in [rvc_repo / "tools" / "infer_cli.py", rvc_repo / "tools" / "cmd" / "infer_cli.py", rvc_repo / "infer_cli.py"] if p.exists()),
        None,
    )
    if infer_script is not None:
        cmd = [
            str(rvc_python.absolute()),
            str(infer_script.resolve()),
            "--f0up_key", str(f0_up_key),
            "--input_path", str(input_wav.resolve()),
            "--index_path", str(index_path.resolve()) if index_path else "",
            "--f0method", f0_method,
            "--opt_path", str(output_wav.resolve()),
            "--model_name", pth_path.name,
            "--index_rate", str(index_rate),
            "--device", "cpu",
            "--is_half", "False",
            "--filter_radius", str(filter_radius),
            "--resample_sr", "0",
            "--rms_mix_rate", "0.25",
            "--protect", str(protect),
        ]
        run(cmd, cwd=rvc_repo, env=env)
        return

    print(f"infer_cli.py not found in {rvc_repo}; invoking infer.modules.vc.modules.VC directly.")
    inline_code = (
        "import os, sys, soundfile as sf\n"
        "from configs.config import Config\n"
        "from infer.modules.vc.modules import VC\n"
        "config = Config()\n"
        "config.device = 'cpu'\n"
        "config.is_half = False\n"
        "vc = VC(config)\n"
        f"vc.get_vc({pth_path.name!r})\n"
        "info, (tgt_sr, audio_opt) = vc.vc_single(\n"
        "    0,\n"
        f"    {str(input_wav.resolve())!r},\n"
        f"    {f0_up_key},\n"
        "    None,\n"
        f"    {f0_method!r},\n"
        f"    {str(index_path.resolve()) if index_path else ''!r},\n"
        "    '',\n"
        f"    {index_rate},\n"
        f"    {filter_radius},\n"
        "    0,\n"
        "    0.25,\n"
        f"    {protect},\n"
        ")\n"
        "print('RVC VC info:', info)\n"
        f"sf.write({str(output_wav.resolve())!r}, audio_opt, tgt_sr)\n"
    )
    run([str(rvc_python.absolute()), "-c", inline_code], cwd=rvc_repo, env=env)


def master_audio(
    source_wav: Path,
    master_wav: Path,
    tempo: float,
    sfx_dir: Path | None = None,
) -> None:
    cleaned = master_wav.parent / "voice_clean.wav"
    run([
        "ffmpeg", "-y", "-i", str(source_wav),
        "-af", (
            "equalizer=f=180:width_type=o:width=1.2:g=2.2,"
            "equalizer=f=420:width_type=o:width=1.0:g=-1.5,"
            "equalizer=f=3200:width_type=o:width=1.2:g=1.8,"
            "acompressor=threshold=-18dB:ratio=3:attack=8:release=80:makeup=3,"
            f"atempo={tempo:.2f}"
        ),
        "-ar", "48000", "-ac", "2",
        str(cleaned),
    ])

    thud = (sfx_dir / "sfx_thud.wav") if sfx_dir else None
    whoosh = (sfx_dir / "sfx_whoosh.wav") if sfx_dir else None
    tick = (sfx_dir / "sfx_tick.wav") if sfx_dir else None

    if thud and whoosh and tick and thud.exists() and whoosh.exists() and tick.exists():
        run([
            "ffmpeg", "-y",
            "-i", str(cleaned),
            "-i", str(thud),
            "-i", str(whoosh),
            "-i", str(tick),
            "-filter_complex", (
                "[1:a]adelay=100|100[s1];"
                "[2:a]adelay=3500|3500[s2];"
                "[2:a]adelay=14500|14500[s3];"
                "[3:a]adelay=26500|26500[s4];"
                "[0:a][s1][s2][s3][s4]amix=inputs=5:duration=first:normalize=0,"
                "loudnorm=I=-14.0:TP=-1.0:LRA=9[aout]"
            ),
            "-map", "[aout]",
            "-ar", "48000", "-ac", "2",
            str(master_wav),
        ])
    else:
        run([
            "ffmpeg", "-y", "-i", str(cleaned),
            "-af", "loudnorm=I=-14.0:TP=-1.0:LRA=9",
            "-ar", "48000", "-ac", "2",
            str(master_wav),
        ])


def main() -> None:
    parser = argparse.ArgumentParser(description="HMK V4 RVC HMK_v3 Voiceover Pipeline")
    parser.add_argument("--input-pcm", default="out/voice_raw.pcm")
    parser.add_argument("--output-wav", default="out/audio_master.wav")
    parser.add_argument("--rvc-repo", default=os.environ.get("HMK_RVC_REPO", "./rvc_repo"))
    parser.add_argument("--rvc-venv", default=os.environ.get("HMK_RVC_VENV", "./rvc_infer_env"))
    parser.add_argument("--model-dir", default=os.environ.get("HMK_MODEL_DIR", "./downloads/rvc_model_v3"))
    parser.add_argument("--model-name", default=os.environ.get("HMK_MODEL_NAME" , "HMK_v3"))
    parser.add_argument("--f0-method", default="rmvpe")
    parser.add_argument("--index-rate", type=float, default=0.70)
    parser.add_argument("--filter-radius", type=int, default=3)
    parser.add_argument("--protect", type=float, default=0.33)
    parser.add_argument("--f0-up-key", type=int, default=0)
    parser.add_argument("--tempo", type=float, default=1.10)
    parser.add_argument("--sfx-dir", default="out")
    parser.add_argument("--allow-raw-fallback", action="store_true")
    args = parser.parse_args()

    input_pcm = Path(args.input_pcm)
    output_wav = Path(args.output_wav)
    output_wav.parent.mkdir(parents=True, exist_ok=True)
    if not input_pcm.exists():
        raise FileNotFoundError(f"Missing raw TTS PCM file: {input_pcm}")

    # Step 1: Pre-filter raw Gemini TTS Iapetus PCM (anti-noise locked range)
    prefiltered_wav = output_wav.parent / "voice_prefiltered.wav"
    run([
        "ffmpeg", "-y",
        "-f", "s16le", "-ar", "24000", "-ac", "1",
        "-i", str(input_pcm),
        "-af", "highpass=f=75,lowpass=f=11000",
        "-ar", "24000", "-ac", "1",
        str(prefiltered_wav),
    ])

    # Step 2: RVC HMK_v3 voice conversion
    rvc_out = output_wav.parent / "voice_rvc_hmk_v3.wav"
    rvc_repo = Path(args.rvc_repo)
    rvc_python = Path(args.rvc_venv) / "bin" / "python"
    model_dir = Path(args.model_dir)

    try:
        if not rvc_python.exists():
            raise FileNotFoundError(f"RVC Python venv not found: {rvc_python}")
        pth_path, index_path = locate_model_files(model_dir, args.model_name)
        print(f"Using RVC model: {pth_path} | index: {index_path}")
        run_rvc_inference(
            input_wav=prefiltered_wav,
            output_wav=rvc_out,
            rvc_repo=rvc_repo,
            rvc_python=rvc_python,
            pth_path=pth_path,
            index_path=index_path,
            f0_method=args.f0_method,
            index_rate=args.index_rate,
            filter_radius=args.filter_radius,
            protect=args.protect,
            f0_up_key=args.f0_up_key,
        )
        source_for_master = rvc_out
    except Exception as exc:
        if not args.allow_raw_fallback:
            print(f"::error::RVC HMK_v3 conversion failed (raw fallback blocked): {exc}", file=sys.stderr)
            raise
        print(f"::warning::RVC unavailable, using raw Iapetus fallback for dry-run: {exc}")
        source_for_master = prefiltered_wav

    # Step 3: Final EQ + compression + tempo=1.10 + subtle SFX + -14.0 LUFS mastering
    master_audio(
        source_wav=source_for_master,
        master_wav=output_wav,
        tempo=args.tempo,
        sfx_dir=Path(args.sfx_dir) if args.sfx_dir else None,
    )
    print(f"Mastered voiceover ready: {output_wav}")


if __name__ == "__main__":
    main()
