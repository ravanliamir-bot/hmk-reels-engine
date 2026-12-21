import React from "react";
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
import { CaptionCue, HmkCaptionTrack } from "./HmkCaptionTrack";
import { HMK_V2_FONT, HMK_V2_FONT_CSS, HmkBrandBadgeV2 } from "./HmkKineticTypeV2";
import { CameraCut, HmkSceneStageV2, NARRATIVE_CAMERA } from "./HmkSceneStageV2";
import { HmkTherapeuticRescuer } from "./HmkTherapeuticRescuer";
import { HmkVisualMetaphor } from "./HmkVisualMetaphor";
import envData from "./ep21_savior_env.json";

export const EP21_FPS = 30;
export const EP21_TOTAL_FRAMES = Math.round(HMK_LOCKED_SCRIPT.durationSec * EP21_FPS);

const f = (sec: number) => Math.round(sec * EP21_FPS);

/**
 * Split a beat's voText into short readable RTL chunks and distribute
 * timestamps proportionally by character count so voiceover and captions stay locked.
 */
function buildCaptionCuesFromBeats(beats: HmkScriptBeat[]): CaptionCue[] {
  const cues: CaptionCue[] = [];
  for (const beat of beats) {
    const words = beat.voText.trim().split(/\s+/).filter(Boolean);
    const chunks: string[] = [];
    let current: string[] = [];
    for (const w of words) {
      current.push(w);
      const endsPhrase = /[.,،؟!؛…]$/.test(w);
      if (current.length >= 6 || (endsPhrase && current.length >= 3)) {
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
        endSec: Number(Math.max(cursor + 0.35, endSec - 0.04).toFixed(2)),
        text,
        emphasis: beat.id === "hook" || beat.id === "sign2" || beat.id === "reframe",
      });
      cursor = endSec;
    });
  }
  return cues;
}

export const EP21_CAPTION_CUES: CaptionCue[] = buildCaptionCuesFromBeats(
  HMK_LOCKED_SCRIPT.beats
);

const getBeatAtSec = (sec: number): HmkScriptBeat => {
  return (
    HMK_LOCKED_SCRIPT.beats.find((b) => sec >= b.startSec && sec < b.endSec) ??
    HMK_LOCKED_SCRIPT.beats[HMK_LOCKED_SCRIPT.beats.length - 1]
  );
};

const EP21_NARRATIVE_CAMERA_CUTS: CameraCut[] = (() => {
  const hook = HMK_LOCKED_SCRIPT.beats[0];
  const sign1 = HMK_LOCKED_SCRIPT.beats[1];
  const sign2 = HMK_LOCKED_SCRIPT.beats[2];
  const sign3 = HMK_LOCKED_SCRIPT.beats[3];
  const reframe = HMK_LOCKED_SCRIPT.beats[4];
  return [
    NARRATIVE_CAMERA.hookLock(f(hook.startSec), f(sign1.startSec)),
    NARRATIVE_CAMERA.explainingPan(f(sign1.startSec), f(sign2.startSec)),
    NARRATIVE_CAMERA.claustrophobicPressure(f(sign2.startSec), f(sign3.endSec)),
    NARRATIVE_CAMERA.clarityRelease(f(reframe.startSec), EP21_TOTAL_FRAMES),
  ];
})();

const EP21_ACTOR_KEYFRAMES: ActorV2Keyframe[] = [
  { frame: f(0), emotion: "anxious", stageX: 0, stageY: 0, facingDeg: 0, handPose: "closed", heartGlow: 0.95 },
  { frame: f(4), emotion: "explaining", stageX: -85, stageY: 0, facingDeg: 10, handPose: "open", heartGlow: 0.92 },
  { frame: f(14), emotion: "anxious", stageX: 90, stageY: -6, facingDeg: -10, handPose: "temple", heartGlow: 1.0 },
  { frame: f(28), emotion: "explaining", stageX: -70, stageY: 4, facingDeg: 8, handPose: "reach", heartGlow: 0.72 },
  { frame: f(40), emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 1.0 },
  { frame: EP21_TOTAL_FRAMES, emotion: "clarity", stageX: 0, stageY: 0, facingDeg: 0, handPose: "open", heartGlow: 0.95 },
];

