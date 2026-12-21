import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { HMK_THEME } from './hmkThemeConfig';

export interface CaptionCue {
  startSec: number;
  endSec: number;
  text: string;
  emphasis?: boolean;
  xOffsetPx?: number;
  topPx?: number;
}

interface HmkCaptionTrackProps {
  cues: CaptionCue[];
  audioEnvelope?: number[];
  fontFamily?: string;
  bottomOffsetPx?: number;
}

export const HmkCaptionTrack: React.FC<HmkCaptionTrackProps> = ({
  cues,
  audioEnvelope,
  fontFamily = "'VazirmatnLocal', 'Vazirmatn', sans-serif",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const activeCue = cues.find(
    (c) => currentSec >= c.startSec && currentSec <= c.endSec
  );
  if (!activeCue) return null;

  const localFrame = Math.max(0, Math.round((currentSec - activeCue.startSec) * fps));
  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 16, stiffness: 260, mass: 0.65 },
  });
  const fadeOutStart = Math.max(activeCue.startSec, activeCue.endSec - 0.1);
  const exitOpacity = interpolate(
    currentSec,
    [fadeOutStart, activeCue.endSec],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const opacity = Math.min(enter, exitOpacity);
  const translateY = interpolate(enter, [0, 1], [14, 0]);
  const voiceEnergy = audioEnvelope ? (audioEnvelope[frame] ?? 0.35) : 0.4;

  const words = activeCue.text.trim().split(/\s+/);
  const duration = Math.max(0.2, activeCue.endSec - activeCue.startSec);
  const progress = Math.max(0, Math.min(1, (currentSec - activeCue.startSec) / (duration * 0.92)));
  const activeWordIdx = Math.min(words.length - 1, Math.floor(progress * words.length));

  return (
    <div
      style={{
        position: 'absolute',
        left: HMK_THEME.sub.x + (activeCue.xOffsetPx ?? 0),
        right: 120,
        top: activeCue.topPx ?? HMK_THEME.sub.y,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        pointerEvents: 'none',
        zIndex: 40,
      }}
    >
      <div
        dir="rtl"
        style={{
          fontFamily,
          fontSize: 48,
          fontWeight: 800,
          lineHeight: 1.4,
          textAlign: 'center',
          background: 'transparent',
          border: 'none',
          padding: '8px 14px',
          opacity,
          transform: `translateY(${translateY}px)`,
          maxWidth: '100%',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '0 12px',
          textShadow: '0 6px 24px rgba(0, 0, 0, 0.95)',
        }}
      >
        {words.map((word, idx) => {
          const isCurrent = idx === activeWordIdx;
          const isSpoken = idx < activeWordIdx;
          const wordColor = isCurrent
            ? HMK_THEME.cardAccent
            : isSpoken
            ? '#FFFFFF'
            : 'rgba(226, 232, 240, 0.72)';
          const glowAlpha = Math.min(0.85, 0.4 + voiceEnergy * 0.45);
          return (
            <span
              key={`${idx}-${word}`}
              style={{
                display: 'inline-block',
                color: wordColor,
                transform: isCurrent ? `scale(${1.05 + voiceEnergy * 0.05})` : 'scale(1)',
                textShadow: isCurrent
                  ? `0 0 16px rgba(245, 185, 66, ${glowAlpha}), 0 6px 24px rgba(0, 0, 0, 0.95)`
                  : '0 6px 24px rgba(0, 0, 0, 0.95)',
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
    </div>
  );
};
