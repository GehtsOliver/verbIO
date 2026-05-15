import React from 'react';
import Svg, { Rect, Path, G, ClipPath, Defs } from 'react-native-svg';

interface FlagIconProps {
  code: 'es' | 'fr' | 'de' | 'en';
  size?: number;
}

function SpainFlag({ size }: { size: number }) {
  const h = size * 0.667;
  return (
    <Svg width={size} height={h} viewBox="0 0 750 500">
      <Rect width="750" height="500" fill="#c60b1e" />
      <Rect y="125" width="750" height="250" fill="#ffc400" />
    </Svg>
  );
}

function FranceFlag({ size }: { size: number }) {
  const h = size * 0.667;
  return (
    <Svg width={size} height={h} viewBox="0 0 900 600">
      <Rect width="300" height="600" fill="#002395" />
      <Rect x="300" width="300" height="600" fill="#fff" />
      <Rect x="600" width="300" height="600" fill="#ed2939" />
    </Svg>
  );
}

function GermanyFlag({ size }: { size: number }) {
  const h = size * 0.6;
  return (
    <Svg width={size} height={h} viewBox="0 0 500 300">
      <Rect width="500" height="100" fill="#000" />
      <Rect y="100" width="500" height="100" fill="#d00" />
      <Rect y="200" width="500" height="100" fill="#ffce00" />
    </Svg>
  );
}

function UKFlag({ size }: { size: number }) {
  const h = size * 0.5;
  return (
    <Svg width={size} height={h} viewBox="0 0 60 30">
      <Defs>
        <ClipPath id="c">
          <Rect width="60" height="30" />
        </ClipPath>
      </Defs>
      <G clipPath="url(#c)">
        <Rect width="60" height="30" fill="#012169" />
        <Path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
        <Path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="4" />
        <Path d="M30,0 V30 M0,15 H60" stroke="#fff" strokeWidth="10" />
        <Path d="M30,0 V30 M0,15 H60" stroke="#C8102E" strokeWidth="6" />
      </G>
    </Svg>
  );
}

export function FlagIcon({ code, size = 24 }: FlagIconProps) {
  switch (code) {
    case 'es': return <SpainFlag size={size} />;
    case 'fr': return <FranceFlag size={size} />;
    case 'de': return <GermanyFlag size={size} />;
    case 'en': return <UKFlag size={size} />;
  }
}
