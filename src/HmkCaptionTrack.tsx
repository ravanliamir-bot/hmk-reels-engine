import React from 'react';
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { HMK_THEME, HmkCoverPalette, hexToRgbString } from './hmkThemeConfig';

export interface CaptionWord {
  word: string;
  startSec: number;
  endSec: number;
}

export interface CaptionCue {
  startSec: number;
  endSec: number;
  text: string;
  emphasis?: boolean;
  xOffsetPx?: number;
  topPx?: number;
  words?: CaptionWord[];
}

interface HmkCaptionTrackProps {
  cues: CaptionCue[];
  audioEnvelope?: number[];
  fontFamily?: string;
  bottomOffsetPx?: number;
  leadFrames?: number;
  palette?: HmkCoverPalette;
}

/**
 * Snappy kinetic word curve (0 -> 1 -> 0.85 -> 0) aligned directly to spoken hit.
 * Avoids sluggish uniform fades and avoids messy layout-reflow jumps.
 */
const activeWordCurve = (p: number): number => {
  const c = Math.max(0, Math.min(1, p));
  if (c < 0.16) {
    return interpolate(c, [0, 0.16], [0, 1], { easing: Easing.bezier(0.22, 1, 0.36, 1) });
  }
  if (c <= 0.82) {
    return 1;
  }
  return interpolate(c, [0.82, 1], [1, 0], { easing: Easing.bezier(0.4, 0, 0.2, 1) });
};

function resolveWordsForCue(cue: CaptionCue): CaptionWord[] {
  if (cue.words && cue.words.length > 0) {
    return cue.words;
  }
  // Character-weighted fallback only if Whisper word timestamps were not supplied
  const rawWords = cue.text.trim().split(/\s+/).filter(Boolean);
  const totalChars = Math.max(1, rawWords.reduce((acc, w) => acc + Math.max(1, w.length), 0));
  const dur = Math.max(0.25, cue.endSec - cue.startSec);
  let cursor = cue.startSec;
  return rawWords.map((w, idx) => {
    const share = (Math.max(1, w.length) / totalChars) * dur;
    const endSec = idx === rawWords.length - 1 ? cue.endSec : cursor + share;
    const item = { word: w, startSec: cursor, endSec: Math.max(cursor + 0.06, endSec) };
    cursor = endSec;
    return item;
  });
}

export const HmkCaptionTrack: React.FC<HmkCaptionTrackProps> = ({
  cues,
  audioEnvelope,
  fontFamily = "'VazirmatnLocal', 'Vazirmatn', sans-serif",
  leadFrames = 2,
  palette,
}) => {
  const activeAccent = palette?.cardAccent ?? HMK_THEME.cardAccent;
  const activeAccentRgb = hexToRgbString(activeAccent);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const leadSec = leadFrames / fps;
  // Advance visual perception by leadFrames (~0.17s) so eye meets spoken hit effortlessly
  const visualSec = frame / fps + leadSec;

  const activeCue = cues.find(
    (c) => visualSec >= c.startSec && visualSec <= c.endSec
  );
  if (!activeCue) return null;

  const duration = Math.max(0.25, activeCue.endSec - activeCue.startSec);
  const elapsedSec = Math.max(0, visualSec - activeCue.startSec);
  const remainingSec = Math.max(0, activeCue.endSec - visualSec);

  // Snappy 5-frame entrance (lift + unblur) and clean 4-frame exit
  const enterP = Math.min(1, elapsedSec / (5 / fps));
  const exitP = Math.min(1, remainingSec / (4 / fps));
  const cueOpacity = Math.min(enterP, exitP);
  const cueTranslateY = interpolate(enterP, [0, 1], [14, 0], {
    easing: Easing.bezier(0.22, 1, 0.36, 1),
    extrapolateRight: 'clamp',
  });
  const cueBlur = interpolate(enterP, [0, 1], [4, 0], {
    extrapolateRight: 'clamp',
  });

  const voiceEnergy = audioEnvelope ? (audioEnvelope[frame] ?? 0.38) : 0.42;
  const wordTimings = resolveWordsForCue(activeCue);
  const baseFontPx = activeCue.emphasis ? 46 : 42;

  return (
    <div
      style={{
        position: 'absolute',
        left: HMK_THEME.sub.x + (activeCue.xOffsetPx ?? 0),
        right: 76,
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
          fontSize: `${baseFontPx}px`,
          lineHeight: 1.42,
          textAlign: 'center',
          background: 'transparent',
          border: 'none',
          opacity: cueOpacity,
          transform: `translateY(${cueTranslateY.toFixed(1)}px)`,
          filter: cueBlur > 0.15 ? `blur(${cueBlur.toFixed(1)}px)` : 'none',
          maxWidth: '100%',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          rowGap: 10,
          columnGap: 16,
          textShadow: '0 6px 24px rgba(0, 0, 0, 0.96)',
        }}
      >
        {wordTimings.map((wt, idx) => {
          const wDur = Math.max(0.06, wt.endSec - wt.startSec);
          const isSpoken = visualSec > wt.endSec;
          const isActive = visualSec >= wt.startSec && visualSec <= wt.endSec;
          const wProgress = isActive
            ? Math.max(0, Math.min(1, (visualSec - wt.startSec) / wDur))
            : 0;
          const weight = isActive ? activeWordCurve(wProgress) : 0;

          // Transform-based kinetic scale (no chaotic line reflow!) + subtle lift
          const scale = interpolate(weight, [0, 1], [1.0, activeCue.emphasis ? 1.28 : 1.22]);
          const liftY = interpolate(weight, [0, 1], [0, -6]);
          const color = weight > 0.12
            ? activeAccent
            : isSpoken
            ? (palette?.headlineColor ?? '#F8FAFC')
            : 'rgba(226, 232, 240, 0.35)';
          const focusAlpha = weight > 0.12 ? 1.0 : isSpoken ? 0.85 : 0.35;
          const glowAlpha = Math.min(0.95, (0.48 + voiceEnergy * 0.44) * weight);

          return (
            <span
              key={`${idx}-${wt.word}`}
              style={{
                display: 'inline-block',
                opacity: focusAlpha,
                transform: `translateY(${liftY.toFixed(1)}px) scale(${scale.toFixed(3)})`,
                transformOrigin: 'center bottom',
                color,
                willChange: 'transform, color',
                textShadow: weight > 0.08
                  ? `0 0 20px rgba(${activeAccentRgb}, ${glowAlpha.toFixed(2)}), 0 6px 24px rgba(0, 0, 0, 0.96)`
                  : '0 5px 18px rgba(0, 0, 0, 0.94)',
              }}
            >
              {wt.word}
              {weight > 0.12 && (
                <span
                  style={{
                    display: 'block',
                    height: 3,
                    marginTop: 2,
                    borderRadius: 99,
                    background: activeAccent,
                    transform: `scaleX(${Math.min(1, weight * 1.15).toFixed(3)})`,
                    transformOrigin: 'center',
                    opacity: Math.min(0.92, weight * 0.95),
                    boxShadow: `0 0 10px rgba(${activeAccentRgb}, ${(glowAlpha * 0.8).toFixed(2)})`,
                  }}
                />
              )}
            </span>
          );
        })}
      </div>
    </div>
  );
};
