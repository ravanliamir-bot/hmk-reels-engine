import React from 'react';
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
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

/**
 * Multi-stage silky reflow envelope (0 -> 1 -> 1 -> 0):
 * Stage 1 (0%..22%): smooth anticipation & expand
 * Stage 2 (22%..78%): gentle breathing hold
 * Stage 3 (78%..100%): silky ease-back so neighboring words glide smoothly back
 */
const multiStageCurve = (p: number): number => {
  const c = Math.max(0, Math.min(1, p));
  if (c < 0.22) {
    return interpolate(c, [0, 0.22], [0, 1], { easing: Easing.bezier(0.22, 1, 0.36, 1) });
  }
  if (c <= 0.78) {
    return 1;
  }
  return interpolate(c, [0.78, 1], [1, 0], { easing: Easing.bezier(0.4, 0, 0.2, 1) });
};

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

  const duration = Math.max(0.25, activeCue.endSec - activeCue.startSec);
  const cueProgress = Math.max(0, Math.min(1, (currentSec - activeCue.startSec) / duration));
  const cueOpacity = interpolate(cueProgress, [0, 0.08, 0.9, 1], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cueTranslateY = interpolate(cueProgress, [0, 0.12], [16, 0], {
    easing: Easing.bezier(0.22, 1, 0.36, 1),
    extrapolateRight: 'clamp',
  });

  const voiceEnergy = audioEnvelope ? (audioEnvelope[frame] ?? 0.35) : 0.4;
  const words = activeCue.text.trim().split(/\s+/);
  const wordDuration = duration / Math.max(1, words.length);

  const baseFontPx = 32;
  const maxFontPx = Math.round(baseFontPx * HMK_MOTION.captionActiveScale); // ~72px (~2.25x)

  return (
    <div
      style={{
        position: 'absolute',
        left: HMK_THEME.sub.x + (activeCue.xOffsetPx ?? 0),
        right: 90,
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
          fontWeight: 800,
          lineHeight: 1.35,
          textAlign: 'center',
          background: 'transparent',
          border: 'none',
          opacity: cueOpacity,
          transform: `translateY(${cueTranslateY}px)`,
          maxWidth: '100%',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'baseline',
          rowGap: 10,
          columnGap: 14,
          textShadow: '0 6px 24px rgba(0, 0, 0, 0.95)',
        }}
      >
        {words.map((word, idx) => {
          const wStart = activeCue.startSec + idx * wordDuration;
          const wEnd = wStart + wordDuration;
          const isSpoken = currentSec > wEnd;
          const isActive = currentSec >= wStart && currentSec <= wEnd;
          const wProgress = isActive ? (currentSec - wStart) / Math.max(0.05, wordDuration) : 0;
          const weight = isActive ? multiStageCurve(wProgress) : 0;

          // TRUE LAYOUT REFLOW: animate fontSize & marginInline so sibling words glide aside smoothly!
          const fontSize = interpolate(weight, [0, 1], [baseFontPx, maxFontPx]);
          const marginInline = interpolate(weight, [0, 1], [0, 10]);
          const color = weight > 0.12
            ? HMK_THEME.cardAccent
            : isSpoken
            ? '#FFFFFF'
            : 'rgba(226, 232, 240, 0.65)';
          const glowAlpha = Math.min(0.92, (0.45 + voiceEnergy * 0.45) * weight);

          return (
            <span
              key={`${idx}-${word}`}
              style={{
                display: 'inline-block',
                fontSize: `${fontSize.toFixed(1)}px`,
                marginLeft: `${marginInline.toFixed(1)}px`,
                marginRight: `${marginInline.toFixed(1)}px`,
                color,
                verticalAlign: 'baseline',
                textShadow: weight > 0.08
                  ? `0 0 22px rgba(245, 185, 66, ${glowAlpha.toFixed(2)}), 0 8px 28px rgba(0, 0, 0, 0.96)`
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
