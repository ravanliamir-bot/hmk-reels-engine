import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { EpisodeV4, ShotV4, SkillModuleId } from "./schema";
import { RiggedHeroV4 } from "./RiggedHeroV4";
import { HMK_V4_PALETTE } from "./palette";
import {
  KineticStatPopup,
  REELS_SAFE_ZONE,
  SubtitleRhythm,
  toPersianDigits,
  type KineticStatPopupProps,
} from "./components";

const ACCENT_MAP = {
  gold: HMK_V4_PALETTE.gold,
  coral: HMK_V4_PALETTE.coral,
  teal: HMK_V4_PALETTE.teal,
} as const;

const DEFAULT_MODULES: SkillModuleId[] = [
  "step_numeral",
  "timeline_dots",
  "word_highlight",
];

const TopDownScene: React.FC<{
  shot: ShotV4;
  localFrame: number;
  fps: number;
  accentColor: string;
}> = ({ shot, localFrame, fps, accentColor }) => {
  const pulse = Math.sin((localFrame / fps) * 3.0) * 8;
  const radius = interpolate(
    spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 110 } }),
    [0, 1],
    [120, 260]
  );

  return (
    <svg width="1080" height="1200" viewBox="0 0 1080 1200">
      {[200, 400, 600, 800, 1000].map((y) => (
        <line
          key={`h-${y}`}
          x1={80}
          y1={y}
          x2={1000}
          y2={y}
          stroke="rgba(30,36,48,0.06)"
          strokeWidth={2}
        />
      ))}
      <circle
        cx={540}
        cy={600}
        r={radius + pulse * 0.4}
        fill={`${accentColor}14`}
        stroke={accentColor}
        strokeWidth={6}
        strokeDasharray="18 12"
      />
      <line x1={320} y1={600} x2={760} y2={600} stroke={HMK_V4_PALETTE.ink} strokeWidth={4} />
      <polygon points="320,600 342,588 342,612" fill={HMK_V4_PALETTE.ink} />
      <polygon points="760,600 738,588 738,612" fill={HMK_V4_PALETTE.ink} />
      {shot.propLabel && (
        <g transform="translate(540, 540)">
          <rect x={-140} y={-28} width={280} height={54} rx={27} fill={HMK_V4_PALETTE.ink} />
          <text
            x={0}
            y={8}
            textAnchor="middle"
            fill="#FFF9F0"
            fontSize={30}
            fontWeight={800}
            fontFamily="Vazirmatn, Tahoma, sans-serif"
          >
            {shot.propLabel}
          </text>
        </g>
      )}
      <g transform="translate(300, 600)">
        <circle r={68} fill="#243044" />
        <circle r={42} fill="#F1C7A3" />
        <circle cx={-12} cy={-8} r={10} fill={HMK_V4_PALETTE.gold} opacity={0.9} />
        <text y={112} textAnchor="middle" fill={HMK_V4_PALETTE.ink} fontSize={30} fontWeight={800} fontFamily="Vazirmatn, Tahoma, sans-serif">من</text>
      </g>
      <g transform="translate(780, 600)">
        <circle r={64} fill="#5D6978" />
        <circle r={39} fill="#E5B996" />
        <text y={112} textAnchor="middle" fill={HMK_V4_PALETTE.inkMuted} fontSize={30} fontWeight={700} fontFamily="Vazirmatn, Tahoma, sans-serif">سکوت</text>
      </g>
    </svg>
  );
};

