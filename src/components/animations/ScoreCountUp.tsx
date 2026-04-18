import React, { useEffect } from 'react';
import { Text, TextStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withTiming,
  useDerivedValue,
  useAnimatedReaction,
  runOnJS,
} from 'react-native-reanimated';

const AnimatedText = Animated.createAnimatedComponent(Text);

interface Props {
  value: number;
  duration?: number;
  style?: TextStyle;
  prefix?: string;
  suffix?: string;
}

export function ScoreCountUp({
  value,
  duration = 1500,
  style,
  prefix = '',
  suffix = '',
}: Props) {
  const animatedValue = useSharedValue(0);
  const [displayValue, setDisplayValue] = React.useState(0);

  useEffect(() => {
    animatedValue.value = 0;
    animatedValue.value = withTiming(value, { duration });
  }, [value]);

  useAnimatedReaction(
    () => Math.round(animatedValue.value),
    (current) => {
      runOnJS(setDisplayValue)(current);
    }
  );

  return (
    <Text style={style}>
      {prefix}{displayValue}{suffix}
    </Text>
  );
}
