import React, { useEffect } from 'react';
import { Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  runOnJS,
} from 'react-native-reanimated';
import { useTheme } from '../../theme';
import { typography } from '../../theme/typography';

interface Props {
  amount: number;
  visible: boolean;
  onDone?: () => void;
}

export function XPPopup({ amount, visible, onDone }: Props) {
  const { colors } = useTheme();
  const translateY = useSharedValue(0);
  const opacity = useSharedValue(0);

  useEffect(() => {
    if (visible && amount > 0) {
      translateY.value = 0;
      opacity.value = 1;
      translateY.value = withTiming(-60, { duration: 800 });
      opacity.value = withDelay(400, withTiming(0, { duration: 400 }, () => {
        if (onDone) runOnJS(onDone)();
      }));
    }
  }, [visible, amount]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));

  if (!visible || amount <= 0) return null;

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <Text style={[typography.xpDisplay, { color: colors.xp }]}>
        +{amount} XP
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    alignSelf: 'center',
    top: '40%',
    zIndex: 100,
  },
});