const ScenePropOverlay: React.FC<{
  shot: ShotV4;
  localFrame: number;
  fps: number;
  accentColor: string;
}> = ({ shot, localFrame, fps, accentColor }) => {
  const enter = spring({ frame: localFrame, fps, config: { damping: 16, stiffness: 120 } });

  if (shot.prop === "glass_wall") {
    return (
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "12%",
          bottom: "10%",
          width: 18,
          marginLeft: -9,
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.85), rgba(148,163,184,0.35), rgba(255,255,255,0.80))",
          border: "2px solid rgba(255,255,255,0.9)",
          boxShadow: "0 0 36px rgba(14,165,233,0.35)",
          borderRadius: 12,
          transform: `scaleY(${enter})`,
        }}
      >
        {shot.propLabel && (
          <div
            style={{
              position: "absolute",
              top: 28,
              left: "50%",
              transform: "translateX(-50%)",
              whiteSpace: "nowrap",
              background: HMK_V4_PALETTE.ink,
              color: "#FFF9F0",
              padding: "10px 26px",
              borderRadius: 999,
              fontSize: 30,
              fontWeight: 800,
            }}
          >
            {shot.propLabel}
          </div>
        )}
      </div>
    );
  }

  if (shot.prop === "distance_ruler") {
    return (
      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          top: 210,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transform: `scaleX(${enter})`,
        }}
      >
        <div
          style={{
            background: HMK_V4_PALETTE.ink,
            color: "#FFF9F0",
            padding: "8px 26px",
            borderRadius: 999,
            fontSize: 32,
            fontWeight: 800,
            marginBottom: 12,
          }}
        >
          {shot.propLabel || "فاصله سکوت"}
        </div>
        <div style={{ width: "100%", height: 6, background: accentColor, borderRadius: 999 }} />
      </div>
    );
  }

  if (shot.prop === "heavy_weight") {
    return (
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 220,
          transform: `translateX(-50%) translateY(${(1 - enter) * -90}px)`,
          background: "#1E2430",
          color: "#FFF9F0",
          padding: "20px 38px",
          borderRadius: 24,
          boxShadow: "0 20px 44px rgba(30,36,48,0.22)",
          fontSize: 36,
          fontWeight: 900,
        }}
      >
        {shot.propLabel || "سنگینی سکوت"}
      </div>
    );
  }

  if (shot.prop === "clock_pulse") {
    const minutes = Math.min(5, Math.floor(1 + (localFrame / fps) * 2.1));
    return (
      <div
        style={{
          position: "absolute",
          top: 190,
          right: 88,
          background: "rgba(255,252,247,0.94)",
          border: `3px solid ${accentColor}`,
          borderRadius: 999,
          padding: "14px 30px",
          fontSize: 34,
          fontWeight: 900,
          color: HMK_V4_PALETTE.ink,
          boxShadow: HMK_V4_PALETTE.cardShadow,
          transform: `scale(${enter})`,
        }}
      >
        {shot.propLabel || `${toPersianDigits(minutes)} دقیقه گذشت...`}
      </div>
    );
  }

  if (shot.prop === "fridge_tea") {
    return (
      <div
        style={{
          position: "absolute",
          right: 76,
          top: 260,
          width: 210,
          height: 360,
          borderRadius: 24,
          background: "#E8EEF5",
          border: "4px solid #CBD5E1",
          boxShadow: "0 18px 36px rgba(30,36,48,0.12)",
          transform: `translateY(${(1 - enter) * 40}px)`,
        }}
      >
        <div style={{ height: 118, borderBottom: "4px solid #CBD5E1", position: "relative" }}>
          <div style={{ position: "absolute", left: 20, top: 38, width: 10, height: 44, borderRadius: 6, background: "#64748B" }} />
        </div>
        <div style={{ position: "absolute", left: 20, top: 148, width: 10, height: 82, borderRadius: 6, background: "#64748B" }} />
        <div
          style={{
            position: "absolute",
            left: -76,
            bottom: 24,
            background: HMK_V4_PALETTE.goldSoft,
            border: `3px solid ${HMK_V4_PALETTE.gold}`,
            borderRadius: 18,
            padding: "10px 18px",
            fontSize: 32,
          }}
        >
          ☕
        </div>
      </div>
    );
  }

  return null;
};

