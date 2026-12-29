#!/usr/bin/env python3
"""
HMK Reels Publisher (Trial or Feed)
- Attaches real cover via `cover_url` (or falls back to `thumb_offset` ms from `coverThumbOffsetMs`, default 900ms).
- Enforces idempotency / duplicate-publish lock to prevent accidental burst duplicates.
- Supports configurable graduation strategy (`SS_PERFORMANCE` or `MANUAL`) and optional `--share-to-feed`.
"""
import argparse
import hashlib
import json
import os
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

GRAPH_BASE = "https://graph.facebook.com/v21.0"
DEFAULT_LOCK_FILE = "queue/publish_lock.json"
DEFAULT_DEDUP_WINDOW_SEC = 3600


def post_json(url: str, payload: dict) -> dict:
    data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(
        url,
        data=data,
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))


def get_json(url: str) -> dict:
    with urllib.request.urlopen(url, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))


def _sha256_text(value: str) -> str:
    return hashlib.sha256(value.encode("utf-8")).hexdigest()


def load_publish_lock(lock_path: Path) -> list:
    if not lock_path.exists():
        return []
    try:
        data = json.loads(lock_path.read_text(encoding="utf-8"))
        return data if isinstance(data, list) else []
    except Exception:
        return []


def save_publish_lock(lock_path: Path, entries: list) -> None:
    lock_path.parent.mkdir(parents=True, exist_ok=True)
    tmp_path = lock_path.with_suffix(".tmp")
    tmp_path.write_text(json.dumps(entries[-200:], ensure_ascii=False, indent=2), encoding="utf-8")
    tmp_path.replace(lock_path)


def check_idempotency_lock(
    lock_path: Path,
    episode_id: str,
    video_hash: str,
    dedup_window_sec: int,
    now_ts: float | None = None,
) -> None:
    now = now_ts if now_ts is not None else time.time()
    entries = load_publish_lock(lock_path)
    for rec in entries:
        published_at = float(rec.get("published_at", 0))
        age = now - published_at
        if age < 0 or age > dedup_window_sec:
            continue
        if episode_id and rec.get("episode_id") == episode_id:
            raise RuntimeError(
                f"Duplicate publish blocked: episode_id='{episode_id}' was already published "
                f"{int(age)}s ago (window={dedup_window_sec}s, media_id={rec.get('media_id')})."
            )
        if video_hash and rec.get("video_url_sha256") == video_hash:
            raise RuntimeError(
                f"Duplicate publish blocked: identical video_url hash already published "
                f"{int(age)}s ago (window={dedup_window_sec}s, episode_id={rec.get('episode_id')})."
            )


