import { HMK_MOTION } from "./hmkMotionConfig";
import {
  HMK_THEME,
  HmkCoverPalette,
  HmkCoverPaletteId,
  hexToRgbString,
  resolveHmkEditorialPalette,
} from "./hmkThemeConfig";
import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { noise2D } from "@remotion/noise";
import { ActorEmotion, ActorV2Keyframe } from "./HmkActorRigV2";

export interface CameraCut {
  startFrame: number;
  endFrame: number;
  zoomFrom: number;
  zoomTo: number;
  panXFrom?: number;
  panXTo?: number;
  panYFrom?: number;
  panYTo?: number;
  tiltDeg?: number;
  glassWallGap?: number; // px from center; omit or >= 700 for clean open void
  blurBackdropPx?: number; // V2.5/2.6 shallow Depth-of-Field blur on compass/backdrop
  hardCut?: boolean; // V2.5/2.6 instant snap cut (no easing)
}

/**
 * Narrative Cinematography Presets (Story-Driven Camera Grammar V2.6):
 * Every camera move must serve the psychological beat, never random zoom.
 */
export const NARRATIVE_CAMERA = {
  /** 0-3s Hook: Steady intimate lock on heart & brow in dark void with soft DOF */
  hookLock: (startFrame: number, endFrame: number): CameraCut => ({
    startFrame,
    endFrame,
    zoomFrom: 1.04,
    zoomTo: 1.08,
    panYFrom: -8,
    panYTo: -4,
    tiltDeg: 0,
    blurBackdropPx: 1.6,
  }),
  /** Downcast / Depressed: Slow downward weight & subtle isolation push */
  downcastWeight: (startFrame: number, endFrame: number): CameraCut => ({
    startFrame,
    endFrame,
    zoomFrom: 1.02,
    zoomTo: 1.08,
    panYFrom: 0,
    panYTo: 22,
    tiltDeg: 0.6,
    blurBackdropPx: 1.2,
  }),
  /** V2.6 Over-the-Shoulder toward Corner Prop: frames actor + external prop together */
  overShoulderProp: (
    startFrame: number,
    endFrame: number,
    propSide: "left" | "right" = "right"
  ): CameraCut => ({
    startFrame,
    endFrame,
    zoomFrom: 1.15,
    zoomTo: 1.2,
    panXFrom: propSide === "right" ? -85 : 85,
    panXTo: propSide === "right" ? -108 : 108,
    panYFrom: -14,
    panYTo: -22,
    tiltDeg: propSide === "right" ? 0.7 : -0.7,
    blurBackdropPx: 3.6,
  }),
  /** Anxious / Pressure: Claustrophobic tight punch-in with Dutch tilt + shallow DOF */
  claustrophobicPressure: (startFrame: number, endFrame: number): CameraCut => ({
    startFrame,
    endFrame,
    zoomFrom: 1.12,
    zoomTo: 1.22,
    panYFrom: 6,
    panYTo: -22,
    tiltDeg: -1.4,
    blurBackdropPx: 3.2,
  }),
  /** Explaining / Reframing: Medium horizontal pan tracking actor turn & hand gestures */
  explainingPan: (startFrame: number, endFrame: number, dir: 1 | -1 = 1): CameraCut => ({
    startFrame,
    endFrame,
    zoomFrom: 1.08,
    zoomTo: 1.03,
    panXFrom: -18 * dir,
    panXTo: 18 * dir,
    panYFrom: -6,
    panYTo: 0,
    tiltDeg: 0.4 * dir,
    blurBackdropPx: 1.0,
  }),
  /** Clarity / Release: Wide pull-back opening negative space around the actor */
  clarityRelease: (startFrame: number, endFrame: number): CameraCut => ({
    startFrame,
    endFrame,
    zoomFrom: 1.02,
    zoomTo: 0.94,
    panXFrom: 0,
    panXTo: 0,
    panYFrom: -4,
    panYTo: 12,
    tiltDeg: 0,
    glassWallGap: 800,
    blurBackdropPx: 0,
  }),
  /** V2.6 Low-Angle Release: Heroic grounded upward framing for moments of boundary/power */
  lowAngleRelease: (startFrame: number, endFrame: number): CameraCut => ({
    startFrame,
    endFrame,
    zoomFrom: 0.99,
    zoomTo: 0.91,
    panXFrom: 0,
    panXTo: 0,
    panYFrom: -28,
    panYTo: -46,
    tiltDeg: 0,
    glassWallGap: 850,
    blurBackdropPx: 0,
  }),
};

