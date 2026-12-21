import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { HMK_THEME } from './hmkThemeConfig';
import { HMK_MOTION } from './hmkMotionConfig';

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
  const fadeOutStart = Math.max(activeCue.startSec, activeCue.endSec - 0.12);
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
  const duration = Math.max(0.25, activeCue.endSec - activeCue.startSec);
  const progress = Math.max(0, Math.min(1, (currentSec - activeCue.startSec) / (duration * 0.92)));
  const activeWordIdx = Math.min(words.length - 1, Math.floor(progress * words.length));
  const wordDuration = duration / Math.max(1, words.length);
  const wordStartSec = activeCue.startSec + activeWordIdx * wordDuration;
  const wordLocalFrame = Math.max(0, Math.round((currentSec - wordStartSec) * fps));
  const wordPop = spring({
    frame: wordLocalFrame,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.7 },
  });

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
          fontSize: 34,
          fontWeight: 800,
          lineHeight: 1.5,
          textAlign: 'center',
          background: 'transparent',
          border: 'none',
          padding: '8px 18px',
          opacity,
          transform: `translateY(${translateY}px)`,
          maxWidth: '100%',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '8px 22px',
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
            : 'rgba(226, 232, 240, 0.65)';
          const targetScale = HMK_MOTION.captionActiveScale;
          const scale = isCurrent
            ? interpolate(wordPop, [0, 1], [1.1, targetScale])
            : 1;
          const glowAlpha = Math.min(0.92, 0.5 + voiceEnergy * 0.42);
          return (
            <span
              key={`${idx}-${word}`}
              style={{
                display: 'inline-block',
                color: wordColor,
                transform: `scale(${scale})`,
                transformOrigin: 'center center',
                zIndex: isCurrent ? 5 : 1,
                padding: isCurrent ? '0 8px' : '0',
                textShadow: isCurrent
                  ? `0 0 22px rgba(245, 185, 66, ${glowAlpha}), 0 8px 28px rgba(0, 0, 0, 0.96)`
                  : '0 6px 20px rgba(0, 0, 0, 0.92)',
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
