import React from "react";
import { AbsoluteFill, Easing, getInputProps, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  HMK_THEME,
  hexToRgbString,
  resolveHmkCoverPalette,
  type HmkCoverPalette,
  type HmkOpenerTemplate,
} from "./hmkThemeConfig";
import { HMK_LOCKED_SCRIPT } from "./hmkScriptConfig";
import { HmkActorRigV2, type ActorEmotion, type ActorV2Keyframe } from "./HmkActorRigV2";
import { HMK_V2_FONT, HMK_V2_FONT_CSS } from "./HmkKineticTypeV2";
import { HmkVisualMetaphor } from "./HmkVisualMetaphor";

const VALID_TEMPLATES: HmkOpenerTemplate[] = ["A", "B", "C", "D", "E", "F"];

interface CoverInputProps {
  episodeId?: string;
  openerTemplate?: string;
  coverPalette?: string;
  coverTitle?: string;
  coverSubtitle?: string;
}

function readCoverInputs(): CoverInputProps {
  try {
    const raw = getInputProps() as Record<string, unknown> | undefined;
    if (!raw || typeof raw !== "object") return {};
    return {
      episodeId: typeof raw.episodeId === "string" ? raw.episodeId : undefined,
      openerTemplate: typeof raw.openerTemplate === "string" ? raw.openerTemplate : undefined,
      coverPalette: typeof raw.coverPalette === "string" ? raw.coverPalette : undefined,
      coverTitle: typeof raw.coverTitle === "string" ? raw.coverTitle : undefined,
      coverSubtitle: typeof raw.coverSubtitle === "string" ? raw.coverSubtitle : undefined,
    };
  } catch {
    return {};
  }
}

function hashTopic(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) >>> 0;
  }
  return h;
}

function mapToActorEmotion(e?: string): ActorEmotion {
  if (e === "anger") return "angry";
  if (e === "depression") return "depressed";
  if (e === "despair") return "numb";
  if (e === "insight") return "clarity";
  if (e === "calm" || e === "acceptance") return "explaining";
  return "anxious";
}

function resolveTemplate(override?: HmkOpenerTemplate, inputTemplate?: string, seedKey?: string): HmkOpenerTemplate {
  if (override) return override;
  if (inputTemplate && VALID_TEMPLATES.includes(inputTemplate as HmkOpenerTemplate)) {
    return inputTemplate as HmkOpenerTemplate;
  }
  if (HMK_THEME.openerTemplate) return HMK_THEME.openerTemplate;
  const key = seedKey || HMK_LOCKED_SCRIPT.topic;
  return VALID_TEMPLATES[hashTopic(key) % VALID_TEMPLATES.length];
}

const BrandPill: React.FC<{ palette: HmkCoverPalette; accentRgb: string }> = ({ palette, accentRgb }) => (
  <div
    style={{
      position: "absolute",
      bottom: 210,
      left: 0,
      right: 0,
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 14,
        padding: "14px 36px",
        borderRadius: 999,
        background: palette.pillBg,
        border: `2px solid rgba(${accentRgb}, 0.65)`,
        boxShadow: `0 12px 32px ${palette.shadowColor}`,
        fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif",
        fontWeight: 900,
        fontSize: 38,
        letterSpacing: "0.14em",
        direction: "ltr",
      }}
    >
      <span
        style={{
          width: 12,
          height: 12,
          borderRadius: "50%",
          backgroundColor: palette.cardAccent,
        }}
      />
      <span style={{ color: palette.cardAccent }}>HAMID</span>
      <span style={{ color: palette.pillText }}>HMK.IR</span>
    </div>
  </div>
);

export interface HmkCoverContentProps {
  opacity?: number;
  templateOverride?: HmkOpenerTemplate;
  paletteOverride?: string;
  animFrame?: number;
}