export interface HmkSceneStageV2Props {
  cameraCuts: CameraCut[];
  actorKeyframes: ActorV2Keyframe[];
  /** V3.0 default 'gentle_drift' removes sudden camera zooms/jumps on the character */
  cameraMode?: "locked" | "gentle_drift" | "cuts";
  backgroundLayer?: React.ReactNode; // For Depth-Layered Text behind actor
  showCompassBackdrop?: boolean;
  /** Optional explicit editorial palette object */
  palette?: HmkCoverPalette;
  /** Optional palette ID (obsidian_amber | oxblood_ivory | emerald_coral | ...) */
  paletteId?: HmkCoverPaletteId;
  /** Deterministic rotation key for automatic editorial palette selection */
  episodeKey?: string;
  /** Opener layout template (A–F) driving distinct opening luminance geometry */
  openerTemplate?: string;
  /** Show subtle bottom retention progress pulse bar */
  showProgressBar?: boolean;
  /** Enable 0.2s pattern-interrupt opening contrast pulse */
  enablePatternInterrupt?: boolean;
  children?: React.ReactNode;
}

const LIGHT_MAP: Record<
  ActorEmotion,
  { eventRgb: string; eventOpacity: number; ambientRgb: string }
> = {
  neutral: {
    eventRgb: "245, 158, 11", // V2.6: Warm candle-yellow environmental reflection
    eventOpacity: 0.24,
    ambientRgb: "22, 16, 10",
  },
  depressed: {
    eventRgb: "37, 99, 235", // Deep emotional blue (ONLY for genuine depression)
    eventOpacity: 0.22,
    ambientRgb: "8, 18, 44",
  },
  numb: {
    eventRgb: "14, 165, 233", // Frost cyan-blue
    eventOpacity: 0.15,
    ambientRgb: "6, 15, 32",
  },
  anxious: {
    eventRgb: "239, 68, 68", // Anxiety = Rich Crimson Wash
    eventOpacity: 0.56,
    ambientRgb: "56, 16, 20",
  },
  angry: {
    eventRgb: "220, 38, 38", // Anger = Deep Red
    eventOpacity: 0.5,
    ambientRgb: "42, 10, 14",
  },
  explaining: {
    eventRgb: "251, 191, 36", // Explaining/Understanding = Warm Yellow/Gold
    eventOpacity: 0.44,
    ambientRgb: "40, 30, 12",
  },
  clarity: {
    eventRgb: "251, 191, 36", // Calm & Clarity = Bright Yellow/Gold
    eventOpacity: 0.56,
    ambientRgb: "48, 36, 14",
  },
};

function getEmotion(frame: number, keyframes: ActorV2Keyframe[]): ActorEmotion {
  const sorted = [...keyframes].sort((a, b) => a.frame - b.frame);
  let active: ActorEmotion = sorted[0]?.emotion ?? "neutral";
  for (const kf of sorted) {
    if (frame >= kf.frame) active = kf.emotion;
  }
  return active;
}

const PARTICLES = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  x: ((i * 179 + 41) % 980) + 50,
  y: ((i * 293 + 73) % 1720) + 100,
  size: i < 14 ? 1.8 + (i % 3) * 0.9 : 3.2 + (i % 3) * 1.1,
  speedY: 0.28 + (i % 6) * 0.16,
  phase: i * 0.67,
  isSpark: i >= 14,
}));
const COMPASS_TICKS = Array.from({ length: 24 }, (_, i) => i * 15);

/** Deterministic opener geometry index (0..5) for distinct opening luminance structure */
function resolveOpenerGeometryIndex(
  episodeKey: string,
  paletteId: string,
  openerTemplate?: string
): number {
  const tpl = (openerTemplate ?? "").trim().toUpperCase().slice(0, 1);
  const tplIdx = ["A", "B", "C", "D", "E", "F"].indexOf(tpl);
  if (tplIdx >= 0) return tplIdx;
  const seed = `${episodeKey}|${paletteId}`;
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h) % 6;
}

