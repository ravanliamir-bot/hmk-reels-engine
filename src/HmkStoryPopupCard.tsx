import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export interface HmkStoryPopupCardProps {
  badge?: string;
  headline: string;
  subline?: string;
  enterFrame?: number;
  exitFrame?: number;
  accentColor?: string;
  topPx?: number;
}

/**
 * Refreshed editorial pop-up card variant (2026-12-29):
 * Asymmetric chamfered pill-cut geometry, thin terracotta accent rail on the RTL start edge,
 * crisp slide+fade spring easing, high-contrast Calm Slate surface (zero neon blur).
 */
export const HmkStoryPopupCard: React.FC<HmkStoryPopupCardProps> = ({
  badge,
  headline,
  subline,
  enterFrame = 0,
  exitFrame,
  accentColor = "#D97757",
  topPx = 220,
}) => {
  const safeTopPx = Math.min(340, topPx);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - enterFrame);

  const enter = spring({
    frame: local,
    fps,
    config: { damping: 16, stiffness: 175, mass: 0.78 },
  });
  const headlineEnter = spring({
    frame: Math.max(0, local - 3),
    fps,
    config: { damping: 16, stiffness: 185, mass: 0.8 },
  });
  const subEnter = spring({
    frame: Math.max(0, local - 6),
    fps,
    config: { damping: 18, stiffness: 185, mass: 0.82 },
  });

  const exitOpacity =
    typeof exitFrame === "number" && frame >= exitFrame - 12
      ? interpolate(frame, [exitFrame - 12, exitFrame], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  const opacity = interpolate(enter, [0, 1], [0, 1]) * exitOpacity;
  const translateX = interpolate(enter, [0, 1], [42, 0]);
  const translateY = interpolate(enter, [0, 1], [-10, 0]);

  return (
    <div
      dir="rtl"
      lang="fa"
      style={{
        position: "absolute",
        top: safeTopPx,
        left: 64,
        right: 64,
        opacity,
        transform: `translate3d(${translateX}px, ${translateY}px, 0)`,
        fontFamily: "Vazirmatn, sans-serif",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          position: "relative",
          background: "rgba(15, 23, 42, 0.92)",
          border: "1.5px solid rgba(148, 163, 184, 0.28)",
          borderRadius: "24px 6px 24px 24px",
          padding: "22px 30px 24px 28px",
          boxShadow: "0 10px 24px rgba(2, 6, 23, 0.34)",
          overflow: "hidden",
        }}
      >
        {/* RTL start-edge editorial accent rail */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            bottom: 0,
            width: 8,
            background: accentColor,
          }}
        />
        {badge && (
          <div
            style={{
              display: "inline-block",
              background: "rgba(217, 119, 87, 0.16)",
              color: "#F6C2B0",
              border: `1px solid ${accentColor}66`,
              borderRadius: 999,
              padding: "4px 14px",
              fontSize: 22,
              fontWeight: 700,
              marginBottom: 10,
            }}
          >
            {badge}
          </div>
        )}
        <div
          style={{
            color: "#F8FAFC",
            fontSize: 36,
            fontWeight: 800,
            lineHeight: 1.32,
            opacity: headlineEnter,
            transform: `translateY(${interpolate(headlineEnter, [0, 1], [10, 0])}px)`,
          }}
        >
          {headline}
        </div>
        {subline && (
          <div
            style={{
              color: "#CBD5E1",
              fontSize: 25,
              fontWeight: 500,
              marginTop: 8,
              lineHeight: 1.4,
              opacity: subEnter,
              transform: `translateY(${interpolate(subEnter, [0, 1], [10, 0])}px)`,
            }}
          >
            {subline}
          </div>
        )}
      </div>
    </div>
  );
};
