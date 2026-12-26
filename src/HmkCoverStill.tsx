import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { HMK_THEME, hexToRgbString, type HmkOpenerTemplate } from "./hmkThemeConfig";
import { HMK_LOCKED_SCRIPT } from "./hmkScriptConfig";
import { HmkActorRigV2, type ActorEmotion, type ActorV2Keyframe } from "./HmkActorRigV2";
import { HMK_V2_FONT, HMK_V2_FONT_CSS } from "./HmkKineticTypeV2";
import { HmkVisualMetaphor } from "./HmkVisualMetaphor";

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

function resolveTemplate(): HmkOpenerTemplate {
  if (HMK_THEME.openerTemplate) return HMK_THEME.openerTemplate;
  const templates: HmkOpenerTemplate[] = ["A", "B", "C", "D", "E", "F"];
  return templates[hashTopic(HMK_LOCKED_SCRIPT.topic) % templates.length];
}

const BrandPill: React.FC<{ accentRgb: string }> = ({ accentRgb }) => (
  <div
    style={{
      position: "absolute",
      bottom: 230,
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
        background: "rgba(10, 10, 16, 0.80)",
        border: `2px solid rgba(${accentRgb}, 0.62)`,
        boxShadow: `0 12px 36px rgba(0, 0, 0, 0.48), 0 0 24px rgba(${accentRgb}, 0.18)`,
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
);

export interface HmkCoverContentProps {
  opacity?: number;
  templateOverride?: HmkOpenerTemplate;
  animFrame?: number;
}

export const HmkCoverContent: React.FC<HmkCoverContentProps> = ({
  opacity = 1,
  templateOverride,
  animFrame = 12,
}) => {
  const { fps } = useVideoConfig();
  const hook = HMK_LOCKED_SCRIPT.beats[0];
  const tpl = templateOverride ?? resolveTemplate();
  const seed = hashTopic(HMK_LOCKED_SCRIPT.topic + (hook?.title ?? ""));
  const charOnLeft =
    HMK_THEME.charSide === "left"
      ? true
      : HMK_THEME.charSide === "right"
      ? false
      : seed % 2 === 0;

  const accentRgb = hexToRgbString(HMK_THEME.cardAccent);
  const glowRgb = hexToRgbString(HMK_THEME.glowColor);
  const heartRgb = hexToRgbString(HMK_THEME.heartColor);
  const pop = spring({
    frame: Math.max(0, animFrame),
    fps: fps || 30,
    config: { damping: 16, stiffness: 210 },
  });

  // Template E: Diagonal Editorial Poster with Right Accent Bar & Bottom-Right Bust
  if (tpl === "E") {
    return (
      <AbsoluteFill
        style={{
          backgroundColor: HMK_THEME.bgColor,
          opacity,
          overflow: "hidden",
          pointerEvents: "none",
          zIndex: 90,
          fontFamily: HMK_V2_FONT,
        }}
      >
        <style>{HMK_V2_FONT_CSS}</style>
        {/* High-contrast diagonal geometric block for distinct dHash */}
        <div
          style={{
            position: "absolute",
            top: -180,
            left: -260,
            width: 1450,
            height: 760,
            transform: "rotate(-11deg)",
            background: `linear-gradient(125deg, rgba(${accentRgb}, 0.24) 0%, rgba(${glowRgb}, 0.36) 55%, rgba(0,0,0,0) 100%)`,
            borderBottom: `3px solid rgba(${accentRgb}, 0.58)`,
          }}
        />
        {/* Large subtle grid lines on lower half */}
        <AbsoluteFill
          style={{
            opacity: 0.12,
            backgroundImage: `linear-gradient(rgba(${accentRgb}, 0.85) 1px, transparent 1px), linear-gradient(90deg, rgba(${accentRgb}, 0.85) 1px, transparent 1px)`,
            backgroundSize: "90px 90px",
          }}
        />

        {/* Editorial Headline Block with Right Vertical Accent Bar */}
        <div
          style={{
            position: "absolute",
            top: 320,
            left: 84,
            right: 84,
            direction: "rtl",
            display: "flex",
            flexDirection: "row",
            alignItems: "stretch",
            gap: 28,
          }}
        >
          <div
            style={{
              width: 14,
              borderRadius: 999,
              background: `linear-gradient(180deg, ${HMK_THEME.cardAccent} 0%, rgba(${glowRgb}, 0.4) 100%)`,
              boxShadow: `0 0 28px rgba(${accentRgb}, 0.55)`,
              flexShrink: 0,
            }}
          />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              textAlign: "right",
              gap: 22,
              flex: 1,
            }}
          >
            <div
              style={{
                padding: "10px 26px",
                borderRadius: 12,
                background: HMK_THEME.cardAccent,
                color: "#09090B",
                fontSize: 30,
                fontWeight: 900,
              }}
            >
              {HMK_LOCKED_SCRIPT.topic}
            </div>
            <div
              style={{
                fontSize: "clamp(58px, 6.2vw, 76px)",
                fontWeight: 900,
                lineHeight: 1.22,
                color: "#F8FAFC",
                textShadow: "0 12px 40px rgba(0,0,0,0.75)",
                maxHeight: 280,
                overflow: "hidden",
                display: "-webkit-box",
                WebkitLineClamp: 3,
                WebkitBoxOrient: "vertical",
              }}
            >
              {hook?.title ?? HMK_LOCKED_SCRIPT.topic}
            </div>
          </div>
        </div>

        {/* Floating Subtitle Pill Left-Mid */}
        <div
          style={{
            position: "absolute",
            top: 860,
            left: 84,
            right: 360,
            direction: "rtl",
            textAlign: "right",
            padding: "28px 34px",
            borderRadius: 24,
            background: "rgba(12, 12, 18, 0.90)",
            border: `2px solid rgba(${accentRgb}, 0.45)`,
            boxShadow: "0 20px 52px rgba(0,0,0,0.52)",
            fontSize: 40,
            fontWeight: 800,
            color: "#F1F5F9",
            lineHeight: 1.45,
            transform: `translateY(${interpolate(pop, [0, 1], [32, 0])}px)`,
          }}
        >
          {hook?.subtitle ?? ""}
        </div>

        {/* Peeking Character Bust Bottom-Right */}
        <div
          style={{
            position: "absolute",
            right: 40,
            top: 900,
            transform: `scale(0.76) translateY(${interpolate(pop, [0, 1], [36, 0])}px)`,
            transformOrigin: "top right",
            filter: `drop-shadow(0 0 32px rgba(${heartRgb}, 0.36))`,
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
                heartGlow: 0.96,
              },
              { frame: 90, emotion: mapToActorEmotion(hook?.emotion), facingDeg: -22, handPose: "temple", heartGlow: 0.96 },
            ]}
            audioEnvelope={[0.45, 0.55, 0.45]}
          />
        </div>

        <BrandPill accentRgb={accentRgb} />
      </AbsoluteFill>
    );
  }

  // Template F: Framed Diagnostic Card with Top Dual Strip & Bottom Accent Slab
  if (tpl === "F") {
    return (
      <AbsoluteFill
        style={{
          backgroundColor: HMK_THEME.bgColor,
          opacity,
          overflow: "hidden",
          pointerEvents: "none",
          zIndex: 90,
          fontFamily: HMK_V2_FONT,
        }}
      >
        <style>{HMK_V2_FONT_CSS}</style>
        {/* Solid top and bottom light contrast slabs for distinct dHash */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 220,
            background: `linear-gradient(180deg, rgba(${accentRgb}, 0.32) 0%, rgba(0,0,0,0) 100%)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 410,
            background: `linear-gradient(0deg, rgba(${glowRgb}, 0.42) 0%, rgba(0,0,0,0) 100%)`,
          }}
        />

        {/* Top Dual Indicator Strip */}
        <div
          style={{
            position: "absolute",
            top: 230,
            left: 78,
            right: 78,
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 20,
            direction: "rtl",
          }}
        >
          <div
            style={{
              flex: 1,
              padding: "16px 24px",
              borderRadius: 18,
              background: `rgba(${accentRgb}, 0.22)`,
              border: `2px solid rgba(${accentRgb}, 0.72)`,
              color: "#FFFFFF",
              fontSize: 28,
              fontWeight: 900,
              textAlign: "center",
            }}
          >
            ۰۱ / وضعیت پنهان
          </div>
          <div
            style={{
              flex: 1,
              padding: "16px 24px",
              borderRadius: 18,
              background: "rgba(255, 255, 255, 0.08)",
              border: "2px solid rgba(255, 255, 255, 0.28)",
              color: "#E2E8F0",
              fontSize: 28,
              fontWeight: 800,
              textAlign: "center",
            }}
          >
            ۰۲ / دو انتخاب
          </div>
        </div>

        {/* Central Stark Framed Card */}
        <div
          style={{
            position: "absolute",
            top: 350,
            left: 78,
            right: 78,
            height: 980,
            borderRadius: 42,
            background: "rgba(18, 18, 26, 0.92)",
            border: `3px solid rgba(${accentRgb}, 0.68)`,
            boxShadow: `0 28px 80px rgba(0,0,0,0.65), inset 0 0 60px rgba(${glowRgb}, 0.14)`,
            padding: "64px 56px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            direction: "rtl",
            transform: `scale(${interpolate(pop, [0, 1], [0.94, 1])})`,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div
              style={{
                fontSize: 32,
                fontWeight: 800,
                color: HMK_THEME.cardAccent,
              }}
            >
              {HMK_LOCKED_SCRIPT.topic}
            </div>
            <div style={{ position: "relative", width: 130, height: 130 }}>
              <HmkVisualMetaphor
                symbol={hook?.visualSymbol ?? "spark"}
                x={0}
                y={0}
                color={HMK_THEME.cardAccent}
                size={120}
                enterFrame={0}
              />
            </div>
          </div>

          <div
            style={{
              fontSize: 82,
              fontWeight: 900,
              lineHeight: 1.28,
              color: "#FFFFFF",
              textAlign: "right",
            }}
          >
            {hook?.title ?? HMK_LOCKED_SCRIPT.topic}
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 18,
            }}
          >
            <div
              style={{
                height: 6,
                width: "100%",
                borderRadius: 999,
                background: `linear-gradient(90deg, transparent 0%, ${HMK_THEME.cardAccent} 100%)`,
              }}
            />
            <div
              style={{
                fontSize: 42,
                fontWeight: 800,
                color: "rgba(241, 245, 249, 0.94)",
                textAlign: "right",
              }}
            >
              {hook?.subtitle ?? ""}
            </div>
          </div>
        </div>

        <BrandPill accentRgb={accentRgb} />
      </AbsoluteFill>
    );
  }

  // Template B: Kinetic SMS / Chat Bubble Opener
  if (tpl === "B") {
    return (
      <AbsoluteFill
        style={{
          backgroundColor: HMK_THEME.bgColor,
          opacity,
          overflow: "hidden",
          pointerEvents: "none",
          zIndex: 90,
          fontFamily: HMK_V2_FONT,
        }}
      >
        <style>{HMK_V2_FONT_CSS}</style>
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle 820px at 82% 20%, rgba(${glowRgb}, 0.45) 0%, rgba(0,0,0,0) 68%), radial-gradient(circle 680px at 18% 82%, rgba(${heartRgb}, 0.22) 0%, rgba(0,0,0,0) 70%)`,
          }}
        />
        <AbsoluteFill
          style={{
            opacity: 0.14,
            backgroundImage: `radial-gradient(rgba(${accentRgb}, 0.9) 1.5px, transparent 1.5px)`,
            backgroundSize: "42px 42px",
          }}
        />

        <div
          style={{
            position: "absolute",
            left: 140,
            top: 900,
            transform: `scale(0.78) translateY(${interpolate(pop, [0, 1], [40, 0])}px)`,
            transformOrigin: "top left",
            opacity: 0.92,
            filter: `drop-shadow(0 0 28px rgba(${heartRgb}, 0.34))`,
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
                spineBendDeg: 10,
                heartGlow: 0.95,
              },
              { frame: 90, emotion: mapToActorEmotion(hook?.emotion), facingDeg: 20, handPose: "temple", heartGlow: 0.95 },
            ]}
            audioEnvelope={[0.4, 0.5, 0.4]}
          />
        </div>

        <div
          style={{
            position: "absolute",
            top: 290,
            left: 72,
            right: 72,
            direction: "rtl",
            textAlign: "right",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 22,
          }}
        >
          <div
            style={{
              padding: "10px 26px",
              borderRadius: 999,
              backgroundColor: `rgba(${accentRgb}, 0.18)`,
              border: `1.5px solid rgba(${accentRgb}, 0.65)`,
              color: HMK_THEME.cardAccent,
              fontSize: 32,
              fontWeight: 800,
            }}
          >
            {HMK_LOCKED_SCRIPT.topic}
          </div>

          <div
            style={{
              fontSize: "clamp(54px, 5.8vw, 72px)",
              fontWeight: 900,
              lineHeight: 1.24,
              color: "#F8FAFC",
              textShadow: `0 10px 36px rgba(0,0,0,0.75)`,
              maxHeight: 260,
              overflow: "hidden",
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
            }}
          >
            {hook?.title ?? HMK_LOCKED_SCRIPT.topic}
          </div>

          <div
            style={{
              marginTop: 28,
              width: "100%",
              padding: "38px 42px",
              borderRadius: "34px 34px 8px 34px",
              background: "rgba(22, 16, 30, 0.94)",
              border: `2px solid rgba(${accentRgb}, 0.52)`,
              boxShadow: `0 24px 60px rgba(0,0,0,0.58), 0 0 36px rgba(${glowRgb}, 0.25)`,
              transform: `scale(${interpolate(pop, [0, 1], [0.92, 1])}) translateY(${interpolate(pop, [0, 1], [28, 0])}px)`,
              transformOrigin: "right center",
            }}
          >
            <div style={{ fontSize: 44, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.48 }}>
              «{hook?.subtitle ?? hook?.title}»
            </div>
            <div
              style={{
                marginTop: 22,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontSize: 26,
                color: `rgba(${accentRgb}, 0.9)`,
                fontWeight: 700,
              }}
            >
              <span>{hook?.subtitle ?? ""}</span>
              <span style={{ direction: "ltr", fontFamily: "system-ui" }}>۰۲:۱۴ ✓✓</span>
            </div>
          </div>
        </div>

        <BrandPill accentRgb={accentRgb} />
      </AbsoluteFill>
    );
  }

  // Template C: Split Contrast / Vs Card
  if (tpl === "C") {
    return (
      <AbsoluteFill
        style={{
          backgroundColor: HMK_THEME.bgColor,
          opacity,
          overflow: "hidden",
          pointerEvents: "none",
          zIndex: 90,
          fontFamily: HMK_V2_FONT,
        }}
      >
        <style>{HMK_V2_FONT_CSS}</style>
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "48%",
            background: `linear-gradient(160deg, rgba(${glowRgb}, 0.42), ${HMK_THEME.bgColor})`,
            borderBottom: `2px solid rgba(${accentRgb}, 0.45)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 290,
            left: 80,
            right: 80,
            direction: "rtl",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
          }}
        >
          <div style={{ fontSize: 32, fontWeight: 800, color: HMK_THEME.cardAccent }}>
            {HMK_LOCKED_SCRIPT.topic}
          </div>
          <div style={{ fontSize: 78, fontWeight: 900, color: "#F8FAFC", lineHeight: 1.25 }}>
            {hook?.title}
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            top: "45.2%",
            left: "50%",
            transform: "translateX(-50%)",
            padding: "12px 34px",
            borderRadius: 999,
            background: HMK_THEME.cardAccent,
            color: "#09090B",
            fontSize: 36,
            fontWeight: 900,
            letterSpacing: "0.08em",
            boxShadow: `0 0 36px rgba(${accentRgb}, 0.55)`,
          }}
        >
          یا واقعیت؟
        </div>

        <div
          style={{
            position: "absolute",
            top: "54%",
            left: 80,
            right: 80,
            direction: "rtl",
            textAlign: "center",
            fontSize: 50,
            fontWeight: 800,
            color: "rgba(241, 245, 249, 0.94)",
            lineHeight: 1.48,
          }}
        >
          {hook?.subtitle}
        </div>
        <BrandPill accentRgb={accentRgb} />
      </AbsoluteFill>
    );
  }

  // Template D: Macro Visual Metaphor Opener
  if (tpl === "D") {
    return (
      <AbsoluteFill
        style={{
          backgroundColor: HMK_THEME.bgColor,
          opacity,
          overflow: "hidden",
          pointerEvents: "none",
          zIndex: 90,
          fontFamily: HMK_V2_FONT,
        }}
      >
        <style>{HMK_V2_FONT_CSS}</style>
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle 540px at 50% 42%, rgba(${glowRgb}, 0.48) 0%, rgba(0,0,0,0) 72%)`,
          }}
        />
        <div style={{ position: "absolute", left: 380, top: 440, transform: `scale(${interpolate(pop, [0, 1], [0.85, 1.0])})` }}>
          <HmkVisualMetaphor symbol={hook?.visualSymbol ?? "spark"} x={0} y={0} color={HMK_THEME.cardAccent} size={320} enterFrame={0} />
        </div>
        <div
          style={{
            position: "absolute",
            top: 900,
            left: 72,
            right: 72,
            direction: "rtl",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
          }}
        >
          <div style={{ fontSize: 32, fontWeight: 800, color: HMK_THEME.cardAccent }}>
            {HMK_LOCKED_SCRIPT.topic}
          </div>
          <div style={{ fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.25 }}>
            {hook?.title}
          </div>
          <div style={{ fontSize: 40, fontWeight: 700, color: "rgba(241, 245, 249, 0.9)" }}>
            {hook?.subtitle}
          </div>
        </div>
        <BrandPill accentRgb={accentRgb} />
      </AbsoluteFill>
    );
  }

  // Template A: Side-Framed Expressive Character + Editorial Persian Hook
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
    { frame: 30, emotion: actorEmotion, facingDeg: charOnLeft ? 18 : -18, handPose: charOnLeft ? "reach" : "temple", heartGlow: 0.96 },
  ];

  const glowX = charOnLeft ? "26%" : "74%";
  const charLeft = charOnLeft ? 10 : 400;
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
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle 760px at ${glowX} 62%, rgba(${glowRgb}, 0.42) 0%, rgba(${heartRgb}, 0.14) 42%, rgba(0, 0, 0, 0) 76%), linear-gradient(${charOnLeft ? "135deg" : "225deg"}, rgba(${accentRgb}, 0.12) 0%, rgba(0,0,0,0) 48%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: charLeft,
          top: 560,
          transform: "scale(0.82)",
          transformOrigin: "top left",
          filter: `drop-shadow(0 0 36px rgba(${heartRgb}, 0.28))`,
        }}
      >
        <HmkActorRigV2 keyframes={coverKeyframes} audioEnvelope={[0.35, 0.45, 0.4]} />
      </div>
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
        <div
          style={{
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
        <div
          style={{
            fontSize: 40,
            fontWeight: 700,
            lineHeight: 1.48,
            color: "rgba(241, 245, 249, 0.92)",
          }}
        >
          {hook?.subtitle ?? ""}
        </div>
      </div>
      <BrandPill accentRgb={accentRgb} />
    </AbsoluteFill>
  );
};

export const HmkCoverStill: React.FC = () => <HmkCoverContent opacity={1} animFrame={18} />;

export const HmkCoverOverlay: React.FC<{ holdFrames?: number }> = ({ holdFrames }) => {
  const frame = useCurrentFrame();
  const tpl = resolveTemplate();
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
