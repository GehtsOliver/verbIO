import { TextStyle } from 'react-native';

const inter = 'Inter_400Regular';
const interMedium = 'Inter_500Medium';
const interSemiBold = 'Inter_600SemiBold';
const interBold = 'Inter_700Bold';
const interExtraBold = 'Inter_800ExtraBold';
const spaceGroteskBold = 'SpaceGrotesk_700Bold';

export const typography: Record<string, TextStyle> = {
  h1: { fontSize: 32, fontFamily: interBold, lineHeight: 40 },
  h2: { fontSize: 24, fontFamily: interBold, lineHeight: 32 },
  h3: { fontSize: 20, fontFamily: interSemiBold, lineHeight: 28 },
  body: { fontSize: 16, fontFamily: inter, lineHeight: 24 },
  bodyBold: { fontSize: 16, fontFamily: interSemiBold, lineHeight: 24 },
  caption: { fontSize: 14, fontFamily: inter, lineHeight: 20 },
  captionBold: { fontSize: 14, fontFamily: interSemiBold, lineHeight: 20 },
  small: { fontSize: 12, fontFamily: inter, lineHeight: 16 },
  button: { fontSize: 16, fontFamily: interSemiBold, lineHeight: 24 },
  // Gamification styles
  xpDisplay: { fontSize: 20, fontFamily: interExtraBold, lineHeight: 24 },
  streakNumber: { fontSize: 36, fontFamily: spaceGroteskBold, lineHeight: 40 },
  comboText: { fontSize: 14, fontFamily: interBold, lineHeight: 18 },
  scoreNumber: { fontSize: 48, fontFamily: spaceGroteskBold, lineHeight: 52 },
};
