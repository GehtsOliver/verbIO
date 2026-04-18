import React, { useEffect } from 'react';
import { Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
} from 'react-native-reanimated';
import { useTheme } from '../../theme';
import { typography } from '../../theme/typography';

interface Props {
  combo: number;
}

export function ComboCounter({ combo }: Props) {
  const { colors } = useTheme();
  const scale = useSharedValue(1);

  useEffect(() => {
    if (combo >= 2) {
      scale.value = withSequence(
        withSpring(1.3, { damping: 8, stiffness: 300 }),
        withSpring(1, { damping: 12, stiffness: 200 })
      );
    }
  }, [combo]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  if (combo < 2) return null;

  const comboColor = combo >= 10 ? colors.combo : combo >= 5 ? colors.xp : colors.primary;
  const bgColor = combo >= 10 ? colors.comboLight : combo >= 5 ? colors.xpLight : colors.primaryLight;

  return (
    <Animated.View style={[styles.container, { backgroundColor: bgColor }, animatedStyle]}>
      <Text style={[typography.comboText, { color: comboColor }]}>
        {combo}x
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
});