def publish_reel(
    ig_user_id: str,
    access_token: str,
    video_url: str,
    caption: str,
    episode_id: str = "",
    cover_url: str = "",
    thumb_offset_ms: int = 900,
    strategy: str = "SS_PERFORMANCE",
    share_to_feed: bool = True,
    lock_path: Path = Path(DEFAULT_LOCK_FILE),
    dedup_window_sec: int = DEFAULT_DEDUP_WINDOW_SEC,
    timeout_sec: int = 180,
) -> dict:
    if not share_to_feed and strategy not in ("MANUAL", "SS_PERFORMANCE"):
        raise ValueError(f"Invalid trial graduation strategy: {strategy}")

    video_hash = _sha256_text(video_url)
    check_idempotency_lock(
        lock_path=lock_path,
        episode_id=episode_id,
        video_hash=video_hash,
        dedup_window_sec=dedup_window_sec,
    )

    payload: dict = {
        "media_type": "REELS",
        "video_url": video_url,
        "caption": caption,
    }
    if cover_url:
        payload["cover_url"] = cover_url
    else:
        payload["thumb_offset"] = max(0, int(thumb_offset_ms))

    if share_to_feed:
        payload["share_to_feed"] = True
    else:
        payload["trial_params"] = {"graduation_strategy": strategy}

    # 1. Create Reel container
    create_url = f"{GRAPH_BASE}/{ig_user_id}/media?access_token={urllib.parse.quote(access_token)}"
    container = post_json(create_url, payload)
    creation_id = container.get("id")
    if not creation_id:
        raise RuntimeError(f"Container creation failed: {container}")

    # 2. Poll until FINISHED
    deadline = time.time() + timeout_sec
    status_code = "IN_PROGRESS"
    while time.time() < deadline:
        check_url = (
            f"{GRAPH_BASE}/{creation_id}"
            f"?fields=status_code,status&access_token={urllib.parse.quote(access_token)}"
        )
        status = get_json(check_url)
        status_code = status.get("status_code", "UNKNOWN")
        if status_code == "FINISHED":
            break
        if status_code == "ERROR":
            raise RuntimeError(f"Instagram rejected container {creation_id}: {status}")
        time.sleep(10)

    if status_code != "FINISHED":
        raise TimeoutError(f"Container {creation_id} stuck at {status_code}")

    # 3. Publish Reel
    publish_url = f"{GRAPH_BASE}/{ig_user_id}/media_publish?access_token={urllib.parse.quote(access_token)}"
    result = post_json(publish_url, {"creation_id": creation_id})

    # 4. Record idempotency lock entry
    entries = load_publish_lock(lock_path)
    entries.append(
        {
            "episode_id": episode_id,
            "video_url_sha256": video_hash,
            "cover_mode": "cover_url" if cover_url else f"thumb_offset:{max(0, int(thumb_offset_ms))}",
            "share_to_feed": share_to_feed,
            "graduation_strategy": None if share_to_feed else strategy,
            "media_id": result.get("id"),
            "published_at": time.time(),
        }
    )
    save_publish_lock(lock_path, entries)
    return result


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--episode", required=True, help="Path to episode JSON")
    parser.add_argument("--video-url", required=True, help="Public direct HTTPS MP4 URL")
    parser.add_argument("--cover-url", default="", help="Public direct HTTPS cover PNG/JPG URL")
    parser.add_argument(
        "--thumb-offset",
        type=int,
        default=None,
        help="Fallback thumbnail offset in ms (defaults to coverThumbOffsetMs or 900)",
    )
    parser.add_argument(
        "--graduation-strategy",
        choices=["MANUAL", "SS_PERFORMANCE"],
        default="",
        help="Trial Reel graduation strategy (default: episode JSON or SS_PERFORMANCE)",
    )
    parser.add_argument(
        "--share-to-feed",
        action="store_true",
        help="Publish directly to main feed (default; omits trial_params)",
    )
    parser.add_argument(
        "--trial",
        action="store_true",
        help="Publish as a Trial Reel instead of sharing directly to main feed",
    )
    parser.add_argument("--lock-file", default=DEFAULT_LOCK_FILE, help="Idempotency lock JSON path")
    parser.add_argument(
        "--dedup-window-sec",
        type=int,
        default=DEFAULT_DEDUP_WINDOW_SEC,
        help="Seconds to block duplicate publishes of same episode/video",
    )
    parser.add_argument("--ig-user-id", default=os.environ.get("IG_USER_ID", ""))
    parser.add_argument("--token", default=os.environ.get("IG_ACCESS_TOKEN", ""))
    args = parser.parse_args()

    ep = json.loads(Path(args.episode).read_text(encoding="utf-8"))
    episode_id = str(ep.get("episode_id") or ep.get("id") or Path(args.episode).stem)
    cover_url = args.cover_url.strip() or str(ep.get("cover_url") or ep.get("coverUrl") or "").strip()
    thumb_offset_ms = (
        args.thumb_offset
        if args.thumb_offset is not None
        else int(ep.get("coverThumbOffsetMs", 900))
    )
    strategy = (
        args.graduation_strategy
        or str(ep.get("trialParams", {}).get("graduation_strategy", "")).strip()
        or "SS_PERFORMANCE"
    )
    result = publish_reel(
        ig_user_id=args.ig_user_id,
        access_token=args.token,
        video_url=args.video_url,
        caption=ep["caption"],
        episode_id=episode_id,
        cover_url=cover_url,
        thumb_offset_ms=thumb_offset_ms,
        strategy=strategy,
        share_to_feed=not args.trial,
        lock_path=Path(args.lock_file),
        dedup_window_sec=args.dedup_window_sec,
    )
    print(json.dumps(result, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
