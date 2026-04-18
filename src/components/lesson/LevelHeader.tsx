import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../theme';
import { typography } from '../../theme/typography';
import { LEVEL_COLORS } from '../../theme/colors';
import { CEFRLevel, UILanguage } from '../../types';

interface Props {
  level: CEFRLevel;
  levelTitle: string;
  completedLessons: number;
  totalLessons: number;
}

export function LevelHeader({ level, levelTitle, completedLessons, totalLessons }: Props) {
  const { colors } = useTheme();
  const progress = totalLessons > 0 ? completedLessons / totalLessons : 0;
  const levelColor = LEVEL_COLORS[level];

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={[styles.badge, { backgroundColor: levelColor + '20' }]}>
          <Text style={[styles.badgeText, { color: levelColor }]}>{level}</Text>
        </View>
        <View style={styles.titleContainer}>
          <Text style={[typography.h2, { color: colors.text }]}>{levelTitle}</Text>
          <Text style={[typography.caption, { color: colors.textSecondary }]}>
            {completedLessons}/{totalLessons} lessons
          </Text>
        </View>
      </View>
      <View style={[styles.progressBar, { backgroundColor: colors.surface }]}>
        <View style={[styles.progressFill, { backgroundColor: levelColor, width: `${progress * 100}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  badge: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  badgeText: {
    fontSize: 22,
    fontWeight: '800',
  },
  titleContainer: {
    flex: 1,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
});