function getInterpolatedStagePos(frame: number): { x: number; y: number; color: string } {
  let x = 0;
  let y = 0;
  for (let i = 0; i < EP21_ACTOR_KEYFRAMES.length - 1; i++) {
    const a = EP21_ACTOR_KEYFRAMES[i];
    const b = EP21_ACTOR_KEYFRAMES[i + 1];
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
  const beat = getBeatAtSec(sec);
  const color =
    beat.emotion === "anxiety" || beat.emotion === "anger"
      ? "249, 115, 22"
      : beat.emotion === "depression" || beat.emotion === "despair"
      ? "59, 130, 246"
      : "251, 191, 36";
  return { x, y, color };
}

const ThemeMinimalChecklist: React.FC<{ frame: number }> = ({ frame }) => {
  if (!HMK_THEME.clShow) return null;
  const sec = frame / EP21_FPS;
  const signs = HMK_LOCKED_SCRIPT.beats.filter(
    (b) => b.id === "sign1" || b.id === "sign2" || b.id === "sign3"
  );
  const showStart = f(signs[0]?.startSec ?? 4) - 8;
  const showEnd = f(HMK_LOCKED_SCRIPT.durationSec) - 10;
  if (frame < showStart || frame > showEnd) return null;

  const opacity = interpolate(
    frame,
    [showStart, showStart + 12, showEnd - 12, showEnd],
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
        width: 445,
        padding: HMK_THEME.clStyle === "minimal" ? "14px 18px" : "18px 22px",
        borderRadius: 18,
        background:
          HMK_THEME.clStyle === "minimal"
            ? `rgba(7, 18, 16, ${Math.min(0.55, alpha)})`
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
          fontSize: 20,
          fontWeight: 800,
          color: HMK_THEME.cardAccent,
          marginBottom: 8,
        }}
      >
        ۳ نشونه سرگرمی به جای مواجهه
      </div>
      {signs.map((item) => {
        const active = sec >= item.startSec && sec < item.endSec;
        const done = sec >= item.endSec;
        return (
          <div
            key={item.id}
            style={{
              fontSize: active ? 20 : 17,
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
            <span>{done ? "✓" : active ? "●" : "○"}</span>
            <span style={{ lineHeight: 1.35 }}>{item.subtitle}</span>
          </div>
        );
      })}
    </div>
  );
};

const ThemeSpotlightCard: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const sec = frame / EP21_FPS;
  const beat = getBeatAtSec(sec);
  if (beat.id === "reframe") return null;

  const enterFrame = f(beat.startSec);
  const exitFrame = f(beat.endSec);
  const enter = spring({
    frame: Math.max(0, frame - enterFrame),
    fps,
    config: { damping: 16, stiffness: 130 },
  });
  const fadeOut = interpolate(frame, [exitFrame - 10, exitFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = Math.min(enter, fadeOut);
  const accentRgb = hexToRgbString(HMK_THEME.cardAccent);
  const alpha = Math.max(0.22, Math.min(0.88, HMK_THEME.cardAlpha / 100));

  return (
    <div
      style={{
        position: "absolute",
        left: HMK_THEME.sp.x,
        top: HMK_THEME.sp.y,
        width: HMK_THEME.spWidth,
        padding: "18px 24px",
        borderRadius: 22,
        background: `rgba(7, 18, 16, ${Math.min(0.72, alpha + 0.18)})`,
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
      <div
        style={{
          fontSize: 19,
          fontWeight: 800,
          color: HMK_THEME.cardAccent,
          marginBottom: 4,
        }}
      >
        {beat.title}
      </div>
      <div
        style={{
          fontSize: 28,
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

export const Ep21_SaviorComplex: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;
  const activeBeat = getBeatAtSec(sec);
  const pos = getInterpolatedStagePos(frame);
  const heartX = 540 + pos.x;
  const heartY = 760 + pos.y;

  const reframeBeat =
    HMK_LOCKED_SCRIPT.beats.find((b) => b.id === "reframe") ??
    HMK_LOCKED_SCRIPT.beats[HMK_LOCKED_SCRIPT.beats.length - 1];
  const rescuerStart = f(reframeBeat.startSec);
  const rescuerEnd = f(reframeBeat.endSec);

  return (
    <AbsoluteFill style={{ backgroundColor: HMK_THEME.bgColor }}>
      <style>{HMK_V2_FONT_CSS}</style>

      <HmkSceneStageV2
        cameraCuts={EP21_NARRATIVE_CAMERA_CUTS}
        actorKeyframes={EP21_ACTOR_KEYFRAMES}
        cameraMode="gentle_drift"
        showCompassBackdrop={HMK_THEME.compassShow}
      >
        {/* Dynamic emotion-colored heart-light cast onto locked dark-emerald room */}
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle 480px at ${heartX}px ${heartY}px, rgba(${hexToRgbString(HMK_THEME.glowColor)}, ${HMK_THEME.glowStrength / 100}) 0%, rgba(${pos.color}, ${(HMK_THEME.glowStrength / 100) * 0.4}) 44%, rgba(0, 0, 0, 0) 78%)`,
            pointerEvents: "none",
          }}
        />

        <HmkBrandSignatureHook heartCenterY={760} />

        {/* Centered Hero Character synced to locked HMK_THEME */}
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
            keyframes={EP21_ACTOR_KEYFRAMES}
            audioEnvelope={envData}
          />
        </div>

        {/* Non-verbal SVG visual metaphor above character head */}
        <HmkVisualMetaphor
          symbol={activeBeat.visualSymbol}
          x={420 + pos.x * 0.4}
          y={148}
          color={HMK_THEME.cardAccent}
          size={92}
          enterFrame={f(activeBeat.startSec)}
        />

        {/* Emotion-driven central heart core reinforcement */}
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

        <ThemeMinimalChecklist frame={frame} />
        <ThemeSpotlightCard frame={frame} fps={fps} />

        <HmkTherapeuticRescuer
          startFrame={rescuerStart}
          endFrame={rescuerEnd}
          top={1075}
          question="الان اگر به حس اضطراب بدنت توجه کنی، بهت چیو نشون میده؟"
        />

        <HmkCaptionTrack
          cues={EP21_CAPTION_CUES}
          audioEnvelope={envData}
        />

        <HmkBrandBadgeV2
          position="bottom-center"
          glow={frame >= EP21_TOTAL_FRAMES - 120}
        />
      </HmkSceneStageV2>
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
