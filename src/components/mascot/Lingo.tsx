import React from 'react';
import Svg, { Circle, Ellipse, Path, G, Rect } from 'react-native-svg';

export type LoroEmotion =
  | 'neutral'
  | 'celebrating'
  | 'motivating'
  | 'sad'
  | 'surprised'
  | 'sleeping'
  | 'waving'
  | 'proud';

interface Props {
  size?: number;
  emotion?: LoroEmotion;
}

// Loro — a bright green parrot with big personality
const GREEN = '#16A34A';
const GREEN_LIGHT = '#4ADE80';
const GREEN_DARK = '#15803D';
const BELLY_WHITE = '#F0FDF4';
const BEAK = '#F59E0B';
const BEAK_DARK = '#D97706';
const EYE_WHITE = '#FFFFFF';
const PUPIL = '#111827';
const CHEEK = '#FCA5A5';
const WING = '#15803D';
const WING_ACCENT = '#16A34A';
const FEET_COLOR = '#F59E0B';
const TAIL_1 = '#DC2626';
const TAIL_2 = '#0EA5E9';
const TAIL_3 = '#F59E0B';
const TAIL_4 = '#16A34A';
const CROWN_GOLD = '#F59E0B';

export function Loro({ size = 80, emotion = 'neutral' }: Props) {
  // Slight head tilt for personality
  const tilt = emotion === 'neutral' || emotion === 'motivating' ? -3 : 0;

  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <G>
        {/* Tail feathers — fanned out */}
        <TailFeathers />

        {/* Body */}
        <Ellipse cx="50" cy="64" rx="20" ry="24" fill={GREEN} />
        {/* Belly */}
        <Ellipse cx="50" cy="70" rx="14" ry="16" fill={GREEN_LIGHT} opacity={0.5} />
        <Ellipse cx="50" cy="72" rx="10" ry="12" fill={BELLY_WHITE} />

        {/* Wings */}
        <Wings emotion={emotion} />

        {/* Head — big round head, slight tilt for character */}
        <G transform={`rotate(${tilt} 50 30)`}>
          <Circle cx="50" cy="30" r="24" fill={GREEN} />
          {/* Head highlight — gives 3D feel */}
          <Circle cx="44" cy="24" r="12" fill={GREEN_LIGHT} opacity={0.35} />

          {/* Face — big expressive eyes like Duo */}
          <Eyes emotion={emotion} />

          {/* Beak — prominent curved parrot beak */}
          <Beak emotion={emotion} />

          {/* Cheek blush */}
          {emotion !== 'sleeping' && (
            <>
              <Ellipse cx="32" cy="36" rx="4" ry="3" fill={CHEEK} opacity={0.35} />
              <Ellipse cx="68" cy="36" rx="4" ry="3" fill={CHEEK} opacity={0.35} />
            </>
          )}

          {/* Head tuft / crest — gives parrot character */}
          <Path d="M 42 8 Q 46 2 50 6 Q 54 2 58 8" stroke={GREEN_DARK} strokeWidth="3" fill="none" strokeLinecap="round" />
        </G>

        {/* Feet */}
        <Path d="M 40 86 L 36 92 M 40 86 L 40 92 M 40 86 L 44 92" stroke={FEET_COLOR} strokeWidth="2.5" strokeLinecap="round" />
        <Path d="M 60 86 L 56 92 M 60 86 L 60 92 M 60 86 L 64 92" stroke={FEET_COLOR} strokeWidth="2.5" strokeLinecap="round" />

        {/* Emotion overlays */}
        {emotion === 'proud' && <Crown />}
        {emotion === 'celebrating' && <Sparkles />}
        {emotion === 'sleeping' && <ZZZ />}
      </G>
    </Svg>
  );
}

function TailFeathers() {
  return (
    <G>
      <Path d="M 36 78 Q 16 88 10 96" stroke={TAIL_1} strokeWidth="5" strokeLinecap="round" fill="none" />
      <Path d="M 40 80 Q 24 92 20 100" stroke={TAIL_2} strokeWidth="5" strokeLinecap="round" fill="none" />
      <Path d="M 60 80 Q 76 92 80 100" stroke={TAIL_3} strokeWidth="5" strokeLinecap="round" fill="none" />
      <Path d="M 64 78 Q 84 88 90 96" stroke={TAIL_4} strokeWidth="5" strokeLinecap="round" fill="none" />
    </G>
  );
}

function Wings({ emotion }: { emotion: LoroEmotion }) {
  if (emotion === 'celebrating' || emotion === 'waving') {
    return (
      <G>
        {/* Left wing up */}
        <Ellipse cx="22" cy="46" rx="10" ry="18" fill={WING} transform="rotate(-35 22 46)" />
        <Ellipse cx="16" cy="36" rx="5" ry="8" fill={WING_ACCENT} transform="rotate(-35 16 36)" />
        {/* Right wing up */}
        <Ellipse cx="78" cy="46" rx="10" ry="18" fill={WING} transform="rotate(35 78 46)" />
        <Ellipse cx="84" cy="36" rx="5" ry="8" fill={WING_ACCENT} transform="rotate(35 84 36)" />
      </G>
    );
  }
  if (emotion === 'sad') {
    return (
      <G>
        <Ellipse cx="26" cy="70" rx="8" ry="14" fill={WING} transform="rotate(20 26 70)" />
        <Ellipse cx="74" cy="70" rx="8" ry="14" fill={WING} transform="rotate(-20 74 70)" />
      </G>
    );
  }
  return (
    <G>
      <Ellipse cx="26" cy="62" rx="9" ry="18" fill={WING} transform="rotate(8 26 62)" />
      <Ellipse cx="22" cy="76" rx="4" ry="6" fill={WING_ACCENT} transform="rotate(8 22 76)" />
      <Ellipse cx="74" cy="62" rx="9" ry="18" fill={WING} transform="rotate(-8 74 62)" />
      <Ellipse cx="78" cy="76" rx="4" ry="6" fill={WING_ACCENT} transform="rotate(-8 78 76)" />
    </G>
  );
}