export const HmkCoverContent: React.FC<HmkCoverContentProps> = ({
  opacity = 1,
  templateOverride,
  paletteOverride,
  animFrame = 12,
}) => {
  const { fps } = useVideoConfig();
  const inputs = readCoverInputs();
  const hook = HMK_LOCKED_SCRIPT.beats[0];
  const seedKey = inputs.episodeId || `${HMK_LOCKED_SCRIPT.topic}-${hook?.title ?? ""}`;
  const tpl = resolveTemplate(templateOverride, inputs.openerTemplate, seedKey);
  const palette = resolveHmkCoverPalette(seedKey, paletteOverride ?? inputs.coverPalette);
  const isLight = palette.polarity === "light";

  const titleText = inputs.coverTitle || hook?.title || HMK_LOCKED_SCRIPT.topic;
  const subText = inputs.coverSubtitle || hook?.subtitle || "";

  const seed = hashTopic(seedKey);
  const charOnLeft =
    HMK_THEME.charSide === "left"
      ? true
      : HMK_THEME.charSide === "right"
      ? false
      : seed % 2 === 0;

  const accentRgb = hexToRgbString(palette.cardAccent);
  const glowRgb = hexToRgbString(palette.glowColor);
  const heartRgb = hexToRgbString(palette.heartColor);
  const pop = spring({
    frame: Math.max(0, animFrame),
    fps: fps || 30,
    config: { damping: 16, stiffness: 210 },
  });

  const headlineShadow = isLight ? "none" : `0 12px 36px ${palette.shadowColor}`;
  const baseRootStyle: React.CSSProperties = {
    backgroundColor: palette.bgColor,
    opacity,
    overflow: "hidden",
    pointerEvents: "none",
    zIndex: 90,
    fontFamily: HMK_V2_FONT,
  };

  // Template E: Diagonal Editorial Poster with Right Accent Bar & Bottom-Right Bust
  if (tpl === "E") {
    return (
      <AbsoluteFill style={baseRootStyle} dir="rtl" lang="fa">
        <style>{HMK_V2_FONT_CSS}</style>
        <AbsoluteFill
          style={{
            background: `linear-gradient(125deg, rgba(${accentRgb}, ${isLight ? 0.14 : 0.22}) 0%, rgba(${glowRgb}, ${isLight ? 0.24 : 0.34}) 55%, rgba(0,0,0,0) 100%)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 230,
            left: 84,
            right: 84,
            display: "flex",
            flexDirection: "row",
            alignItems: "stretch",
            gap: 28,
            transform: `translateY(${interpolate(pop, [0, 1], [-24, 0])}px)`,
          }}
        >
          <div
            style={{
              width: 14,
              borderRadius: 12,
              background: palette.cardAccent,
              flexShrink: 0,
            }}
          />
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 26, flex: 1 }}>
            <div
              style={{
                padding: "12px 28px",
                borderRadius: 14,
                background: palette.cardAccent,
                color: palette.accentTextOnFill,
                fontSize: 38,
                fontWeight: 900,
              }}
            >
              {HMK_LOCKED_SCRIPT.topic}
            </div>
            <div
              style={{
                fontSize: 84,
                fontWeight: 900,
                lineHeight: 1.24,
                color: palette.headlineColor,
                textShadow: headlineShadow,
                display: "-webkit-box",
                WebkitLineClamp: 3,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}
            >
              {titleText}
            </div>
          </div>
        </div>

        {subText ? (
          <div
            style={{
              position: "absolute",
              top: 860,
              left: 84,
              right: 340,
              textAlign: "right",
              padding: "28px 34px",
              borderRadius: 24,
              background: palette.cardBg,
              border: `2px solid ${palette.cardBorder}`,
              boxShadow: `0 18px 44px ${palette.shadowColor}`,
              fontSize: 42,
              fontWeight: 800,
              color: palette.subtextColor,
              lineHeight: 1.44,
              transform: `translateY(${interpolate(pop, [0, 1], [32, 0])}px)`,
            }}
          >
            {subText}
          </div>
        ) : null}

        <div
          style={{
            position: "absolute",
            right: 40,
            top: 900,
            transform: `scale(0.76) translateY(${interpolate(pop, [0, 1], [36, 0])}px)`,
            transformOrigin: "top right",
            filter: isLight ? "none" : `drop-shadow(0 0 24px rgba(${heartRgb}, 0.28))`,
          }}
        >
          <HmkActorRigV2
            keyframes={[
              {
                frame: 0,
                emotion: mapToActorEmotion(hook?.emotion),
                stageX: 0,
                stageY: 0,
                facingDeg: -22,
                handPose: "temple",
                spineBendDeg: -8,
                heartGlow: 0.9,
              },
              { frame: 90, emotion: mapToActorEmotion(hook?.emotion), facingDeg: -22, handPose: "temple", heartGlow: 0.9 },
            ]}
            audioEnvelope={[0.45, 0.55, 0.45]}
          />
        </div>
        <BrandPill palette={palette} accentRgb={accentRgb} />
      </AbsoluteFill>
    );
  }

  // Template F: Framed Diagnostic Card with Top Accent Band & Centered Headline
  if (tpl === "F") {
    return (
      <AbsoluteFill style={baseRootStyle} dir="rtl" lang="fa">
        <style>{HMK_V2_FONT_CSS}</style>
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 220,
            background: `linear-gradient(180deg, rgba(${accentRgb}, ${isLight ? 0.20 : 0.30}) 0%, rgba(0,0,0,0) 100%)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 360,
            background: `linear-gradient(0deg, rgba(${glowRgb}, ${isLight ? 0.28 : 0.36}) 0%, rgba(0,0,0,0) 100%)`,
          }}
        />

        <div
          style={{
            position: "absolute",
            top: 300,
            left: 84,
            right: 84,
            padding: "58px 54px",
            borderRadius: 36,
            background: palette.cardBg,
            border: `3px solid ${palette.cardBorder}`,
            boxShadow: `0 24px 60px ${palette.shadowColor}`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 34,
            textAlign: "center",
            transform: `scale(${interpolate(pop, [0, 1], [0.94, 1])})`,
          }}
        >
          <div
            style={{
              padding: "12px 30px",
              borderRadius: 999,
              background: palette.badgeBg,
              color: palette.badgeText,
              fontSize: 38,
              fontWeight: 900,
            }}
          >
            {HMK_LOCKED_SCRIPT.topic}
          </div>
          <HmkVisualMetaphor
            symbol={hook?.visualSymbol ?? "spark"}
            x={0}
            y={0}
            color={palette.cardAccent}
            size={190}
            enterFrame={0}
          />
          <div
            style={{
              fontSize: 82,
              fontWeight: 900,
              color: palette.headlineColor,
              lineHeight: 1.24,
              textShadow: headlineShadow,
            }}
          >
            {titleText}
          </div>
          {subText ? (
            <div style={{ fontSize: 40, fontWeight: 700, color: palette.subtextColor, lineHeight: 1.45 }}>
              {subText}
            </div>
          ) : null}
        </div>
        <BrandPill palette={palette} accentRgb={accentRgb} />
      </AbsoluteFill>
    );
  }

  // Template B: Kinetic Chat / Message Opener
  if (tpl === "B") {
    return (
      <AbsoluteFill style={baseRootStyle} dir="rtl" lang="fa">
        <style>{HMK_V2_FONT_CSS}</style>
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle 800px at 80% 20%, rgba(${glowRgb}, ${isLight ? 0.25 : 0.42}) 0%, rgba(0,0,0,0) 70%)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 260,
            left: 84,
            right: 84,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 28,
            transform: `translateY(${interpolate(pop, [0, 1], [-20, 0])}px)`,
          }}
        >
          <div
            style={{
              padding: "12px 28px",
              borderRadius: 999,
              background: palette.badgeBg,
              color: palette.badgeText,
              fontSize: 38,
              fontWeight: 900,
            }}
          >
            {HMK_LOCKED_SCRIPT.topic}
          </div>
          <div
            style={{
              fontSize: 82,
              fontWeight: 900,
              lineHeight: 1.24,
              color: palette.headlineColor,
              textShadow: headlineShadow,
            }}
          >
            {titleText}
          </div>
          {subText ? (
            <div
              style={{
                width: "100%",
                padding: "30px 38px",
                borderRadius: "28px 28px 8px 28px",
                background: palette.cardBg,
                border: `2px solid ${palette.cardBorder}`,
                boxShadow: `0 18px 44px ${palette.shadowColor}`,
                fontSize: 44,
                fontWeight: 800,
                color: palette.subtextColor,
                lineHeight: 1.44,
              }}
            >
              {subText}
            </div>
          ) : null}
        </div>
        <div
          style={{
            position: "absolute",
            left: 140,
            top: 930,
            transform: `scale(0.76) translateY(${interpolate(pop, [0, 1], [34, 0])}px)`,
            transformOrigin: "top left",
            filter: isLight ? "none" : `drop-shadow(0 0 24px rgba(${heartRgb}, 0.28))`,
          }}
        >
          <HmkActorRigV2
            keyframes={[
              {
                frame: 0,
                emotion: mapToActorEmotion(hook?.emotion),
                stageX: 0,
                stageY: 0,
                facingDeg: 20,
                handPose: "temple",
                spineBendDeg: 8,
                heartGlow: 0.9,
              },
              { frame: 90, emotion: mapToActorEmotion(hook?.emotion), facingDeg: 20, handPose: "temple", heartGlow: 0.9 },
            ]}
            audioEnvelope={[0.4, 0.5, 0.4]}
          />
        </div>
        <BrandPill palette={palette} accentRgb={accentRgb} />
      </AbsoluteFill>
    );
  }

  // Template C: Split Contrast Editorial Poster
  if (tpl === "C") {
    return (
      <AbsoluteFill style={baseRootStyle} dir="rtl" lang="fa">
        <style>{HMK_V2_FONT_CSS}</style>
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 760,
            background: palette.cardBg,
            borderBottom: `6px solid ${palette.cardAccent}`,
            padding: "240px 84px 64px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            gap: 24,
          }}
        >
          <div style={{ fontSize: 38, fontWeight: 900, color: palette.cardAccent }}>
            {HMK_LOCKED_SCRIPT.topic}
          </div>
          <div
            style={{
              fontSize: 82,
              fontWeight: 900,
              color: palette.headlineColor,
              lineHeight: 1.24,
              textShadow: headlineShadow,
            }}
          >
            {titleText}
          </div>
        </div>
        {subText ? (
          <div
            style={{
              position: "absolute",
              top: 860,
              left: 84,
              right: 84,
              padding: "36px 44px",
              borderRadius: 28,
              background: palette.badgeBg,
              border: `2px solid ${palette.cardBorder}`,
              fontSize: 48,
              fontWeight: 800,
              color: palette.headlineColor,
              lineHeight: 1.44,
              textAlign: "right",
            }}
          >
            {subText}
          </div>
        ) : null}
        <BrandPill palette={palette} accentRgb={accentRgb} />
      </AbsoluteFill>
    );
  }

  // Template D: Macro Visual Metaphor Opener
  if (tpl === "D") {
    return (
      <AbsoluteFill style={baseRootStyle} dir="rtl" lang="fa">
        <style>{HMK_V2_FONT_CSS}</style>
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle 580px at 50% 42%, rgba(${glowRgb}, ${isLight ? 0.28 : 0.44}) 0%, rgba(0,0,0,0) 72%)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 280,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            transform: `scale(${interpolate(pop, [0, 1], [0.9, 1])})`,
          }}
        >
          <HmkVisualMetaphor
            symbol={hook?.visualSymbol ?? "spark"}
            x={0}
            y={0}
            color={palette.cardAccent}
            size={300}
            enterFrame={0}
          />
        </div>
        <div
          style={{
            position: "absolute",
            top: 660,
            left: 84,
            right: 84,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 28,
          }}
        >
          <div
            style={{
              padding: "10px 28px",
              borderRadius: 999,
              background: palette.badgeBg,
              color: palette.badgeText,
              fontSize: 38,
              fontWeight: 900,
            }}
          >
            {HMK_LOCKED_SCRIPT.topic}
          </div>
          <div
            style={{
              fontSize: 84,
              fontWeight: 900,
              color: palette.headlineColor,
              lineHeight: 1.24,
              textShadow: headlineShadow,
            }}
          >
            {titleText}
          </div>
          {subText ? (
            <div style={{ fontSize: 42, fontWeight: 700, color: palette.subtextColor, lineHeight: 1.44 }}>
              {subText}
            </div>
          ) : null}
        </div>
        <BrandPill palette={palette} accentRgb={accentRgb} />
      </AbsoluteFill>
    );
  }

  // Template A: Side-Framed Expressive Character + Editorial Persian Hook
  const coverKeyframes: ActorV2Keyframe[] = [
    {
      frame: 0,
      emotion: mapToActorEmotion(hook?.emotion),
      stageX: 0,
      stageY: 0,
      facingDeg: charOnLeft ? 18 : -18,
      handPose: "temple",
      spineBendDeg: charOnLeft ? 8 : -8,
      heartGlow: 0.9,
    },
    {
      frame: 90,
      emotion: mapToActorEmotion(hook?.emotion),
      facingDeg: charOnLeft ? 18 : -18,
      handPose: "temple",
      heartGlow: 0.9,
    },
  ];
  const glowX = charOnLeft ? "26%" : "74%";

  return (
    <AbsoluteFill style={baseRootStyle} dir="rtl" lang="fa">
      <style>{HMK_V2_FONT_CSS}</style>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle 760px at ${glowX} 62%, rgba(${glowRgb}, ${isLight ? 0.24 : 0.40}) 0%, rgba(0,0,0,0) 74%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 84,
          right: 84,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 26,
          textAlign: "right",
        }}
      >
        <div
          style={{
            padding: "10px 28px",
            borderRadius: 999,
            backgroundColor: palette.badgeBg,
            color: palette.badgeText,
            fontSize: 38,
            fontWeight: 900,
          }}
        >
          {HMK_LOCKED_SCRIPT.topic}
        </div>
        <div
          style={{
            fontSize: 84,
            fontWeight: 900,
            lineHeight: 1.24,
            color: palette.headlineColor,
            textShadow: headlineShadow,
          }}
        >
          {titleText}
        </div>
        {subText ? (
          <div style={{ fontSize: 42, fontWeight: 700, color: palette.subtextColor, lineHeight: 1.44 }}>
            {subText}
          </div>
        ) : null}
      </div>
      <div
        style={{
          position: "absolute",
          left: charOnLeft ? 60 : undefined,
          right: charOnLeft ? undefined : 60,
          top: 900,
          transform: `scale(0.78) translateY(${interpolate(pop, [0, 1], [32, 0])}px)`,
          transformOrigin: charOnLeft ? "top left" : "top right",
          filter: isLight ? "none" : `drop-shadow(0 0 24px rgba(${heartRgb}, 0.28))`,
        }}
      >
        <HmkActorRigV2 keyframes={coverKeyframes} audioEnvelope={[0.35, 0.45, 0.4]} />
      </div>
      <BrandPill palette={palette} accentRgb={accentRgb} />
    </AbsoluteFill>
  );
};

export const HmkCoverStill: React.FC = () => <HmkCoverContent opacity={1} animFrame={18} />;

export const HmkCoverOverlay: React.FC<{ holdFrames?: number }> = ({ holdFrames }) => {
  const frame = useCurrentFrame();
  const inputs = readCoverInputs();
  const hook = HMK_LOCKED_SCRIPT.beats[0];
  const tpl = resolveTemplate(undefined, inputs.openerTemplate, inputs.episodeId || `${HMK_LOCKED_SCRIPT.topic}-${hook?.title ?? ""}`);
  const effectiveHold = holdFrames ?? (tpl === "A" ? 20 : 26);
  if (frame > effectiveHold) return null;
  const opacity = interpolate(
    frame,
    [0, effectiveHold - 10, effectiveHold],
    [1, 1, 0],
    {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const introScale = interpolate(frame, [0, effectiveHold], [1.045, 1.0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ transform: `scale(${introScale})`, pointerEvents: "none", zIndex: 90 }}>
      <HmkCoverContent opacity={opacity} templateOverride={tpl} animFrame={frame} />
    </AbsoluteFill>
  );
};
