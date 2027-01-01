import React, { useMemo } from "react";
import { evolvePath } from "@remotion/paths";
import {
  AbsoluteFill,
  getInputProps,
  Composition,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { HMK_THEME, HmkCoverPaletteId, hexToRgbString, resolveHmkEditorialPalette } from "./hmkThemeConfig";
import { HMK_LOCKED_SCRIPT, type HmkScriptBeat } from "./hmkScriptConfig";
import { ActorV2Keyframe, HmkActorRigV2 } from "./HmkActorRigV2";
import { HmkBrandSignatureHook } from "./HmkBrandSignatureHook";
import { HmkCoverOverlay } from "./HmkCoverStill";
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { HMK_V2_FONT, HMK_V2_FONT_CSS, HmkBrandBadgeV2 } from "./HmkKineticTypeV2";
import { CameraCut, HmkSceneStageV2, NARRATIVE_CAMERA } from "./HmkSceneStageV2";
import { HmkTherapeuticRescuer } from "./HmkTherapeuticRescuer";
import { HmkVisualMetaphor } from "./HmkVisualMetaphor";
import envData from "./ep21_savior_env.json";

export const EP21_FPS = 30;
const LEAD_FRAMES = 5; // Visual anticipation (~0.17s ahead of audio hit)
export const EP21_TOTAL_FRAMES = Math.round((HMK_LOCKED_SCRIPT.durationSec ?? 45) * EP21_FPS);

export interface HmkAlignedBeatTiming {
  beatIndex: number;
  startSec: number;
  endSec: number;
  text: string;
}

export interface HmkAlignedData {
  mode?: string;
  audioDurationSec?: number;
  whisperWordCount?: number;
  beatTimings?: HmkAlignedBeatTiming[];
  captionCues?: CaptionCue[];
  envEnvelope?: number[];
}

export interface Ep21Props {
  alignedData?: HmkAlignedData;
}

const f = (sec: number) => Math.round(sec * EP21_FPS);

function buildCaptionCuesFromBeats(beats: HmkScriptBeat[]): CaptionCue[] {
  const cues: CaptionCue[] = [];
  for (const beat of beats) {
    const words = beat.voText.trim().split(/\s+/).filter(Boolean);
    const chunks: string[] = [];
    let current: string[] = [];
    for (const w of words) {
      current.push(w);
      const endsPhrase = /[.,،؟!؛…]$/.test(w);
      if (current.length >= 5 || (endsPhrase && current.length >= 2)) {
        chunks.push(current.join(" "));
        current = [];
      }
    }
    if (current.length > 0) chunks.push(current.join(" "));

    const totalWeight = chunks.reduce((acc, c) => acc + Math.max(4, c.length), 0);
    const span = Math.max(0.5, beat.endSec - beat.startSec);
    let cursor = beat.startSec;
    chunks.forEach((text, idx) => {
      const share = (Math.max(4, text.length) / totalWeight) * span;
      const endSec = idx === chunks.length - 1 ? beat.endSec : cursor + share;
      cues.push({
        startSec: Number(cursor.toFixed(2)),
        endSec: Number(Math.max(cursor + 0.30, endSec - 0.03).toFixed(2)),
        text,
        emphasis: beat.id === "hook" || beat.id === "sign2" || beat.id === "reframe",
      });
      cursor = endSec;
    });
  }
  return cues;
}

function resolveBeats(alignedData?: HmkAlignedData): HmkScriptBeat[] {
  const timings = alignedData?.beatTimings;
  if (!timings || timings.length === 0) return HMK_LOCKED_SCRIPT.beats;
  return HMK_LOCKED_SCRIPT.beats.map((beat, idx) => {
    const match = timings.find((t) => t.beatIndex === idx);
    if (!match) return beat;
    return {
      ...beat,
      startSec: match.startSec,
      endSec: Math.max(match.startSec + 0.5, match.endSec),
    };
  });
}

const getBeatAtSec = (beats: HmkScriptBeat[], sec: number): HmkScriptBeat => {
  return (
    beats.find((b) => sec >= b.startSec && sec < b.endSec) ??
    beats[beats.length - 1]
  );
};

function buildCameraCuts(beats: HmkScriptBeat[], totalFrames: number): CameraCut[] {
  const hook = beats[0];
  const sign1 = beats[1] ?? hook;
  const sign2 = beats[2] ?? sign1;
  const sign3 = beats[3] ?? sign2;
  const reframe = beats[4] ?? sign3;
  return [
    NARRATIVE_CAMERA.hookLock(f(hook.startSec), f(sign1.startSec)),
    NARRATIVE_CAMERA.explainingPan(f(sign1.startSec), f(sign2.startSec)),
    NARRATIVE_CAMERA.claustrophobicPressure(f(sign2.startSec), f(sign3.endSec)),
    NARRATIVE_CAMERA.clarityRelease(f(reframe.startSec), totalFrames),
  ];
}

function mapBeatEmotionToActor(emotion: HmkScriptBeat["emotion"]): ActorV2Keyframe["emotion"] {
  if (emotion === "anger") return "angry";
  if (emotion === "depression") return "depressed";
  if (emotion === "despair") return "numb";
  if (emotion === "insight") return "clarity";
  if (emotion === "calm" || emotion === "acceptance") return "explaining";
  return "anxious";
}

function buildActorKeyframes(beats: HmkScriptBeat[], totalFrames: number): ActorV2Keyframe[] {
  const s0 = f(beats[0]?.startSec ?? 0);
  const s1 = f(beats[1]?.startSec ?? 8);
  const s2 = f(beats[2]?.startSec ?? 18);
  const s3 = f(beats[3]?.startSec ?? 30);
  const s4 = f(beats[4]?.startSec ?? 40);

  const e0 = mapBeatEmotionToActor(beats[0]?.emotion ?? "anxiety");
  const e1 = mapBeatEmotionToActor(beats[1]?.emotion ?? "calm");
  const e2 = mapBeatEmotionToActor(beats[2]?.emotion ?? "anger");
  const e3 = mapBeatEmotionToActor(beats[3]?.emotion ?? "despair");
  const e4 = mapBeatEmotionToActor(beats[4]?.emotion ?? "insight");

  const pt = (a: number, b: number, r: number) => Math.round(a + (b - a) * r);

  return [
    // Beat 0: Hook — sharp alert anticipation -> reaching forward
    { frame: s0, emotion: e0, stageX: 0, stageY: 0, facingDeg: -14, handPose: "closed", spineBendDeg: 10, headPitchDeg: 8, leftArmDeg: 26, rightArmDeg: -46, heartGlow: 0.96 },
    { frame: pt(s0, s1, 0.35), emotion: e0, stageX: 52, stageY: -10, facingDeg: 16, handPose: "reach", spineBendDeg: -6, headPitchDeg: -6, leftArmDeg: 54, rightArmDeg: -24, heartGlow: 0.94 },
    { frame: pt(s0, s1, 0.72), emotion: e0, stageX: -30, stageY: 4, facingDeg: -8, handPose: "temple", spineBendDeg: 12, headPitchDeg: 10, leftArmDeg: 32, rightArmDeg: -64, heartGlow: 0.90 },

    // Beat 1: Explaining / Shift — wide left step + open palms + emphasis nod
    { frame: s1, emotion: e1, stageX: -142, stageY: 10, facingDeg: 20, handPose: "open", spineBendDeg: 8, headPitchDeg: 6, leftArmDeg: 20, rightArmDeg: -72, heartGlow: 0.88 },
    { frame: pt(s1, s2, 0.42), emotion: e1, stageX: -95, stageY: -12, facingDeg: 8, handPose: "reach", spineBendDeg: -4, headPitchDeg: -6, leftArmDeg: 60, rightArmDeg: -36, heartGlow: 0.86 },
    { frame: pt(s1, s2, 0.78), emotion: e1, stageX: -18, stageY: 6, facingDeg: -10, handPose: "open", spineBendDeg: 6, headPitchDeg: 4, leftArmDeg: 44, rightArmDeg: -48, heartGlow: 0.82 },

    // Beat 2: Tension / Sharp confrontation — right surge + fist + dramatic turn
    { frame: s2, emotion: e2, stageX: 146, stageY: -14, facingDeg: -22, handPose: "fist", spineBendDeg: -12, headPitchDeg: -10, leftArmDeg: 64, rightArmDeg: -64, heartGlow: 1.0 },
    { frame: pt(s2, s3, 0.38), emotion: e2, stageX: 88, stageY: 8, facingDeg: -10, handPose: "temple", spineBendDeg: 14, headPitchDeg: 12, leftArmDeg: 42, rightArmDeg: -76, heartGlow: 0.96 },
    { frame: pt(s2, s3, 0.74), emotion: e2, stageX: 24, stageY: -6, facingDeg: 12, handPose: "fist", spineBendDeg: -6, headPitchDeg: -4, leftArmDeg: 52, rightArmDeg: -40, heartGlow: 0.92 },

    // Beat 3: Heavy emotional cost — deep slump, downcast, slow reach up
    { frame: s3, emotion: e3, stageX: -110, stageY: 18, facingDeg: 16, handPose: "temple", spineBendDeg: 24, headPitchDeg: 24, leftArmDeg: 14, rightArmDeg: -16, heartGlow: 0.62 },
    { frame: pt(s3, s4, 0.45), emotion: e3, stageX: -52, stageY: 12, facingDeg: 6, handPose: "reach", spineBendDeg: 16, headPitchDeg: 14, leftArmDeg: 36, rightArmDeg: -50, heartGlow: 0.74 },
    { frame: pt(s3, s4, 0.80), emotion: e3, stageX: -10, stageY: 2, facingDeg: -6, handPose: "closed", spineBendDeg: 8, headPitchDeg: 6, leftArmDeg: 24, rightArmDeg: -24, heartGlow: 0.80 },

    // Beat 4: Clarity / Loop bridge — lifted chest, wide open release back to frame 0
    { frame: s4, emotion: e4, stageX: 0, stageY: -12, facingDeg: 0, handPose: "open", spineBendDeg: -10, headPitchDeg: -12, leftArmDeg: 46, rightArmDeg: -46, heartGlow: 1.0 },
    { frame: pt(s4, totalFrames, 0.52), emotion: e4, stageX: 26, stageY: -4, facingDeg: 10, handPose: "reach", spineBendDeg: -4, headPitchDeg: -6, leftArmDeg: 38, rightArmDeg: -38, heartGlow: 0.98 },
    { frame: Math.max(s4 + 1, totalFrames - Math.round(EP21_FPS * 0.4)), emotion: e4, stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", spineBendDeg: -2, headPitchDeg: -4, leftArmDeg: 30, rightArmDeg: -30, heartGlow: 0.96 },
    { frame: Math.max(s4 + 2, totalFrames), emotion: e0, stageX: 0, stageY: 0, facingDeg: -10, handPose: "closed", heartGlow: 0.96 },
  ];
}

function getInterpolatedStagePos(
  frame: number,
  keyframes: ActorV2Keyframe[],
  beats: HmkScriptBeat[]
): { x: number; y: number; color: string } {
  let x = 0;
  let y = 0;
  for (let i = 0; i < keyframes.length - 1; i++) {
    const a = keyframes[i];
    const b = keyframes[i + 1];
    if (frame >= a.frame && frame <= b.frame) {
      const p = interpolate(frame, [a.frame, b.frame], [0, 1], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      x = interpolate(p, [0, 1], [a.stageX ?? 0, b.stageX ?? 0]);
      y = interpolate(p, [0, 1], [a.stageY ?? 0, b.stageY ?? 0]);
      break;
    }
  }
  const sec = frame / EP21_FPS;
  const beat = getBeatAtSec(beats, sec);
  const color =
    beat.emotion === "anxiety" || beat.emotion === "anger"
      ? "249, 115, 22"
      : beat.emotion === "depression" || beat.emotion === "despair"
      ? "59, 130, 246"
      : "251, 191, 36";
  return { x, y, color };
}

const ThemeMinimalChecklist: React.FC<{
  frame: number;
  beats: HmkScriptBeat[];
  totalFrames: number;
}> = ({ frame, beats, totalFrames }) => {
  if (!HMK_THEME.clShow) return null;
  const sec = frame / EP21_FPS;
  const signs = beats.filter(
    (b) => b.id === "sign1" || b.id === "sign2" || b.id === "sign3"
  );
  const showStart = Math.max(0, f(signs[0]?.startSec ?? 4) - LEAD_FRAMES);
  const showEnd = totalFrames - 6;
  if (frame < showStart || frame > showEnd) return null;

  const opacity = interpolate(
    frame,
    [showStart, showStart + 5, showEnd - 6, showEnd],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const accentRgb = hexToRgbString(HMK_THEME.cardAccent);
  const alpha = Math.max(0.18, Math.min(0.9, HMK_THEME.cardAlpha / 100));

  return (
    <div
      style={{
        position: "absolute",
        left: HMK_THEME.cl.x,
        top: HMK_THEME.cl.y,
        width: 485,
        padding: HMK_THEME.clStyle === "minimal" ? "14px 18px" : "18px 22px",
        borderRadius: 18,
        background:
          HMK_THEME.clStyle === "minimal"
            ? `rgba(7, 18, 16, 0.78)`
            : `rgba(14, 18, 24, ${Math.max(0.75, alpha)})`,
        border:
          HMK_THEME.clStyle === "minimal"
            ? `1px solid rgba(${accentRgb}, 0.35)`
            : `1.5px solid rgba(${accentRgb}, 0.65)`,
        backdropFilter: "blur(10px)",
        opacity,
        direction: "rtl",
        textAlign: "right",
        fontFamily: HMK_V2_FONT,
        pointerEvents: "none",
        zIndex: 25,
      }}
    >
      <div
        style={{
          fontSize: 25,
          fontWeight: 900,
          color: HMK_THEME.cardAccent,
          marginBottom: 8,
        }}
      >
        {HMK_LOCKED_SCRIPT.checklistHeader ?? "۳ نشونه"}
      </div>
      {signs.map((item) => {
        const active = sec >= item.startSec && sec < item.endSec;
        const done = sec >= item.endSec;
        return (
          <div
            key={item.id}
            style={{
              fontSize: active ? 25 : 21,
              fontWeight: active || done ? 800 : 500,
              color: active
                ? "#FFFFFF"
                : done
                ? HMK_THEME.cardAccent
                : "rgba(226, 232, 240, 0.42)",
              padding: "4px 0",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <svg
              width={24}
              height={24}
              viewBox="0 0 22 22"
              style={{ flexShrink: 0 }}
            >
              <circle
                cx="11"
                cy="11"
                r="9"
                fill={done ? `rgba(${accentRgb}, 0.16)` : "none"}
                stroke={
                  done || active
                    ? HMK_THEME.cardAccent
                    : "rgba(226, 232, 240, 0.35)"
                }
                strokeWidth="1.8"
              />
              {active && !done && (
                <circle
                  cx="11"
                  cy="11"
                  r={3.2 + 0.8 * Math.sin(frame * 0.2)}
                  fill="#FFFFFF"
                />
              )}
              {done && (() => {
                const tickD = "M 6.2 11.4 L 9.6 14.8 L 16.0 7.4";
                const doneFrame = f(item.endSec);
                const tickProgress = interpolate(
                  frame,
                  [doneFrame, doneFrame + 12],
                  [0, 1],
                  {
                    easing: Easing.bezier(0.22, 1, 0.36, 1),
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }
                );
                const evo = evolvePath(tickProgress, tickD);
                return (
                  <path
                    d={tickD}
                    fill="none"
                    stroke={HMK_THEME.cardAccent}
                    strokeWidth="2.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray={evo.strokeDasharray}
                    strokeDashoffset={evo.strokeDashoffset}
                  />
                );
              })()}
            </svg>
            <span style={{ lineHeight: 1.35 }}>{item.subtitle}</span>
          </div>
        );
      })}
    </div>
  );
};

const ThemeSpotlightCard: React.FC<{
  frame: number;
  fps: number;
  beats: HmkScriptBeat[];
}> = ({ frame, fps, beats }) => {
  const sec = frame / EP21_FPS;
  const beat = getBeatAtSec(beats, sec);
  if (beat.id === "reframe") return null;

  const enterFrame = Math.max(0, f(beat.startSec) - LEAD_FRAMES);
  const exitFrame = Math.max(enterFrame + 10, f(beat.endSec) - 2);
  const enter = spring({
    frame: Math.max(0, frame - enterFrame),
    fps,
    config: { damping: 18, stiffness: 230 },
  });
  const fadeOut = interpolate(frame, [exitFrame - 6, exitFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = Math.min(enter, fadeOut);
  const accentRgb = hexToRgbString(HMK_THEME.cardAccent);

  return (
    <div
      style={{
        position: "absolute",
        left: 110,
        top: 1095,
        width: 860,
        padding: "24px 30px",
        borderRadius: 22,
        background: `rgba(7, 18, 16, 0.86)`,
        border: `1.5px solid rgba(${accentRgb}, 0.55)`,
        boxShadow: `0 18px 46px rgba(0, 0, 0, 0.45), 0 0 28px rgba(${accentRgb}, 0.16)`,
        backdropFilter: "blur(14px)",
        opacity,
        transform: `translateY(${interpolate(enter, [0, 1], [18, 0])}px)`,
        direction: "rtl",
        textAlign: "right",
        fontFamily: HMK_V2_FONT,
        pointerEvents: "none",
        zIndex: 30,
      }}
    >
      {beat.title && (
        <div
          style={{
            fontSize: 24,
            fontWeight: 800,
            color: HMK_THEME.cardAccent,
            marginBottom: 6,
          }}
        >
          {beat.title}
        </div>
      )}
      <div
        style={{
          fontSize: 38,
          fontWeight: 900,
          color: "#F8FAFC",
          lineHeight: 1.38,
        }}
      >
        {beat.subtitle}
      </div>
    </div>
  );
};

const OPENER_END_FRAME = 120; // 0..4s @ 30fps

const HmkKineticTypographyOpener: React.FC<{
  frame: number;
  fps: number;
  topic: string;
  hookSubtitle: string;
}> = ({ frame, fps, topic, hookSubtitle }) => {
  if (frame > OPENER_END_FRAME) return null;
  const lines = topic
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  const exitOpacity = interpolate(
    frame,
    [OPENER_END_FRAME - 14, OPENER_END_FRAME],
    [1, 0],
    {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const barProgress = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 18, stiffness: 190 },
  });

  const subProgress = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: { damping: 20, stiffness: 170 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#f6f4f0",
        opacity: exitOpacity,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "0 84px 220px 84px",
        pointerEvents: "none",
        zIndex: 28,
      }}
    >
      <div
        dir="rtl"
        lang="fa"
        style={{
          width: "100%",
          maxWidth: 912,
          fontFamily: HMK_V2_FONT,
          textAlign: "right",
        }}
      >
        <div
          style={{
            width: 72,
            height: 4,
            borderRadius: 99,
            backgroundColor: "#3b6275",
            marginBottom: 32,
          }}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          {lines.map((line, idx) => {
            const p = spring({
              frame: Math.max(0, frame - idx * 4),
              fps,
              config: { damping: 19, stiffness: 210 },
            });
            const y = interpolate(p, [0, 1], [34, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const isEmphasis = idx === lines.length - 1;
            return (
              <div
                key={`${idx}-${line}`}
                style={{
                  fontSize: isEmphasis ? 74 : 66,
                  fontWeight: 900,
                  lineHeight: 1.32,
                  color: isEmphasis ? "#1c2630" : "rgba(28, 38, 48, 0.86)",
                  opacity: Math.min(1, p * 1.15),
                  transform: `translateY(${y.toFixed(1)}px)`,
                  transformOrigin: "center center",
                }}
              >
                {line}
              </div>
            );
          })}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginTop: 34,
          }}
        >
          <div
            style={{
              width: `${interpolate(barProgress, [0, 1], [0, 176]).toFixed(1)}px`,
              height: 7,
              borderRadius: 99,
              backgroundColor: "#3b6275",
            }}
          />
          <div
            style={{
              width: `${interpolate(barProgress, [0, 1], [0, 56]).toFixed(1)}px`,
              height: 7,
              borderRadius: 99,
              backgroundColor: "#9a7852",
            }}
          />
        </div>

        {hookSubtitle && (
          <div
            style={{
              marginTop: 24,
              fontSize: 32,
              fontWeight: 700,
              lineHeight: 1.45,
              color: "#3b6275",
              opacity: Math.min(1, subProgress),
              transform: `translateY(${interpolate(subProgress, [0, 1], [16, 0]).toFixed(1)}px)`,
              transformOrigin: "center center",
            }}
          >
            {hookSubtitle}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

const HmkContrastCardOpener: React.FC<{
  frame: number;
  fps: number;
  hookSubtitle: string;
  realityLine: string;
}> = ({ frame, fps, hookSubtitle, realityLine }) => {
  if (frame > OPENER_END_FRAME) return null;

  const exitOpacity = interpolate(
    frame,
    [OPENER_END_FRAME - 14, OPENER_END_FRAME],
    [1, 0],
    {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const c1Enter = spring({
    frame: Math.max(0, frame - 2),
    fps,
    config: { damping: 19, stiffness: 210 },
  });
  const c2Enter = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: { damping: 18, stiffness: 200 },
  });
  // Dim-Non-Active handoff: card 1 dims to 0.35 once card 2 takes focus
  const card1Focus = interpolate(frame, [24, 40], [1.0, 0.35], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const card2Focus = interpolate(frame, [24, 40], [0.35, 1.0], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#edf3f1",
        opacity: exitOpacity,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "0 72px 230px 72px",
        gap: 28,
        pointerEvents: "none",
        zIndex: 28,
      }}
    >
      <div
        dir="rtl"
        lang="fa"
        style={{
          width: "100%",
          maxWidth: 936,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1.5px solid rgba(20, 38, 43, 0.14)",
          paddingBottom: 18,
          marginBottom: 4,
          fontFamily: HMK_V2_FONT,
          fontSize: 24,
          fontWeight: 700,
          color: "#2e6058",
        }}
      >
        <span>دلبستگی اضطرابی-اجتنابی</span>
        <span style={{ color: "#a6633c" }}>روان‌درمانی کوتاه‌مدت فشرده</span>
      </div>

      <div
        dir="rtl"
        lang="fa"
        style={{
          width: "100%",
          maxWidth: 936,
          padding: "38px 42px",
          borderRadius: 22,
          backgroundColor: "#ffffff",
          border: "1.5px solid rgba(20, 38, 43, 0.14)",
          boxShadow: "0 10px 28px rgba(20, 38, 43, 0.06)",
          fontFamily: HMK_V2_FONT,
          textAlign: "right",
          opacity: Math.min(c1Enter, card1Focus),
          transform: `translateY(${interpolate(c1Enter, [0, 1], [28, 0]).toFixed(1)}px)`,
          transformOrigin: "center center",
        }}
      >
        <div
          style={{
            fontSize: 28,
            fontWeight: 800,
            color: "#2e6058",
            marginBottom: 12,
          }}
        >
          ظاهراً
        </div>
        <div
          style={{
            fontSize: 50,
            fontWeight: 800,
            color: "#14262b",
            lineHeight: 1.38,
          }}
        >
          {hookSubtitle}
        </div>
      </div>

      <div
        dir="rtl"
        lang="fa"
        style={{
          width: "100%",
          maxWidth: 936,
          padding: "38px 42px",
          borderRadius: 22,
          backgroundColor: "#14262b",
          borderRight: "8px solid #c87d4b",
          boxShadow: "0 14px 32px rgba(20, 38, 43, 0.14)",
          fontFamily: HMK_V2_FONT,
          textAlign: "right",
          opacity: Math.min(c2Enter, card2Focus),
          transform: `translateY(${interpolate(c2Enter, [0, 1], [28, 0]).toFixed(1)}px)`,
          transformOrigin: "center center",
        }}
      >
        <div
          style={{
            fontSize: 28,
            fontWeight: 800,
            color: "#e2a274",
            marginBottom: 12,
          }}
        >
          واقعیت اینه
        </div>
        <div
          style={{
            fontSize: 50,
            fontWeight: 900,
            color: "#f7faf9",
            lineHeight: 1.38,
          }}
        >
          {realityLine}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Ep21_SaviorComplex: React.FC<Ep21Props> = ({ alignedData }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const beats = useMemo(() => resolveBeats(alignedData), [alignedData]);
  const captionCues = useMemo<CaptionCue[]>(
    () =>
      alignedData?.captionCues && alignedData.captionCues.length > 0
        ? alignedData.captionCues
        : buildCaptionCuesFromBeats(beats),
    [alignedData, beats]
  );
  const cameraCuts = useMemo(
    () => buildCameraCuts(beats, durationInFrames),
    [beats, durationInFrames]
  );
  const actorKeyframes = useMemo(
    () => buildActorKeyframes(beats, durationInFrames),
    [beats, durationInFrames]
  );
  const liveEnvelope =
    alignedData?.envEnvelope && alignedData.envEnvelope.length > 0
      ? alignedData.envEnvelope
      : envData;

  const sec = frame / fps;
  const activeBeat = getBeatAtSec(beats, sec);
  const rawPos = getInterpolatedStagePos(frame, actorKeyframes, beats);
  // Seamless visual loop return over the final 0.4s back to frame 0 state
  const loopWindowFrames = Math.max(6, Math.round(fps * 0.4));
  const loopBlend = interpolate(
    frame,
    [Math.max(0, durationInFrames - loopWindowFrames), durationInFrames - 1],
    [0, 1],
    {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const parseRgb = (rgb: string): [number, number, number] => {
    const parts = rgb.split(",").map((v) => Number(v.trim()));
    return [parts[0] || 251, parts[1] || 191, parts[2] || 36];
  };
  const hookRgb = parseRgb(getInterpolatedStagePos(0, actorKeyframes, beats).color);
  const curRgb = parseRgb(rawPos.color);
  const blendedColor = [
    Math.round(interpolate(loopBlend, [0, 1], [curRgb[0], hookRgb[0]])),
    Math.round(interpolate(loopBlend, [0, 1], [curRgb[1], hookRgb[1]])),
    Math.round(interpolate(loopBlend, [0, 1], [curRgb[2], hookRgb[2]])),
  ].join(", ");
  const pos = {
    x: interpolate(loopBlend, [0, 1], [rawPos.x, 0]),
    y: interpolate(loopBlend, [0, 1], [rawPos.y, 0]),
    color: blendedColor,
  };
  const heartX = 540 + pos.x;
  const heartY = 760 + pos.y;
  // 2.88s (f86) subtle pattern-interrupt pulse before first cut to lower 3s skip rate
  const hookPulse = interpolate(frame, [80, 86, 94], [1, 1.032, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Distinct visual framing shift on Beat 2 (sign1) & Beat 3 (sign2) to stop 6-15s drop-off
  const b1 = beats[1];
  const b2 = beats[2];
  const sign1StartF = b1 ? f(b1.startSec) : Math.round(fps * 4);
  const sign1EndF = b1 ? f(b1.endSec) : Math.round(fps * 11);
  const sign2StartF = b2 ? f(b2.startSec) : sign1EndF;
  const sign2EndF = b2 ? f(b2.endSec) : Math.round(fps * 19);
  const smoothWin = (startF: number, endF: number, ramp = 10) => {
    if (endF <= startF + 2) return 0;
    const r = Math.min(ramp, Math.floor((endF - startF) / 2));
    return interpolate(
      frame,
      [startF, startF + r, endF - r, endF],
      [0, 1, 1, 0],
      {
        easing: Easing.inOut(Easing.cubic),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    );
  };
  const sign1Weight = smoothWin(sign1StartF, sign1EndF, 10);
  const sign2Weight = smoothWin(sign2StartF, sign2EndF, 10);
  const beatShiftX = (-36 * sign1Weight + 36 * sign2Weight) * (1 - loopBlend);
  const beatShiftY = 0;
  const beatScaleBoost = 1 + (0.02 * sign1Weight + 0.04 * sign2Weight) * (1 - loopBlend);
  const tensionTintOp = Number(((0.22 * sign2Weight) * (1 - loopBlend)).toFixed(3));
  const amberShiftOp = Number(((0.18 * sign1Weight) * (1 - loopBlend)).toFixed(3));

  const openerMode = HMK_THEME.openerMode ?? "actor_stage";
  const openerActive = openerMode !== "actor_stage" && frame <= OPENER_END_FRAME;
  const openerFadeInStage =
    openerMode === "actor_stage"
      ? 1
      : interpolate(frame, [OPENER_END_FRAME - 16, OPENER_END_FRAME], [0, 1], {
          easing: Easing.out(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  const reframeBeat =
    beats.find((b) => b.id === "reframe") ?? beats[beats.length - 1];
  const rescuerStart = f(reframeBeat.startSec);
  const rescuerEnd = Math.min(durationInFrames, f(reframeBeat.endSec));

  const runtimeInputProps = (getInputProps?.() ?? {}) as {
    coverPalette?: HmkCoverPaletteId;
    episodeId?: string;
    openerTemplate?: string;
  };
  const episodeKey = runtimeInputProps.episodeId || "ep21";
  const activePalette = resolveHmkEditorialPalette(
    episodeKey,
    runtimeInputProps.coverPalette
  );

  return (
    <AbsoluteFill style={{ backgroundColor: activePalette.bgColor }}>
      <style>{HMK_V2_FONT_CSS}</style>

      <HmkSceneStageV2
        cameraCuts={cameraCuts}
        actorKeyframes={actorKeyframes}
        cameraMode="gentle_drift"
        showCompassBackdrop={HMK_THEME.compassShow}
        palette={activePalette}
        paletteId={activePalette.id}
        episodeKey={episodeKey}
        openerTemplate={runtimeInputProps.openerTemplate}
      >
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle 540px at ${HMK_THEME.glowAnchor === "top-left" ? "18% 22%" : HMK_THEME.glowAnchor === "top-right" ? "82% 24%" : HMK_THEME.glowAnchor === "bottom-left" ? "20% 78%" : HMK_THEME.glowAnchor === "bottom-right" ? "80% 76%" : `${heartX}px ${heartY}px`}, rgba(${hexToRgbString(activePalette.glowColor)}, ${HMK_THEME.glowStrength / 100}) 0%, rgba(${pos.color}, ${(HMK_THEME.glowStrength / 100) * 0.4}) 44%, rgba(0, 0, 0, 0) 78%)`,
            pointerEvents: "none",
          }}
        />
        {amberShiftOp > 0.005 && (
          <AbsoluteFill
            style={{
              background: `radial-gradient(circle 620px at 84% 34%, rgba(251, 191, 36, ${amberShiftOp}) 0%, rgba(217, 119, 6, ${(amberShiftOp * 0.45).toFixed(3)}) 45%, rgba(0, 0, 0, 0) 78%)`,
              pointerEvents: "none",
            }}
          />
        )}
        {tensionTintOp > 0.005 && (
          <AbsoluteFill
            style={{
              background: `radial-gradient(circle 680px at 18% 48%, rgba(225, 29, 72, ${tensionTintOp}) 0%, rgba(15, 5, 10, ${(tensionTintOp * 0.35).toFixed(3)}) 68%, rgba(0, 0, 0, 0) 100%)`,
              pointerEvents: "none",
            }}
          />
        )}

        {openerFadeInStage > 0.01 && (
          <AbsoluteFill style={{ opacity: openerFadeInStage, pointerEvents: "none" }}>
            <HmkBrandSignatureHook heartCenterY={760} />

            <div
              style={{
                position: "absolute",
                left: HMK_THEME.ch.x,
                top: HMK_THEME.ch.y,
                width: 800,
                height: 1020,
                transform: `translate3d(${beatShiftX.toFixed(1)}px, ${beatShiftY.toFixed(1)}px, 0)`,
                transformOrigin: "50% 62%",
                pointerEvents: "none",
              }}
            >
              <HmkActorRigV2
                keyframes={actorKeyframes}
                audioEnvelope={liveEnvelope}
                scale={Number((HMK_THEME.charScale * hookPulse * beatScaleBoost).toFixed(4))}
                paletteId={activePalette.id}
              />
            </div>
          </AbsoluteFill>
        )}

        <HmkVisualMetaphor
          symbol={activeBeat.visualSymbol}
          x={420 + pos.x * 0.4}
          y={148}
          color={HMK_THEME.cardAccent}
          size={92}
          enterFrame={Math.max(0, f(activeBeat.startSec) - LEAD_FRAMES)}
        />

        <div
          style={{
            position: "absolute",
            left: heartX - 24,
            top: heartY - 24,
            width: 48,
            height: 48,
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(${pos.color}, 0.72) 0%, rgba(${pos.color}, 0) 72%)`,
            pointerEvents: "none",
          }}
        />

        <ThemeMinimalChecklist
          frame={frame}
          beats={beats}
          totalFrames={durationInFrames}
        />
        <ThemeSpotlightCard frame={frame} fps={fps} beats={beats} />

        <HmkTherapeuticRescuer
          startFrame={Math.max(0, rescuerStart - LEAD_FRAMES)}
          endFrame={rescuerEnd}
          top={1075}
          question={HMK_LOCKED_SCRIPT.rescuerQuestion ?? reframeBeat.subtitle}
        />

        {openerMode === "kinetic_typography" && openerActive && !runtimeInputProps.openerTemplate && (
          <HmkKineticTypographyOpener
            frame={frame}
            fps={fps}
            topic={HMK_LOCKED_SCRIPT.topic}
            hookSubtitle={beats[0]?.subtitle ?? ""}
          />
        )}
        {openerMode === "contrast_card" && openerActive && !runtimeInputProps.openerTemplate && (
          <HmkContrastCardOpener
            frame={frame}
            fps={fps}
            hookSubtitle={beats[0]?.subtitle ?? ""}
            realityLine={beats[2]?.subtitle ?? beats[1]?.subtitle ?? ""}
          />
        )}

        <HmkCaptionTrack cues={captionCues} audioEnvelope={liveEnvelope} palette={activePalette} />

        <HmkBrandBadgeV2 position="bottom-center" glow={true} />
      </HmkSceneStageV2>
      {openerMode === "actor_stage" && !runtimeInputProps.openerTemplate && <HmkCoverOverlay />}
    </AbsoluteFill>
  );
};

export const Ep21SaviorComplexRoot: React.FC = () => (
  <Composition
    id="Ep21-SaviorComplex"
    component={Ep21_SaviorComplex}
    durationInFrames={EP21_TOTAL_FRAMES}
    fps={EP21_FPS}
    width={1080}
    height={1920}
  />
);