function Eyes({ emotion }: { emotion: LoroEmotion }) {
  if (emotion === 'sleeping') {
    return (
      <G>
        <Path d="M 34 27 Q 40 32 46 27" stroke={PUPIL} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <Path d="M 54 27 Q 60 32 66 27" stroke={PUPIL} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </G>
    );
  }

  // Big expressive eyes — Duo-style
  const eyeR = emotion === 'surprised' ? 10 : 9;
  const pupilR = emotion === 'surprised' ? 5 : 4.5;
  const pupilY = emotion === 'sad' ? 28 : 26;
  const sparkR = 2;

  return (
    <G>
      {/* Left eye */}
      <Circle cx="40" cy="26" r={eyeR} fill={EYE_WHITE} />
      <Circle cx="42" cy={pupilY} r={pupilR} fill={PUPIL} />
      <Circle cx="44" cy={pupilY - 2} r={sparkR} fill={EYE_WHITE} />

      {/* Right eye */}
      <Circle cx="60" cy="26" r={eyeR} fill={EYE_WHITE} />
      <Circle cx="62" cy={pupilY} r={pupilR} fill={PUPIL} />
      <Circle cx="64" cy={pupilY - 2} r={sparkR} fill={EYE_WHITE} />

      {/* Eyebrows for expression */}
      {emotion === 'sad' && (
        <>
          <Path d="M 32 18 Q 40 22 48 20" stroke={GREEN_DARK} strokeWidth="2" fill="none" strokeLinecap="round" />
          <Path d="M 68 18 Q 60 22 52 20" stroke={GREEN_DARK} strokeWidth="2" fill="none" strokeLinecap="round" />
        </>
      )}
      {emotion === 'motivating' && (
        <>
          {/* Wink — right eye closed, left eye has confident brow */}
          <Path d="M 32 19 Q 38 16 46 19" stroke={GREEN_DARK} strokeWidth="2" fill="none" strokeLinecap="round" />
          <Path d="M 54 27 Q 60 32 66 27" stroke={PUPIL} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </>
      )}
      {(emotion === 'celebrating' || emotion === 'proud') && (
        <>
          {/* Happy arched brows */}
          <Path d="M 32 18 Q 40 14 48 18" stroke={GREEN_DARK} strokeWidth="2" fill="none" strokeLinecap="round" />
          <Path d="M 52 18 Q 60 14 68 18" stroke={GREEN_DARK} strokeWidth="2" fill="none" strokeLinecap="round" />
        </>
      )}
    </G>
  );
}

function Beak({ emotion }: { emotion: LoroEmotion }) {
  if (emotion === 'celebrating' || emotion === 'surprised') {
    // Open beak — excited
    return (
      <G>
        <Path d="M 44 36 Q 50 32 56 36 L 50 34 Z" fill={BEAK} />
        <Path d="M 44 36 Q 50 42 56 36" fill={BEAK_DARK} />
        {/* Tongue */}
        <Ellipse cx="50" cy="39" rx="3" ry="2" fill="#FCA5A5" />
      </G>
    );
  }
  if (emotion === 'sad') {
    return <Path d="M 44 36 Q 50 33 56 36 Q 50 38 44 36 Z" fill={BEAK} />;
  }
  // Closed — confident smile shape
  return (
    <G>
      <Path d="M 43 35 Q 50 31 57 35 Q 50 39 43 35 Z" fill={BEAK} />
      <Path d="M 45 36 Q 50 38 55 36" stroke={BEAK_DARK} strokeWidth="1" fill="none" />
    </G>
  );
}

function Crown() {
  return (
    <G>
      <Path d="M 36 8 L 40 1 L 44 6 L 50 -1 L 56 6 L 60 1 L 64 8 Z" fill={CROWN_GOLD} />
      <Rect x="36" y="8" width="28" height="4" rx="1" fill={CROWN_GOLD} />
      <Circle cx="44" cy="10" r="1.5" fill={TAIL_1} />
      <Circle cx="50" cy="10" r="1.5" fill={TAIL_2} />
      <Circle cx="56" cy="10" r="1.5" fill={TAIL_4} />
    </G>
  );
}

function Sparkles() {
  return (
    <G>
      {/* Star sparkles instead of confetti — more lively */}
      <Path d="M 12 15 L 14 11 L 16 15 L 12 13 L 16 13 Z" fill={TAIL_3} />
      <Path d="M 85 18 L 87 14 L 89 18 L 85 16 L 89 16 Z" fill={TAIL_1} />
      <Path d="M 8 30 L 10 27 L 12 30 L 8 29 L 12 29 Z" fill={TAIL_2} />
      <Path d="M 88 6 L 90 3 L 92 6 L 88 5 L 92 5 Z" fill={TAIL_4} />
      <Circle cx="18" cy="5" r="2" fill={TAIL_3} opacity={0.7} />
      <Circle cx="82" cy="30" r="1.5" fill={TAIL_1} opacity={0.7} />
    </G>
  );
}

function ZZZ() {
  return (
    <G>
      <Path d="M 68 12 L 75 12 L 68 19 L 75 19" stroke={GREEN} strokeWidth="2" fill="none" strokeLinecap="round" />
      <Path d="M 77 5 L 83 5 L 77 11 L 83 11" stroke={GREEN_LIGHT} strokeWidth="1.5" fill="none" strokeLinecap="round" opacity={0.6} />
    </G>
  );
}
