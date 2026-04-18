import React from 'react';
import { Stack } from 'expo-router';
import { useTheme } from '../../src/theme';

export default function LessonLayout() {
  const { colors } = useTheme();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background },
        animation: 'slide_from_right',
      }}
    />
  );
}