/** Skill Module: split_compare — Dual tension vs calm panel (theotheryou.official pattern) */
const SplitCompareSkillStage: React.FC<{
  episode: EpisodeV4;
  progress: number;
}> = ({ episode, progress }) => {
  const labels = episode.compareLabels || {
    top: "۱. سرزنش",
    topSub: "فاصله و تنش بیشتر می‌شود",
    bottom: "۲. همدلی",
    bottomSub: "آرامش و نزدیکی برمی‌گردد",
  };
  const driftApart = interpolate(progress, [0.1, 0.55], [0, 66], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const moveCloser = interpolate(progress, [0.45, 0.85], [44, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const topOpacity = interpolate(progress, [0.48, 0.65], [1, 0.58], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bottomOpacity = interpolate(progress, [0.42, 0.6], [0.7, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const w = REELS_SAFE_ZONE.contentWidth;

  const renderPanel = (
    topY: number,
    border: string,
    badgeBg: string,
    softFill: string,
    title: string,
    sub: string | undefined,
    opacity: number,
    gapOffset: number,
    calm: boolean
  ) => (
    <div
      style={{
        position: "absolute",
        top: topY,
        left: REELS_SAFE_ZONE.left,
        width: w,
        height: 465,
        borderRadius: 34,
        background: HMK_V4_PALETTE.cardBg,
        border: `2.5px solid ${border}`,
        boxShadow: HMK_V4_PALETTE.cardShadow,
        opacity,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 22,
          right: 26,
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <span
          style={{
            background: badgeBg,
            color: "#FFFFFF",
            borderRadius: 999,
            padding: "8px 22px",
            fontSize: 28,
            fontWeight: 900,
          }}
        >
          {title}
        </span>
        {sub && (
          <span style={{ fontSize: 24, fontWeight: 700, color: HMK_V4_PALETTE.inkMuted }}>
            {sub}
          </span>
        )}
      </div>
      <svg width={w} height={465} viewBox={`0 0 ${w} 465`}>
        {calm && (
          <circle
            cx={w / 2}
            cy={265}
            r={interpolate(progress, [0.45, 0.9], [90, 155], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}
            fill={softFill}
            opacity={0.62}
          />
        )}
        <line x1={48} y1={372} x2={w - 48} y2={372} stroke={border} strokeWidth={calm ? 5 : 3} />
        {!calm && (
          <path
            d={`M ${w / 2 - 16} 372 L ${w / 2} 400 L ${w / 2 + 16} 372`}
            fill="none"
            stroke={border}
            strokeWidth={4}
          />
        )}
        {[
          { x: w / 2 - 86 - gapOffset, fill: softFill, tilt: calm ? 0 : -8 },
          { x: w / 2 + 86 + gapOffset, fill: "#EAE6DF", tilt: calm ? 0 : 8 },
        ].map((fig, i) => (
          <g key={i} transform={`translate(${fig.x}, 288) rotate(${fig.tilt})`}>
            <path d="M -26 22 C -26 0 -14 -4 0 -4 C 14 -4 26 0 26 22 L 22 84 L -22 84 Z" fill={fig.fill} stroke={HMK_V4_PALETTE.ink} strokeWidth={3.5} />
            <circle cx={0} cy={-26} r={22} fill="#FFFDF9" stroke={HMK_V4_PALETTE.ink} strokeWidth={3.5} />
            <circle cx={-7} cy={-29} r={2.6} fill={HMK_V4_PALETTE.ink} />
            <circle cx={7} cy={-29} r={2.6} fill={HMK_V4_PALETTE.ink} />
            <path d={calm ? "M -7 -21 Q 0 -15 7 -21" : "M -7 -18 Q 0 -22 7 -18"} fill="none" stroke={HMK_V4_PALETTE.ink} strokeWidth={2.6} strokeLinecap="round" />
          </g>
        ))}
      </svg>
    </div>
  );

  return (
    <>
      {renderPanel(224, HMK_V4_PALETTE.coral, HMK_V4_PALETTE.coral, HMK_V4_PALETTE.coralSoft, labels.top, labels.topSub, topOpacity, driftApart, false)}
      {renderPanel(728, HMK_V4_PALETTE.teal, HMK_V4_PALETTE.teal, HMK_V4_PALETTE.tealSoft, labels.bottom, labels.bottomSub, bottomOpacity, moveCloser, true)}
    </>
  );
};

/** Skill Module: step_metaphor — Negative labels turned into stairs (thequietfixx pattern) */
const StepMetaphorSkillStage: React.FC<{
  episode: EpisodeV4;
  progress: number;
}> = ({ episode, progress }) => {
  const blocks =
    episode.stepBlocks && episode.stepBlocks.length > 0
      ? episode.stepBlocks.slice(0, 5)
      : ["نمی‌تونی", "زیادی حساسی", "دیره", "کافی نیست", "ولش کن"];
  const activeStep = Math.min(blocks.length - 1, Math.floor(progress * blocks.length));
  const w = REELS_SAFE_ZONE.contentWidth;

  return (
    <div
      style={{
        position: "absolute",
        top: 230,
        left: REELS_SAFE_ZONE.left,
        width: w,
        height: 980,
      }}
    >
      <svg width={w} height={980} viewBox={`0 0 ${w} 980`}>
        {blocks.map((label, i) => {
          const bx = 60 + i * 145;
          const by = 780 - i * 112;
          const lit = i <= activeStep;
          return (
            <g key={i}>
              <rect
                x={bx}
                y={by}
                width={175}
                height={78}
                rx={16}
                fill={lit ? HMK_V4_PALETTE.tealSoft : HMK_V4_PALETTE.coralSoft}
                stroke={lit ? HMK_V4_PALETTE.teal : HMK_V4_PALETTE.coral}
                strokeWidth={3.5}
              />
              <text
                x={bx + 87.5}
                y={by + 48}
                textAnchor="middle"
                fill={HMK_V4_PALETTE.ink}
                fontSize={24}
                fontWeight={900}
                fontFamily="Vazirmatn, Tahoma, sans-serif"
              >
                {label}
              </text>
            </g>
          );
        })}
        {/* Minimal figure climbing the blocks */}
        <g
          transform={`translate(${148 + activeStep * 145}, ${712 - activeStep * 112})`}
        >
          <circle cx={0} cy={-26} r={20} fill="#FFFDF9" stroke={HMK_V4_PALETTE.ink} strokeWidth={3.5} />
          <path d="M -20 18 C -20 0 -10 -4 0 -4 C 10 -4 20 0 20 18 L 16 64 L -16 64 Z" fill={HMK_V4_PALETTE.goldSoft} stroke={HMK_V4_PALETTE.ink} strokeWidth={3.5} />
        </g>
      </svg>
    </div>
  );
};

export type StoryTemplateV4Props = EpisodeV4 & {
  /** Optional Track B kinetic stat/chart popup overlay hook */
  statPopup?: Omit<KineticStatPopupProps, "placement">;
};

export const StoryTemplateV4: React.FC<StoryTemplateV4Props> = (episode) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const shotIndex = Math.max(
    0,
    episode.shots.findIndex((s) => currentSec >= s.startSec && currentSec < s.endSec)
  );
  const activeShot =
    shotIndex >= 0 ? episode.shots[shotIndex] : episode.shots[episode.shots.length - 1];
  const prevShot = shotIndex > 0 ? episode.shots[shotIndex - 1] : undefined;

  const shotStartFrame = Math.round(activeShot.startSec * fps);
  const shotEndFrame = Math.round(activeShot.endSec * fps);
  const localFrame = Math.max(0, frame - shotStartFrame);
  const shotLen = Math.max(1, shotEndFrame - shotStartFrame);

  const isCtaPhase = currentSec >= episode.totalSec - 3.2;
  const accentColor = ACCENT_MAP[activeShot.accent];
  const layoutSkill = episode.layoutSkill || "story_stage";

  // Active module set: shot overrides take precedence over episode modules
  const activeModules = new Set<SkillModuleId>([
    ...(episode.modules ?? DEFAULT_MODULES),
    ...(activeShot.modules ?? []),
  ]);
  const hasModule = (id: SkillModuleId) => activeModules.has(id);

  const enforcedPct = Math.max(45, activeShot.heroHeightPct);
  const heroHeightPx = Math.round((1920 * enforcedPct) / 100);

  const driftZoom = interpolate(localFrame, [0, shotLen], [1.0, 1.055], {
    extrapolateRight: "clamp",
  });
  const driftX =
    activeShot.camera === "closeup"
      ? 0
      : interpolate(localFrame, [0, shotLen], [-14, 14], { extrapolateRight: "clamp" });

  const cutPop = spring({
    frame: localFrame,
    fps,
    config: { damping: 16, stiffness: 160 },
  });

  const progress = Math.min(1, Math.max(0, currentSec / Math.max(1, episode.totalSec)));
  const progressPct = progress * 100;

  const stepText = toPersianDigits(String(shotIndex + 1).padStart(2, "0"));
  const clockText =
    activeShot.clockLabel
      ? toPersianDigits(activeShot.clockLabel)
      : hasModule("time_pressure") && episode.timeLabels && episode.timeLabels.length > 0
        ? toPersianDigits(
            episode.timeLabels[
              Math.min(episode.timeLabels.length - 1, Math.floor(progress * episode.timeLabels.length))
            ]
          )
        : null;

  const washColor =
    activeShot.accent === "coral"
      ? HMK_V4_PALETTE.coral
      : activeShot.accent === "teal"
        ? HMK_V4_PALETTE.teal
        : HMK_V4_PALETTE.gold;

  return (
    <AbsoluteFill
      dir="rtl"
      style={{
        background: `linear-gradient(180deg, ${HMK_V4_PALETTE.bgTop} 0%, ${HMK_V4_PALETTE.bgBottom} 100%)`,
        fontFamily: "Vazirmatn, Tahoma, sans-serif",
        overflow: "hidden",
      }}
    >
      {episode.audioFile && <Audio src={staticFile(episode.audioFile)} />}

      {/* Warm Editorial Dot Grid */}
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(${HMK_V4_PALETTE.gridDot} 2px, transparent 2px)`,
          backgroundSize: "42px 42px",
          opacity: 0.9,
        }}
      />

      {/* Emotional Temperature Wash */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background: `radial-gradient(circle at 50% 38%, ${washColor} 0%, transparent 62%)`,
          opacity: 0.14,
        }}
      />

      {/* Top Editorial Header: Topic + Optional Live Clock / Step Numeral */}
      {!isCtaPhase && (
        <div
          style={{
            position: "absolute",
            top: 86,
            left: 64,
            right: 64,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            zIndex: 25,
          }}
        >
          <div
            style={{
              background: "rgba(255,252,247,0.90)",
              border: `2px solid ${HMK_V4_PALETTE.cardBorder}`,
              borderRadius: 999,
              padding: "10px 26px",
              fontSize: 28,
              fontWeight: 800,
              color: HMK_V4_PALETTE.ink,
              boxShadow: HMK_V4_PALETTE.cardShadow,
            }}
          >
            {episode.topic}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {clockText && (
              <div
                style={{
                  background: "rgba(255,252,247,0.92)",
                  border: `2px solid ${accentColor}`,
                  borderRadius: 999,
                  padding: "8px 22px",
                  fontSize: 26,
                  fontWeight: 900,
                  color: HMK_V4_PALETTE.ink,
                }}
              >
                {clockText}
              </div>
            )}
            {(hasModule("step_numeral") || layoutSkill === "numbered_editorial") && (
              <div
                style={{
                  fontSize: layoutSkill === "numbered_editorial" ? 64 : 40,
                  fontWeight: 900,
                  color: accentColor,
                  borderBottom: `4px solid ${accentColor}`,
                  lineHeight: 1.0,
                  paddingBottom: 2,
                }}
              >
                {stepText}
              </div>
            )}
          </div>
        </div>
      )}

      {/* === SKILL-ROUTED MAIN STAGE === */}
      {!isCtaPhase ? (
        layoutSkill === "split_compare" ? (
          <SplitCompareSkillStage episode={episode} progress={progress} />
        ) : layoutSkill === "step_metaphor" ? (
          <StepMetaphorSkillStage episode={episode} progress={progress} />
        ) : (
          <AbsoluteFill
            style={{
              top: 120,
              bottom: 310,
              overflow: "hidden",
              transform: `scale(${layoutSkill === "pov_reveal" ? driftZoom + 0.08 : driftZoom}) translateX(${driftX}px)`,
              transformOrigin: "50% 50%",
              opacity: interpolate(cutPop, [0, 1], [0.82, 1]),
            }}
          >
            {/* POV reveal framing ring */}
            {layoutSkill === "pov_reveal" && (
              <AbsoluteFill
                style={{
                  pointerEvents: "none",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    width: 680,
                    height: 680,
                    borderRadius: "50%",
                    border: `4px dashed ${accentColor}`,
                    boxShadow: `0 0 0 999px rgba(21, 24, 30, 0.08)`,
                  }}
                />
                {activeShot.povLabel && (
                  <div
                    style={{
                      position: "absolute",
                      top: 90,
                      background: HMK_V4_PALETTE.ink,
                      color: "#FFF9F0",
                      padding: "10px 26px",
                      borderRadius: 999,
                      fontSize: 28,
                      fontWeight: 800,
                    }}
                  >
                    {activeShot.povLabel}
                  </div>
                )}
              </AbsoluteFill>
            )}

            <ScenePropOverlay
              shot={activeShot}
              localFrame={localFrame}
              fps={fps}
              accentColor={accentColor}
            />

            {activeShot.camera === "top_down" ? (
              <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100%" }}>
                <TopDownScene
                  shot={activeShot}
                  localFrame={localFrame}
                  fps={fps}
                  accentColor={accentColor}
                />
              </div>
            ) : activeShot.camera === "two_shot" || activeShot.camera === "side_split" ? (
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  justifyContent: "center",
                  gap: 64,
                  alignItems: "center",
                  padding: "0 36px 24px 36px",
                }}
              >
                <RiggedHeroV4
                  pose={activeShot.heroPose}
                  previousPose={prevShot?.heroPose}
                  shotLocalFrame={localFrame}
                  globalFrame={frame}
                  fps={fps}
                  variant="hero"
                  heightPx={Math.round(heroHeightPx * 0.72)}
                  accentColor={accentColor}
                />
                <RiggedHeroV4
                  pose={activeShot.partnerPose || "silent_turn"}
                  previousPose={prevShot?.partnerPose}
                  shotLocalFrame={localFrame}
                  globalFrame={frame}
                  fps={fps}
                  variant="partner"
                  heightPx={Math.round(heroHeightPx * 0.68)}
                  accentColor="#94A3B8"
                />
              </div>
            ) : (
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  justifyContent: activeShot.camera === "over_shoulder" ? "flex-start" : "center",
                  alignItems: "center",
                  paddingBottom: activeShot.camera === "closeup" ? 0 : 16,
                  paddingLeft: activeShot.camera === "over_shoulder" ? 60 : 0,
                }}
              >
                <RiggedHeroV4
                  pose={activeShot.heroPose}
                  previousPose={prevShot?.heroPose}
                  shotLocalFrame={localFrame}
                  globalFrame={frame}
                  fps={fps}
                  variant="hero"
                  heightPx={heroHeightPx}
                  accentColor={accentColor}
                />
              </div>
            )}
          </AbsoluteFill>
        )
      ) : (
        /* === CLEAN END CTA (with optional A/B comment magnet module) === */
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            padding: "0 80px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              background: HMK_V4_PALETTE.cardBg,
              border: `3px solid ${HMK_V4_PALETTE.gold}`,
              borderRadius: 42,
              padding: "64px 52px",
              boxShadow: HMK_V4_PALETTE.cardShadow,
              transform: `scale(${cutPop})`,
            }}
          >
            {(hasModule("ab_cta") || episode.abQuestion) && episode.abQuestion && (
              <div
                style={{
                  display: "inline-block",
                  background: HMK_V4_PALETTE.tealSoft,
                  color: HMK_V4_PALETTE.tealDeep,
                  border: `2px solid ${HMK_V4_PALETTE.teal}`,
                  padding: "10px 26px",
                  borderRadius: 999,
                  fontSize: 28,
                  fontWeight: 900,
                  marginBottom: 22,
                }}
              >
                {episode.abQuestion}
              </div>
            )}
            <div
              style={{
                fontSize: 48,
                fontWeight: 900,
                color: HMK_V4_PALETTE.ink,
                lineHeight: 1.45,
                marginBottom: 24,
              }}
            >
              {episode.ctaTitle}
            </div>
            <div
              style={{
                display: "inline-block",
                background: HMK_V4_PALETTE.ink,
                color: HMK_V4_PALETTE.gold,
                padding: "16px 40px",
                borderRadius: 999,
                fontSize: 38,
                fontWeight: 800,
                direction: "ltr",
              }}
            >
              {episode.ctaHandle}
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* Optional Kinetic Stat Popup module */}
      {!isCtaPhase && hasModule("stat_popup") && episode.statPopup && (
        <KineticStatPopup {...episode.statPopup} placement="top" />
      )}

      {/* Word-highlight subtitle module */}
      {!isCtaPhase && activeShot.subtitle && hasModule("word_highlight") && (
        <SubtitleRhythm
          key={`sub-${shotIndex}`}
          text={activeShot.subtitle}
          startFrame={shotStartFrame}
          durationFrames={shotLen}
          accentColor={accentColor}
          bottomOffset={REELS_SAFE_ZONE.subtitleBottom}
        />
      )}

      {/* Bottom Editorial Timeline with glowing dot */}
      {hasModule("timeline_dots") && (
        <div
          style={{
            position: "absolute",
            bottom: 132,
            left: 72,
            right: 72,
            height: 22,
            display: "flex",
            alignItems: "center",
            zIndex: 30,
          }}
        >
          <div
            style={{
              position: "relative",
              width: "100%",
              height: 4,
              borderRadius: 999,
              background: "rgba(21, 24, 30, 0.14)",
            }}
          >
            <div
              style={{
                position: "absolute",
                right: 0,
                top: 0,
                width: `${progressPct}%`,
                height: "100%",
                background: accentColor,
                borderRadius: 999,
              }}
            />
            <div
              style={{
                position: "absolute",
                right: `${progressPct}%`,
                top: "50%",
                width: 16,
                height: 16,
                borderRadius: "50%",
                background: accentColor,
                boxShadow: `0 0 14px ${accentColor}`,
                transform: "translate(50%, -50%)",
              }}
            />
          </div>
        </div>
      )}

      {/* Minimal Bottom Signature */}
      <div
        style={{
          position: "absolute",
          bottom: 58,
          left: 0,
          right: 0,
          textAlign: "center",
          fontSize: 26,
          fontWeight: 700,
          color: HMK_V4_PALETTE.inkMuted,
          opacity: 0.78,
        }}
      >
        حمید کتابفروش • hamidhmk.ir
      </div>

      {/* Editorial Grain & Soft Vignette */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse at 50% 45%, transparent 60%, rgba(21, 24, 30, 0.09) 100%)",
          zIndex: 45,
        }}
      />
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          opacity: 0.035,
          backgroundImage:
            "radial-gradient(rgba(21,24,30,0.85) 0.7px, transparent 0.7px)",
          backgroundSize: "4px 4px",
          zIndex: 46,
        }}
      />
    </AbsoluteFill>
  );
};
