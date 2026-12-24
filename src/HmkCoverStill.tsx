import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { HMK_THEME, hexToRgbString } from "./hmkThemeConfig";
import { HMK_LOCKED_SCRIPT } from "./hmkScriptConfig";
import { HmkActorRigV2, type ActorEmotion, type ActorV2Keyframe } from "./HmkActorRigV2";
import { HMK_V2_FONT, HMK_V2_FONT_CSS } from "./HmkKineticTypeV2";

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

export interface HmkCoverContentProps {
  opacity?: number;
}

export const HmkCoverContent: React.FC<HmkCoverContentProps> = ({ opacity = 1 }) => {
  const hook = HMK_LOCKED_SCRIPT.beats[0];
  const seed = hashTopic(HMK_LOCKED_SCRIPT.topic + (hook?.title ?? ""));
  const charOnLeft = seed % 2 === 0;
  const accentRgb = hexToRgbString(HMK_THEME.cardAccent);
  const glowRgb = hexToRgbString(HMK_THEME.glowColor);
  const heartRgb = hexToRgbString(HMK_THEME.heartColor);

  const actorEmotion = mapToActorEmotion(hook?.emotion);
  const coverKeyframes: ActorV2Keyframe[] = [
    {
      frame: 0,
      emotion: actorEmotion,
      stageX: 0,
      stageY: 0,
      facingDeg: charOnLeft ? 18 : -18,
      handPose: charOnLeft ? "reach" : "temple",
      gazeX: charOnLeft ? 8 : -8,
      gazeY: -2,
      heartGlow: 0.96,
      spineBendDeg: charOnLeft ? -8 : 10,
      headPitchDeg: charOnLeft ? -6 : 6,
      leftArmDeg: charOnLeft ? 48 : 22,
      rightArmDeg: charOnLeft ? -26 : -54,
      orbitSpread: 1.08,
    },
    {
      frame: 30,
      emotion: actorEmotion,
      stageX: 0,
      stageY: 0,
      facingDeg: charOnLeft ? 18 : -18,
      handPose: charOnLeft ? "reach" : "temple",
      heartGlow: 0.96,
    },
  ];

  const glowX = charOnLeft ? "26%" : "74%";
  const charLeft = charOnLeft ? -95 : 425;
  const textSideStyle: React.CSSProperties = charOnLeft
    ? { right: 78, left: 320, textAlign: "right", alignItems: "flex-end" }
    : { left: 78, right: 320, textAlign: "right", alignItems: "flex-end" };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: HMK_THEME.bgColor,
        opacity,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 90,
      }}
    >
      <style>{HMK_V2_FONT_CSS}</style>

      {/* Distinct asymmetric atmospheric backdrop per episode */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle 760px at ${glowX} 62%, rgba(${glowRgb}, 0.42) 0%, rgba(${heartRgb}, 0.14) 42%, rgba(0, 0, 0, 0) 76%), linear-gradient(${charOnLeft ? "135deg" : "225deg"}, rgba(${accentRgb}, 0.12) 0%, rgba(0,0,0,0) 48%)`,
        }}
      />

      {/* Minimal geometric diagonal frame line (breaks identical circle fingerprint) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: charOnLeft ? 390 : undefined,
          right: charOnLeft ? undefined : 390,
          width: 2,
          background: `linear-gradient(180deg, transparent 8%, rgba(${accentRgb}, 0.34) 48%, transparent 92%)`,
        }}
      />

      {/* Expressive side-framed character */}
      <div
        style={{
          position: "absolute",
          left: charLeft,
          top: 430,
          transform: "scale(1.18)",
          transformOrigin: "top left",
          filter: `drop-shadow(0 0 36px rgba(${heartRgb}, 0.28))`,
        }}
      >
        <HmkActorRigV2 keyframes={coverKeyframes} audioEnvelope={[0.35, 0.45, 0.4]} />
      </div>

      {/* Persian Hook Typography + Brand Badge */}
      <div
        style={{
          position: "absolute",
          top: 295,
          display: "flex",
          flexDirection: "column",
          gap: 24,
          direction: "rtl",
          fontFamily: HMK_V2_FONT,
          ...textSideStyle,
        }}
      >
        {/* Topic pill */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 24px",
            borderRadius: 999,
            backgroundColor: `rgba(${accentRgb}, 0.16)`,
            border: `1.5px solid rgba(${accentRgb}, 0.55)`,
            color: HMK_THEME.cardAccent,
            fontSize: 30,
            fontWeight: 800,
          }}
        >
          {HMK_LOCKED_SCRIPT.topic}
        </div>

        {/* Main bold Persian hook title */}
        <div
          style={{
            fontSize: 82,
            fontWeight: 900,
            lineHeight: 1.24,
            color: "#F8FAFC",
            textShadow: `0 8px 34px rgba(0, 0, 0, 0.72), 0 0 24px rgba(${glowRgb}, 0.35)`,
          }}
        >
          {hook?.title ?? HMK_LOCKED_SCRIPT.topic}
        </div>

        {/* Accent divider bar */}
        <div
          style={{
            width: 140,
            height: 6,
            borderRadius: 99,
            background: `linear-gradient(90deg, transparent, ${HMK_THEME.cardAccent})`,
          }}
        />

        {/* Supporting hook subtitle */}
        <div
          style={{
            fontSize: 40,
            fontWeight: 700,
            lineHeight: 1.48,
            color: "rgba(241, 245, 249, 0.92)",
            textShadow: "0 4px 18px rgba(0, 0, 0, 0.65)",
          }}
        >
          {hook?.subtitle ?? ""}
        </div>
      </div>

      {/* Prominent hamidhmk.ir brand mark at lower safe zone */}
      <div
        style={{
          position: "absolute",
          bottom: 240,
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
            background: "rgba(10, 10, 16, 0.76)",
            border: `2px solid rgba(${accentRgb}, 0.58)`,
            boxShadow: `0 12px 36px rgba(0, 0, 0, 0.45), 0 0 24px rgba(${accentRgb}, 0.18)`,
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
              backgroundColor: HMK_THEME.cardAccent,
              boxShadow: `0 0 12px ${HMK_THEME.cardAccent}`,
            }}
          />
          <span style={{ color: HMK_THEME.cardAccent }}>HAMID</span>
          <span style={{ color: "#F8FAFC" }}>HMK.IR</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const HmkCoverStill: React.FC = () => <HmkCoverContent opacity={1} />;

export const HmkCoverOverlay: React.FC<{ holdFrames?: number }> = ({
  holdFrames = 20,
}) => {
  const frame = useCurrentFrame();
  if (frame > holdFrames) return null;
  const opacity = interpolate(frame, [0, holdFrames - 6, holdFrames], [1, 1, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return <HmkCoverContent opacity={opacity} />;
};
