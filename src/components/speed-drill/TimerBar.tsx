import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '../../theme';

interface Props {
  timeRemaining: number;
  maxTime: number;
}

export function TimerBar({ timeRemaining, maxTime }: Props) {
  const { colors } = useTheme();
  const ratio = Math.min(timeRemaining / maxTime, 1);
  const barColor = ratio > 0.5 ? colors.success : ratio > 0.25 ? colors.warning : colors.error;

  return (
    <View style={[styles.track, { backgroundColor: colors.surface }]}>
      <View
        style={[
          styles.fill,
          {
            backgroundColor: barColor,
            width: `${ratio * 100}%`,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: '100%',
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 4,
  },
});