export const HmkSceneStageV2: React.FC<HmkSceneStageV2Props> = ({
  cameraCuts,
  actorKeyframes,
  cameraMode = "gentle_drift",
  backgroundLayer,
  showCompassBackdrop = true,
  palette,
  paletteId,
  episodeKey = "hmk",
  openerTemplate,
  showProgressBar = true,
  enablePatternInterrupt = true,
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();
  const activePalette = palette ?? resolveHmkEditorialPalette(episodeKey, paletteId);
  const activeBgColor = activePalette.bgColor;
  const activeGlowColor = activePalette.glowColor;
  const activeCardAccent = activePalette.cardAccent;
  const activeAccentRgb = hexToRgbString(activeCardAccent);
  const activeGlowRgb = hexToRgbString(activeGlowColor);
  const openerGeoIdx = resolveOpenerGeometryIndex(episodeKey, activePalette.id, openerTemplate);
  const emotion = getEmotion(frame, actorKeyframes);
  const light = LIGHT_MAP[emotion];

  const cut =
    cameraCuts.find((c) => frame >= c.startFrame && frame < c.endFrame) ??
    cameraCuts[cameraCuts.length - 1];

  const span = Math.max(1, cut.endFrame - cut.startFrame);
  const t = cut.hardCut
    ? 1
    : interpolate(frame - cut.startFrame, [0, span], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.inOut(Easing.quad),
      });

  const zoom =
    cameraMode === "locked"
      ? 1
      : cameraMode === "gentle_drift"
      ? interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [1.0, 1.02], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : cut.zoomFrom + (cut.zoomTo - cut.zoomFrom) * t;
  const panX =
    cameraMode === "cuts"
      ? (cut.panXFrom ?? 0) + ((cut.panXTo ?? 0) - (cut.panXFrom ?? 0)) * t
      : 0;
  const panY =
    cameraMode === "cuts"
      ? (cut.panYFrom ?? 0) + ((cut.panYTo ?? 0) - (cut.panYFrom ?? 0)) * t
      : 0;
  const tilt = cameraMode === "cuts" ? cut.tiltDeg ?? 0 : 0;
  const backdropBlur = cut.blurBackdropPx ?? 0;

  const showGlassWalls =
    cut.glassWallGap !== undefined && cut.glassWallGap < 500;
  const wallGap = cut.glassWallGap ?? 900;
  const wallOpacity =
    emotion === "clarity" ? 0.14 : emotion === "anxious" || emotion === "angry" ? 0.56 : 0.3;

  // V2.6 Organic candle flicker & emotional pulse synced with heart
  const candleNoise = noise2D("hmk-candle", frame * 0.022, 0);
  const candleMicro = noise2D("hmk-candle-micro", frame * 0.065, 1.7);
  const candleWave = 0.58 + 0.24 * candleNoise + 0.10 * candleMicro;
  const pulse =
    emotion === "anxious" || emotion === "angry"
      ? 0.09 * Math.sin(frame * 0.55)
      : (candleWave - 0.58) * 0.22;

  // V2.8 Brand Hook Signature: 0-2.5s subtle compass iris alignment
  const hookSigRot = interpolate(frame, [0, 75], [14, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const hookSigOpacity = interpolate(frame, [0, 20, 75, 95], [0.16, 0.34, 0.24, 0.16], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // 0.2s Pattern-Interrupt opening flash / contrast pulse (anti-skip hook)
  const interruptFrames = Math.max(4, Math.round(0.2 * fps));
  const patternInterruptPulse = enablePatternInterrupt
    ? interpolate(frame, [0, 2, interruptFrames], [0.92, 0.48, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      })
    : 0;
  const openingScalePunch = enablePatternInterrupt
    ? interpolate(frame, [0, interruptFrames], [1.035, 1.0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      })
    : 1.0;
  const progressPct = Math.min(100, Math.max(0, (frame / Math.max(1, durationInFrames - 1)) * 100));
  const compassRot = frame * 0.06 + hookSigRot;
  // Architectural opener geometry: crisp luminance split during first ~3s (0..92f),
  // then smoothly settles to a restrained editorial echo (0.28) so mid-video beats stay distinct.
  const geoPresence = interpolate(frame, [0, 88, 128], [1.0, 0.94, 0.28], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const compassCenterX = [540, 340, 740, 420, 660, 540][openerGeoIdx];
  const compassCenterY = [465, 420, 440, 520, 390, 540][openerGeoIdx];
  const vignetteRadius =
    emotion === "anxious" || emotion === "angry"
      ? 38 + Math.sin(frame * 0.55) * 2
      : emotion === "clarity"
      ? 52
      : 44;

  return (
    <AbsoluteFill style={{ backgroundColor: activeBgColor, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          transform: `translate(${panX + (HMK_MOTION.cameraMode === 'micro-drift' ? Math.sin(frame / 38) * 12 : 0)}px, ${panY + (HMK_MOTION.cameraMode === 'micro-drift' ? Math.cos(frame / 46) * 8 : 0)}px) scale(${zoom * openingScalePunch * (HMK_MOTION.cameraMode === 'micro-drift' ? 1.03 : 1)}) rotate(${tilt}deg)`,
          transformOrigin: "50% 42%",
        }}
      >
        {/* Depth-of-Field Background Stack with 0.58x Depth Parallax */}
        <AbsoluteFill
          style={{
            opacity: backdropBlur > 2 ? 0.72 : 1,
            transform: `translate(${-panX * 0.42}px, ${-panY * 0.42}px)`,
            pointerEvents: "none",
          }}
        >
          {/* Pure CSS Ambient Backdrop (replaces missing raster overlays) */}
          {showCompassBackdrop && (
            <AbsoluteFill
              style={{
                background: `radial-gradient(circle 680px at ${
                  HMK_THEME.glowAnchor === "top-left" ? "20% 18%"
                  : HMK_THEME.glowAnchor === "bottom-left" ? "20% 78%"
                  : HMK_THEME.glowAnchor === "bottom-right" ? "80% 78%"
                  : HMK_THEME.glowAnchor === "center" ? "50% 42%"
                  : "78% 18%"
                }, rgba(${hexToRgbString(activeGlowColor)}, ${HMK_THEME.glowStrength / 100}) 0%, rgba(0, 0, 0, 0) 68%)`,
                pointerEvents: "none",
              }}
            />
          )}

          {/* Clean Procedural Compass Grid */}
          <svg
            width={1080}
            height={1920}
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", inset: 0, opacity: HMK_THEME.compassShow ? Math.max(HMK_THEME.compassOp / 100, hookSigOpacity) : 0 }}
          >
            <g transform={`translate(${compassCenterX}, ${compassCenterY}) rotate(${compassRot})`}>
              <circle cx="0" cy="0" r="360" fill="none" stroke={HMK_THEME.compassColor} strokeWidth="2" />
              <circle cx="0" cy="0" r="490" fill="none" stroke={HMK_THEME.compassColor} strokeWidth="1.2" strokeDasharray="10 18" opacity="0.65" />
              <line x1="-540" y1="0" x2="540" y2="0" stroke="#475569" strokeWidth="0.6" opacity="0.4" />
              <line x1="0" y1="-540" x2="0" y2="540" stroke="#475569" strokeWidth="0.6" opacity="0.4" />
              {COMPASS_TICKS.map((deg) => (
                <line
                  key={deg}
                  x1="0"
                  y1={deg % 90 === 0 ? -382 : -370}
                  x2="0"
                  y2="-350"
                  stroke={HMK_THEME.compassColor}
                  strokeWidth={deg % 90 === 0 ? 2.2 : 1.1}
                  opacity={deg % 90 === 0 ? 0.78 : 0.36}
                  transform={`rotate(${deg})`}
                />
              ))}
            </g>
          </svg>
        </AbsoluteFill>

        {/* Ambient Environmental Wash (60%+ dark void preserved) */}
        <AbsoluteFill
          style={{
            background: `radial-gradient(ellipse at ${HMK_THEME.glowAnchor === "top-left" || HMK_THEME.glowAnchor === "bottom-left" ? "26% 24%" : HMK_THEME.glowAnchor === "bottom-right" ? "74% 68%" : "50% 25%"}, rgba(${hexToRgbString(activeGlowColor)}, ${(HMK_THEME.glowStrength / 100) * 0.55}) 0%, ${activeBgColor} 78%)`,
          }}
        />

        {/* V2.6 Overhead Volumetric Cone with subtle 12% emotion tint */}
        <AbsoluteFill
          style={{
            background: `conic-gradient(from 168deg at 50% -8%, rgba(${light.eventRgb}, 0.08) 0deg, rgba(226, 232, 240, 0.10) 10deg, rgba(226, 232, 240, 0.02) 26deg, transparent 48deg, transparent 312deg, rgba(226, 232, 240, 0.02) 334deg, rgba(${light.eventRgb}, 0.08) 360deg)`,
            mixBlendMode: "screen",
            pointerEvents: "none",
          }}
        />

        {/* V2.6 Environmental Heart Bloom & Stage Bounce */}
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 42%, rgba(${light.eventRgb}, ${
              Math.max(0.08, light.eventOpacity + pulse)
            }) 0%, rgba(${light.eventRgb}, ${Math.max(0.04, (light.eventOpacity + pulse) * 0.42)}) 38%, transparent 76%)`,
            mixBlendMode: "screen",
            pointerEvents: "none",
          }}
        />

        {/* Architectural Opener Geometry (taste-skill restraint, distinct luminance layout per Reel) */}
        <AbsoluteFill style={{ pointerEvents: "none", opacity: geoPresence }}>
          {openerGeoIdx === 0 && (
            <>
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: 410,
                  height: "100%",
                  background: `linear-gradient(180deg, rgba(${activeAccentRgb}, 0.26) 0%, rgba(255, 255, 255, 0.11) 52%, rgba(${activeGlowRgb}, 0.08) 100%)`,
                  borderRight: `1.5px solid rgba(${activeAccentRgb}, 0.55)`,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 196,
                  background: `linear-gradient(90deg, rgba(255, 255, 255, 0.18) 0%, rgba(${activeAccentRgb}, 0.14) 100%)`,
                  borderBottom: `1.5px solid rgba(${activeAccentRgb}, 0.42)`,
                }}
              />
            </>
          )}
          {openerGeoIdx === 1 && (
            <>
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  clipPath: "polygon(0 0, 62% 0, 34% 100%, 0 100%)",
                  background: `linear-gradient(160deg, rgba(${activeAccentRgb}, 0.28) 0%, rgba(255, 255, 255, 0.12) 48%, rgba(${activeGlowRgb}, 0.10) 100%)`,
                }}
              />
              <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
                <line x1="670" y1="0" x2="367" y2="1920" stroke={activeCardAccent} strokeWidth="2" opacity="0.65" />
              </svg>
            </>
          )}
          {openerGeoIdx === 2 && (
            <>
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 410,
                  background: `linear-gradient(180deg, rgba(255, 255, 255, 0.22) 0%, rgba(${activeAccentRgb}, 0.20) 68%, rgba(${activeAccentRgb}, 0.0) 100%)`,
                  borderBottom: `1.5px solid rgba(${activeAccentRgb}, 0.45)`,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                  width: 72,
                  height: "100%",
                  background: `linear-gradient(180deg, rgba(${activeAccentRgb}, 0.34) 0%, rgba(${activeGlowRgb}, 0.14) 100%)`,
                  borderLeft: `1.5px solid rgba(${activeAccentRgb}, 0.48)`,
                }}
              />
            </>
          )}
          {openerGeoIdx === 3 && (
            <>
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                  width: 454,
                  height: "100%",
                  background: `linear-gradient(180deg, rgba(${activeAccentRgb}, 0.24) 0%, rgba(255, 255, 255, 0.12) 55%, rgba(${activeGlowRgb}, 0.09) 100%)`,
                  borderLeft: `1.5px solid rgba(${activeAccentRgb}, 0.52)`,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  width: 626,
                  height: 290,
                  background: `linear-gradient(90deg, rgba(255, 255, 255, 0.14) 0%, rgba(${activeAccentRgb}, 0.10) 100%)`,
                  borderTop: `1.5px solid rgba(${activeAccentRgb}, 0.36)`,
                }}
              />
            </>
          )}
          {openerGeoIdx === 4 && (
            <>
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: 152,
                  height: "100%",
                  background: `linear-gradient(180deg, rgba(255, 255, 255, 0.19) 0%, rgba(${activeAccentRgb}, 0.20) 100%)`,
                  borderRight: `1.5px solid rgba(${activeAccentRgb}, 0.52)`,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                  width: 152,
                  height: "100%",
                  background: `linear-gradient(180deg, rgba(255, 255, 255, 0.19) 0%, rgba(${activeAccentRgb}, 0.20) 100%)`,
                  borderLeft: `1.5px solid rgba(${activeAccentRgb}, 0.52)`,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: 220,
                  left: 152,
                  right: 152,
                  height: 1.5,
                  background: `rgba(${activeAccentRgb}, 0.45)`,
                }}
              />
            </>
          )}
          {openerGeoIdx === 5 && (
            <>
              <div
                style={{
                  position: "absolute",
                  top: 280,
                  left: 0,
                  right: 0,
                  height: 340,
                  background: `linear-gradient(90deg, rgba(${activeAccentRgb}, 0.24) 0%, rgba(255, 255, 255, 0.16) 52%, rgba(${activeGlowRgb}, 0.18) 100%)`,
                  borderTop: `1.5px solid rgba(${activeAccentRgb}, 0.45)`,
                  borderBottom: `1.5px solid rgba(${activeAccentRgb}, 0.45)`,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  clipPath: "polygon(0 70%, 100% 85%, 100% 100%, 0 100%)",
                  background: `linear-gradient(180deg, rgba(${activeAccentRgb}, 0.18) 0%, rgba(255, 255, 255, 0.10) 100%)`,
                }}
              />
            </>
          )}
        </AbsoluteFill>

        {/* Depth-Layered Typography / Props Behind Actor */}
        {backgroundLayer && <AbsoluteFill>{backgroundLayer}</AbsoluteFill>}

        {/* V2.6 Floor Pool: Heart Light Reflection on Stage Floor */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: 845,
            width: emotion === "clarity" ? 760 : 480,
            height: 92,
            transform: "translateX(-50%)",
            borderRadius: "50%",
            background: `radial-gradient(ellipse at center, rgba(${light.eventRgb}, ${
              Math.max(0.08, (light.eventOpacity + pulse) * 0.55)
            }) 0%, transparent 72%)`,
            mixBlendMode: "screen",
            pointerEvents: "none",
          }}
        />

        {/* Reactive Floor Ripple centered under x=540 */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: 830,
            width: emotion === "clarity" ? 860 : 580,
            height: 110,
            transform: "translateX(-50%)",
            borderRadius: "50%",
            border:
              emotion === "anxious" || emotion === "angry"
                ? `2px solid rgba(239, 68, 68, ${0.46 + pulse * 2})`
                : emotion === "depressed" || emotion === "numb"
                ? `1.5px solid rgba(${light.eventRgb}, 0.38)`
                : emotion === "clarity" || emotion === "explaining"
                ? "2px solid rgba(251, 191, 36, 0.52)"
                : `1.2px solid rgba(245, 158, 11, ${0.22 + Math.max(0, pulse)})`,
            boxShadow:
              emotion === "anxious" || emotion === "angry"
                ? "0 0 36px rgba(239, 68, 68, 0.35)"
                : emotion === "depressed"
                ? "0 0 40px rgba(37, 99, 235, 0.28)"
                : emotion === "clarity" || emotion === "explaining"
                ? "0 0 60px rgba(251, 191, 36, 0.32)"
                : "0 0 28px rgba(245, 158, 11, 0.16)",
          }}
        />

        {/* Optional Glassmorphic Corridor Walls */}
        {showGlassWalls && (
          <>
            <div
              style={{
                position: "absolute",
                top: 220,
                bottom: 220,
                left: 540 - wallGap - 220,
                width: 220,
                borderRadius: 28,
                background:
                  "linear-gradient(90deg, rgba(15,23,42,0.12) 0%, rgba(148,163,184,0.14) 100%)",
                borderRight: `2px solid rgba(${light.eventRgb}, ${wallOpacity})`,
                boxShadow: `12px 0 38px rgba(${light.eventRgb}, ${wallOpacity * 0.35})`,
                opacity: wallOpacity,
              }}
            />
            <div
              style={{
                position: "absolute",
                top: 220,
                bottom: 220,
                left: 540 + wallGap,
                width: 220,
                borderRadius: 28,
                background:
                  "linear-gradient(270deg, rgba(15,23,42,0.12) 0%, rgba(148,163,184,0.14) 100%)",
                borderLeft: `2px solid rgba(${light.eventRgb}, ${wallOpacity})`,
                boxShadow: `-12px 0 38px rgba(${light.eventRgb}, ${wallOpacity * 0.35})`,
                opacity: wallOpacity,
              }}
            />
          </>
        )}

        {/* Foreground Actor & Visual Props */}
        <AbsoluteFill>{children}</AbsoluteFill>

        {/* V1 Luminous Depth Dust Particles */}
        <AbsoluteFill style={{ pointerEvents: "none" }}>
          {PARTICLES.map((p) => {
            const dir = emotion === "depressed" || emotion === "numb" ? 1 : -1;
            const py = (p.y + dir * frame * p.speedY + 1920) % 1920;
            const px = p.x + noise2D(`hmk-px-${p.id}`, frame * 0.012, p.phase) * 28;
            const op = 0.24 + 0.24 * ((noise2D(`hmk-op-${p.id}`, frame * 0.018, p.phase) + 1) / 2);
            return (
              <div
                key={p.id}
                style={{
                  position: "absolute",
                  left: px,
                  top: py,
                  width: p.size,
                  height: p.size,
                  borderRadius: "50%",
                  backgroundColor:
                    emotion === "anxious" || emotion === "angry"
                      ? "#FCA5A5"
                      : emotion === "depressed" || emotion === "numb"
                      ? "#93C5FD"
                      : emotion === "clarity" || emotion === "explaining"
                      ? "#FDE68A"
                      : p.id % 3 === 0
                      ? "#FDE68A"
                      : "#CBD5E1",
                  opacity: Math.max(0.08, op),
                  
                }}
              />
            );
          })}
        </AbsoluteFill>
      </AbsoluteFill>

      {/* Subtle Editorial Corner Micro-Brackets */}
      <AbsoluteFill style={{ pointerEvents: "none", opacity: 0.28 + Math.max(0, pulse) * 0.25 + patternInterruptPulse * 0.22 }}>
        {[
          { top: 148, left: 56, bt: 1.5, bl: 1.5 },
          { top: 148, right: 56, bt: 1.5, br: 1.5 },
          { bottom: 168, left: 56, bb: 1.5, bl: 1.5 },
          { bottom: 168, right: 56, bb: 1.5, br: 1.5 },
        ].map((c, idx) => (
          <div
            key={idx}
            style={{
              position: "absolute",
              top: c.top,
              bottom: c.bottom,
              left: c.left,
              right: c.right,
              width: 24,
              height: 24,
              borderTop: c.bt ? `${c.bt}px solid ${activeCardAccent}` : undefined,
              borderBottom: c.bb ? `${c.bb}px solid ${activeCardAccent}` : undefined,
              borderLeft: c.bl ? `${c.bl}px solid ${activeCardAccent}` : undefined,
              borderRight: c.br ? `${c.br}px solid ${activeCardAccent}` : undefined,
            }}
          />
        ))}
      </AbsoluteFill>

      {/* 0.2s Pattern-Interrupt Opening Contrast Pulse */}
      {patternInterruptPulse > 0.01 && (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            background: `radial-gradient(circle at 50% 42%, rgba(${hexToRgbString(activeCardAccent)}, ${(patternInterruptPulse * 0.36).toFixed(3)}) 0%, rgba(0, 0, 0, ${(patternInterruptPulse * 0.55).toFixed(3)}) 72%)`,
            mixBlendMode: "screen",
          }}
        />
      )}

      {/* Subtle Retention Progress Pulse Bar (safe above IG bottom UI) */}
      {showProgressBar && (
        <div
          style={{
            position: "absolute",
            left: 56,
            right: 56,
            bottom: 138,
            height: 3,
            borderRadius: 99,
            background: "rgba(255, 255, 255, 0.14)",
            overflow: "hidden",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${progressPct.toFixed(2)}%`,
              borderRadius: 99,
              background: activeCardAccent,
              boxShadow: `0 0 12px ${activeCardAccent}`,
            }}
          />
        </div>
      )}

      {/* Breathing Mood Vignette */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background: `radial-gradient(circle at 50% 50%, transparent ${vignetteRadius}%, rgba(2, 4, 8, ${HMK_THEME.vignette / 100}) 100%)`,
        }}
      />
    </AbsoluteFill>
  );
};
