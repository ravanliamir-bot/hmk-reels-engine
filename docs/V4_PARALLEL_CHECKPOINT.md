# HMK Reels Engine V4 — Parallel Checkpoint

- **Repo:** `ketabforooshhamid-ux/hmk-reels-engine`
- **Branch:** `main`
- **Verified Baseline HEAD:** `3306b6ba46d85461a611c9509834ad1266e6303e` (`origin/main`, pulled into local `main`)
- **Local Sync Merge:** `a78528ae3960c9ebaee8d01b3d3f139ed65e7a1f` (no GitHub Actions triggered)
- **Package:** `hmk-reels-engine` v`4.1.0` (`main`: `src/v4/index.ts`, build: `tsc -p tsconfig.v4.json --noEmit`)
- **Snapshot Date:** `2026-12-19`

## 1. Verified Directory Snapshot (`main`)

### `src/v4/`
- `HyperIndependenceReel.tsx`
- `RiggedHeroV4.tsx`
- `StoryTemplateV4.tsx`
- `V4Root.tsx`
- `VisualMetaphorReel.tsx`
- `index.ts`
- `palette.ts`
- `schema.ts`
- `brain/hamid_voice_lexicon.json`
- `brain/motion_and_taste_rules.json`
- `brain/story_patterns.json`
- `data/episode_spec_schema.json`
- `components/` (`motionTokens.ts`, `DepthCardV4.tsx`, `KineticStatPopup.tsx`, `SubtitleRhythm.tsx`, `index.ts`)

### `scripts/`
- `auto_keyword_pipeline.py`
- `bootstrap_rvc.sh`
- `gemini_key_pool.py`
- `hmk_app.py`
- `pronunciation_map.json`
- `publish_trial_reel.py`
- `qa_gate_v4.py`

## 2. Strict 3-Track Zero-Conflict Ownership Table

| Track | Owner | Owned Paths / Scope | Boundaries (DO NOT Touch) | Status | Last Commit SHA |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Track A** | Command / Integration (This Chat) | Editorial character rig, story stage, loop transition, episode text and checkpoint | No workflow or publishing changes | DONE | `a68ef26ea52e2dfb9c1e843c417283449d665ca3` |
| **Track B** | Motion Graphics UI | `src/v4/components/` (spring tokens, depth card, stat ring, RTL subtitle rhythm) | No hardcoded episode text; strict RTL Persian typography | DONE | `a68ef26ea52e2dfb9c1e843c417283449d665ca3` |
| **Track C** | Local Windows Render & QA | Remotion `1080x1920` MP4, `BelowNormal` priority, `concurrency=1`; local QA only | Zero GitHub Actions; no publishing | BLOCKED (sandbox denied Remotion localhost WebSocket) | `a68ef26ea52e2dfb9c1e843c417283449d665ca3` |

## 3. Local Verification

- **TypeScript:** PASS (`npm.cmd run build`).
- **Episode guardrails:** PASS (`حمید کتابفروش`, `trial_params: MANUAL`, no forbidden labels or Persian vocalization marks; pacing and framing thresholds pass).
- **MP4 / rendered QA:** BLOCKED; Remotion failed to connect to its local Chrome DevTools WebSocket (`EACCES 127.0.0.1:60055`). No MP4 was produced.
- **Audio mux:** Not run; the selected episode has no audio asset. The documented `Iapetus` -> `RVC HMK_v3` chain remains unchanged.
- **Python QA script:** Not run; no Python runtime is installed in this environment.

## 4. World-Class Motion Standards Bar

- **Spring Physics:** Natural spring physics only (no linear robotic fades).
- **Anticipation & Overshoot:** Subtle micro-anticipation and controlled overshoot on entrances/exits.
- **Temporal Clarity:** 60fps-grade temporal clarity rendered at 30fps.
- **Layout & Hierarchy:** Clean visual hierarchy with strict Instagram Reels safe zones.
- **Cast Lock:** Locked hero + partner cast (`RiggedHeroV4`).
- **Brand Lock:** Brand strictly `حمید کتابفروش`.
- **Publishing Lock:** Trial-only (`trial_params: MANUAL`).

## 5. Checkpoint Sync Rule

1. Run `git pull origin main` **before** starting any work.
2. Edit **only** your track's owned path(s) listed in the table above.
3. Update **only** your track's row (`Status` and `Last Commit SHA`) in this file after committing/pushing.
