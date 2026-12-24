import React, { useMemo } from "react";
import { evolvePath } from "@remotion/paths";
import {
  AbsoluteFill,
  Composition,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { HMK_THEME, hexToRgbString } from "./hmkThemeConfig";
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
export const EP21_TOTAL_FRAMES = Math.round(HMK_LOCKED_SCRIPT.durationSec * EP21_FPS);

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

  const mid1 = Math.round((s0 + s1) / 2);
  const mid2 = Math.round((s1 + s2) / 2);
  const mid3 = Math.round((s2 + s3) / 2);
  const mid4 = Math.round((s3 + s4) / 2);

  return [
    { frame: s0, emotion: e0, stageX: 0, stageY: 0, facingDeg: -10, handPose: "closed", spineBendDeg: 8, headPitchDeg: 6, leftArmDeg: 28, rightArmDeg: -42, heartGlow: 0.96 },
    { frame: Math.max(s0 + 1, mid1), emotion: e0, stageX: 46, stageY: -8, facingDeg: 12, handPose: "reach", spineBendDeg: -4, headPitchDeg: -4, leftArmDeg: 46, rightArmDeg: -22, heartGlow: 0.92 },
    { frame: Math.max(mid1 + 1, s1), emotion: e1, stageX: -125, stageY: 8, facingDeg: 18, handPose: "open", spineBendDeg: 10, headPitchDeg: 8, leftArmDeg: 22, rightArmDeg: -66, heartGlow: 0.88 },
    { frame: Math.max(s1 + 1, mid2), emotion: e1, stageX: -75, stageY: -6, facingDeg: 6, handPose: "reach", spineBendDeg: -2, headPitchDeg: -3, leftArmDeg: 52, rightArmDeg: -34, heartGlow: 0.84 },
    { frame: Math.max(mid2 + 1, s2), emotion: e2, stageX: 125, stageY: -10, facingDeg: -18, handPose: "fist", spineBendDeg: -10, headPitchDeg: -8, leftArmDeg: 58, rightArmDeg: -58, heartGlow: 1.0 },
    { frame: Math.max(s2 + 1, mid3), emotion: e2, stageX: 60, stageY: 6, facingDeg: -8, handPose: "temple", spineBendDeg: 12, headPitchDeg: 10, leftArmDeg: 38, rightArmDeg: -72, heartGlow: 0.95 },
    { frame: Math.max(mid3 + 1, s3), emotion: e3, stageX: -95, stageY: 16, facingDeg: 14, handPose: "temple", spineBendDeg: 20, headPitchDeg: 22, leftArmDeg: 16, rightArmDeg: -18, heartGlow: 0.68 },
    { frame: Math.max(s3 + 1, mid4), emotion: e3, stageX: -35, stageY: 10, facingDeg: 4, handPose: "reach", spineBendDeg: 14, headPitchDeg: 12, leftArmDeg: 34, rightArmDeg: -48, heartGlow: 0.74 },
    { frame: Math.max(mid4 + 1, s4), emotion: e4, stageX: 0, stageY: -8, facingDeg: 0, handPose: "open", spineBendDeg: -8, headPitchDeg: -10, leftArmDeg: 42, rightArmDeg: -42, heartGlow: 1.0 },
    { frame: Math.max(s4 + 1, totalFrames - Math.round(EP21_FPS * 0.4)), emotion: e4, stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", spineBendDeg: -4, headPitchDeg: -6, leftArmDeg: 32, rightArmDeg: -32, heartGlow: 0.96 },
    { frame: Math.max(s4 + 2, totalFrames), emotion: e0, stageX: 0, stageY: 0, facingDeg: 0, handPose: "closed", heartGlow: 0.95 },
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

  const reframeBeat =
    beats.find((b) => b.id === "reframe") ?? beats[beats.length - 1];
  const rescuerStart = f(reframeBeat.startSec);
  const rescuerEnd = Math.min(durationInFrames, f(reframeBeat.endSec));

  return (
    <AbsoluteFill style={{ backgroundColor: HMK_THEME.bgColor }}>
      <style>{HMK_V2_FONT_CSS}</style>

      <HmkSceneStageV2
        cameraCuts={cameraCuts}
        actorKeyframes={actorKeyframes}
        cameraMode="gentle_drift"
        showCompassBackdrop={HMK_THEME.compassShow}
      >
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle 480px at ${heartX}px ${heartY}px, rgba(${hexToRgbString(HMK_THEME.glowColor)}, ${HMK_THEME.glowStrength / 100}) 0%, rgba(${pos.color}, ${(HMK_THEME.glowStrength / 100) * 0.4}) 44%, rgba(0, 0, 0, 0) 78%)`,
            pointerEvents: "none",
          }}
        />

        <HmkBrandSignatureHook heartCenterY={760} />

        <div
          style={{
            position: "absolute",
            left: HMK_THEME.ch.x,
            top: HMK_THEME.ch.y,
            transform: `scale(${HMK_THEME.charScale})`,
            transformOrigin: "top left",
            pointerEvents: "none",
          }}
        >
          <HmkActorRigV2
            keyframes={actorKeyframes}
            audioEnvelope={liveEnvelope}
          />
        </div>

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

        <HmkCaptionTrack cues={captionCues} audioEnvelope={liveEnvelope} />

        <HmkBrandBadgeV2 position="bottom-center" glow={true} />
      </HmkSceneStageV2>
      <HmkCoverOverlay holdFrames={20} />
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
