import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { useTheme } from '../../theme';
import { typography } from '../../theme/typography';
import { useXPStore } from '../../stores/xp-store';
import { useProgressStore } from '../../stores/progress-store';

function XPRing({ progress, size = 52 }: { progress: number; size?: number }) {
  const { colors } = useTheme();
  const strokeWidth = 4;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const filled = Math.min(progress, 1) * circumference;

  const ringColor = progress >= 1 ? colors.xp : colors.primary;

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} style={{ position: 'absolute' }}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={colors.border}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={ringColor}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={`${filled} ${circumference - filled}`}
          strokeDashoffset={circumference / 4}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
    </View>
  );
}

function getStreakFlame(streak: number): string {
  if (streak >= 100) return '🔥';
  if (streak >= 30) return '🔥';
  if (streak >= 7) return '🔥';
  if (streak >= 3) return '🔥';
  return '🔥';
}

function getStreakFlameSize(streak: number): number {
  if (streak >= 100) return 28;
  if (streak >= 30) return 24;
  if (streak >= 7) return 22;
  if (streak >= 3) return 20;
  return 18;
}

export function DailyStatusBar() {
  const { colors } = useTheme();
  const currentStreak = useProgressStore((s) => s.streak.currentStreak);
  const todayXP = useXPStore((s) => s.todayXP);
  const dailyGoal = useXPStore((s) => s.dailyGoal);
  const totalXP = useXPStore((s) => s.totalXP);
  const getXPLevel = useXPStore((s) => s.getXPLevel);
  const getDailyProgress = useXPStore((s) => s.getDailyProgress);

  const progress = getDailyProgress();
  const level = getXPLevel();
  const goalReached = progress >= 1;

  return (
    <View style={styles.container}>
      {/* Streak */}
      <View style={styles.statItem}>
        <Text style={{ fontSize: 30 }}>🔥</Text>
        <Text style={[typography.bodyBold, { color: colors.text, fontSize: 20 }]}>
          {currentStreak}
        </Text>
      </View>

      {/* XP Ring */}
      <View style={styles.ringWrapper}>
        <XPRing progress={progress} size={48} />
        <View style={styles.ringText}>
          <Text style={[typography.bodyBold, { color: goalReached ? colors.xp : colors.primary, fontSize: 13 }]}>
            {todayXP}
          </Text>
          <Text style={[typography.caption, { color: colors.textMuted, fontSize: 9 }]}>
            /{dailyGoal}
          </Text>
        </View>
      </View>

      {/* Level + XP */}
      <View style={styles.statItem}>
        <View style={[styles.levelBadge, { backgroundColor: colors.primaryLight }]}>
          <Text style={[typography.bodyBold, { color: colors.primary, fontSize: 16 }]}>
            Lv.{level}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    flex: 1,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ringWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringText: {
    position: 'absolute',
    alignItems: 'center',
  },
  levelBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 10,
  },
});
