import React, { useMemo } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../src/theme';
import { typography } from '../../src/theme/typography';
import { Card } from '../../src/components/ui/Card';
import { useProgressStore } from '../../src/stores/progress-store';
import { useSettingsStore } from '../../src/stores/settings-store';
import { useLevelStore } from '../../src/stores/level-store';
import { useLessonProgressStore } from '../../src/stores/lesson-progress-store';
import { getCurriculumForLanguage } from '../../src/data/curriculum';
import { useTenseMasteryStore } from '../../src/stores/tense-mastery-store';
import { tensesByLanguage } from '../../src/data/tenses';
import { useXPStore } from '../../src/stores/xp-store';
import { useAchievementsStore, ALL_BADGES } from '../../src/stores/achievements-store';
import { Ionicons } from '@expo/vector-icons';
import { CEFRLevel } from '../../src/types';
import { LEVEL_COLORS } from '../../src/theme/colors';
import Svg, { Circle } from 'react-native-svg';

function XPLevelCard() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const totalXP = useXPStore((s) => s.totalXP);
  const getXPLevel = useXPStore((s) => s.getXPLevel);
  const getXPToNextLevel = useXPStore((s) => s.getXPToNextLevel);

  const level = getXPLevel();
  const { current, needed } = getXPToNextLevel();
  const progress = needed > 0 ? Math.min(current / needed, 1) : 1;

  const ringSize = 72;
  const strokeWidth = 6;
  const radius = (ringSize - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <Card style={styles.xpCard}>
      <View style={styles.xpCardContent}>
        <View style={styles.xpRingContainer}>
          <Svg width={ringSize} height={ringSize}>
            <Circle
              cx={ringSize / 2}
              cy={ringSize / 2}
              r={radius}
              stroke={colors.surface}
              strokeWidth={strokeWidth}
              fill="none"
            />
            <Circle
              cx={ringSize / 2}
              cy={ringSize / 2}
              r={radius}
              stroke={colors.xp}
              strokeWidth={strokeWidth}
              fill="none"
              strokeLinecap="round"
              strokeDasharray={`${circumference}`}
              strokeDashoffset={strokeDashoffset}
              rotation="-90"
              origin={`${ringSize / 2}, ${ringSize / 2}`}
            />
          </Svg>
          <View style={styles.xpRingLabel}>
            <Text style={[typography.xpDisplay, { color: colors.xp, fontSize: 22 }]}>{level}</Text>
          </View>
        </View>

        <View style={styles.xpInfo}>
          <Text style={[typography.h3, { color: colors.text }]}>
            {t('progress.xpLevel', { level })}
          </Text>
          <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 2 }]}>
            {totalXP.toLocaleString()} XP {t('progress.total')}
          </Text>

          <View style={[styles.xpBarTrack, { backgroundColor: colors.surface, marginTop: 10 }]}>
            <View
              style={[
                styles.xpBarFill,
                { backgroundColor: colors.xp, width: `${progress * 100}%` },
              ]}
            />
          </View>
          <Text style={[typography.small, { color: colors.textMuted, marginTop: 4 }]}>
            {current} / {needed} XP
          </Text>
        </View>
      </View>
    </Card>
  );
}

function WeeklyChart() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const weeklyHistory = useXPStore((s) => s.weeklyHistory);
  const todayXP = useXPStore((s) => s.todayXP);
  const todayDate = useXPStore((s) => s.todayDate);

  const today = new Date().toISOString().slice(0, 10);
  const data = [...weeklyHistory];
  // Last slot is today's data if the store date matches
  if (todayDate === today) {
    data[data.length - 1] = todayXP;
  }

  const maxVal = Math.max(...data, 1);
  const barMaxHeight = 80;

  const dayLabels = useMemo(() => {
    const labels: string[] = [];
    const now = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      labels.push(d.toLocaleDateString(undefined, { weekday: 'narrow' }));
    }
    return labels;
  }, []);

  return (
    <Card style={{ marginHorizontal: 24, marginBottom: 16 }}>
      <Text style={[typography.bodyBold, { color: colors.text, marginBottom: 12 }]}>
        {t('progress.weeklyActivity')}
      </Text>
      <View style={styles.chartRow}>
        {data.map((xp, i) => {
          const height = Math.max((xp / maxVal) * barMaxHeight, 4);
          const isToday = i === data.length - 1;
          return (
            <View key={i} style={styles.chartCol}>
              <Text style={[typography.small, { color: colors.textMuted, marginBottom: 4 }]}>
                {xp > 0 ? xp : ''}
              </Text>
              <View
                style={[
                  styles.chartBar,
                  {
                    height,
                    backgroundColor: isToday ? colors.primary : colors.accent,
                    opacity: xp === 0 ? 0.3 : 1,
                  },
                ]}
              />
              <Text
                style={[
                  typography.small,
                  {
                    color: isToday ? colors.primary : colors.textMuted,
                    marginTop: 6,
                    fontWeight: isToday ? '700' : '400',
                  },
                ]}
              >
                {dayLabels[i]}
              </Text>
            </View>
          );
        })}
      </View>
    </Card>
  );
}

function AchievementsScroll() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const earned = useAchievementsStore((s) => s.earned);
  const earnedBadges = ALL_BADGES.filter((b) => earned[b.id]);
  const lockedBadges = ALL_BADGES.filter((b) => !earned[b.id]);

  if (earnedBadges.length === 0 && lockedBadges.length === 0) return null;

  return (
    <View style={{ marginBottom: 16 }}>
      <View style={[styles.sectionHeader, { paddingHorizontal: 24 }]}>
        <View style={[styles.sectionBadge, { backgroundColor: colors.celebration + '20' }]}>
          <Text style={{ fontSize: 14 }}>🏆</Text>
        </View>
        <Text style={[typography.h3, { color: colors.text, flex: 1 }]}>
          {t('progress.achievements')}
        </Text>
        <Text style={[typography.captionBold, { color: colors.textSecondary }]}>
          {earnedBadges.length}/{ALL_BADGES.length}
        </Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.achievementsRow}
      >
        {earnedBadges.map((badge) => (
          <View
            key={badge.id}
            style={[styles.achievementCard, { backgroundColor: colors.card, borderColor: colors.xp }]}
          >
            <Text style={{ fontSize: 28 }}>{badge.icon}</Text>
            <Text
              style={[typography.captionBold, { color: colors.text, marginTop: 6, textAlign: 'center' }]}
              numberOfLines={1}
            >
              {badge.name}
            </Text>
            <Text
              style={[typography.small, { color: colors.textSecondary, textAlign: 'center' }]}
              numberOfLines={1}
            >
              {badge.description}
            </Text>
          </View>
        ))}
        {lockedBadges.slice(0, 6).map((badge) => (
          <View
            key={badge.id}
            style={[styles.achievementCard, { backgroundColor: colors.surface, borderColor: colors.border, opacity: 0.5 }]}
          >
            <Text style={{ fontSize: 28 }}>🔒</Text>
            <Text
              style={[typography.captionBold, { color: colors.textMuted, marginTop: 6, textAlign: 'center' }]}
              numberOfLines={1}
            >
              {badge.name}
            </Text>
            <Text
              style={[typography.small, { color: colors.textMuted, textAlign: 'center' }]}
              numberOfLines={1}
            >
              {badge.description}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

export default function ProgressScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const practiceLanguage = useSettingsStore((s) => s.practiceLanguage);
  const uiLanguage = useSettingsStore((s) => s.uiLanguage);
  const currentLevel = useLevelStore((s) => s.currentLevel);
  const streak = useProgressStore((s) => s.streak);
  const getLessonProgress = useLessonProgressStore((s) => s.getLessonProgress);
  const isLessonCompleted = useLessonProgressStore((s) => s.isLessonCompleted);
  const masteryScores = useTenseMasteryStore((s) => s.scores);

  const curriculum = useMemo(
    () => getCurriculumForLanguage(practiceLanguage),
    [practiceLanguage]
  );

  const stats = useMemo(() => {
    let totalLessons = 0;
    let completedLessons = 0;
    let totalExercises = 0;
    let totalCorrect = 0;

    for (const level of curriculum) {
      for (const lesson of level.lessons) {
        totalLessons++;
        const progress = getLessonProgress(practiceLanguage, lesson.id);
        if (progress) {
          totalExercises += progress.totalExercises;
          totalCorrect += progress.correctAnswers;
          if (isLessonCompleted(practiceLanguage, lesson.id)) {
            completedLessons++;
          }
        }
      }
    }

    return { totalLessons, completedLessons, totalExercises, totalCorrect };
  }, [curriculum, practiceLanguage, getLessonProgress, isLessonCompleted]);

  const overallAccuracy = stats.totalExercises > 0
    ? Math.round((stats.totalCorrect / stats.totalExercises) * 100)
    : 0;

  const hasData = stats.totalExercises > 0;

  if (!hasData) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.header}>
          <Text style={[typography.h1, { color: colors.text }]}>{t('progress.title')}</Text>
        </View>
        <View style={styles.emptyState}>
          <Ionicons name="bar-chart-outline" size={64} color={colors.textMuted} />
          <Text style={[typography.body, { color: colors.textSecondary, marginTop: 16, textAlign: 'center' }]}>
            {t('progress.noDataYet')}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={[typography.h1, { color: colors.text }]}>{t('progress.title')}</Text>
          <View style={[styles.levelPill, { backgroundColor: LEVEL_COLORS[currentLevel] + '20' }]}>
            <Text style={[typography.captionBold, { color: LEVEL_COLORS[currentLevel] }]}>
              {currentLevel}
            </Text>
          </View>
        </View>

        {/* XP Level Card */}
        <XPLevelCard />

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <Card style={styles.statCard}>
            <Ionicons name="flame" size={28} color={colors.warning} />
            <Text style={[typography.h2, { color: colors.text, marginTop: 8 }]}>
              {streak.currentStreak}
            </Text>
            <Text style={[typography.caption, { color: colors.textSecondary }]}>
              {t('progress.streak')}
            </Text>
          </Card>

          <Card style={styles.statCard}>
            <Ionicons name="checkmark-circle" size={28} color={colors.success} />
            <Text style={[typography.h2, { color: colors.text, marginTop: 8 }]}>
              {overallAccuracy}%
            </Text>
            <Text style={[typography.caption, { color: colors.textSecondary }]}>
              {t('progress.overallAccuracy')}
            </Text>
          </Card>

          <Card style={styles.statCard}>
            <Ionicons name="book" size={28} color={colors.primary} />
            <Text style={[typography.h2, { color: colors.text, marginTop: 8 }]}>
              {stats.completedLessons}
            </Text>
            <Text style={[typography.caption, { color: colors.textSecondary }]}>
              {t('progress.lessons')}
            </Text>
          </Card>
        </View>

        {/* Weekly Activity Chart */}
        <WeeklyChart />

        {/* Achievements */}
        <AchievementsScroll />

        {/* Total Exercises Card */}
        <Card style={{ marginHorizontal: 24, marginBottom: 16 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <View>
              <Text style={[typography.bodyBold, { color: colors.text, marginBottom: 4 }]}>
                {t('progress.totalExercises')}
              </Text>
              <Text style={[typography.h2, { color: colors.primary }]}>
                {stats.totalExercises}
              </Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={[typography.bodyBold, { color: colors.text, marginBottom: 4 }]}>
                {t('progress.lessons')}
              </Text>
              <Text style={[typography.h2, { color: colors.success }]}>
                {stats.completedLessons}/{stats.totalLessons}
              </Text>
            </View>
          </View>
        </Card>

        {/* Tense Mastery Scores */}
        {(() => {
          const langScores = masteryScores[practiceLanguage];
          const tenses = tensesByLanguage[practiceLanguage];
          const scoredTenses = tenses
            .map((td) => ({ ...td, score: langScores[td.id] ?? 0 }))
            .filter((td) => td.score !== 0)
            .sort((a, b) => a.score - b.score);

          if (scoredTenses.length === 0) return null;

          return (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <View style={[styles.sectionBadge, { backgroundColor: colors.warning + '20' }]}>
                  <Ionicons name="fitness" size={14} color={colors.warning} />
                </View>
                <Text style={[typography.h3, { color: colors.text, flex: 1 }]}>
                  {t('home.weakTensesTitle')}
                </Text>
              </View>

              {scoredTenses.map((td) => {
                const isNegative = td.score < 0;
                const barValue = Math.min(Math.abs(td.score), 30);
                const barPercent = (barValue / 30) * 100;

                return (
                  <View key={td.id} style={[styles.lessonRow, { borderBottomColor: colors.border }]}>
                    <View style={styles.lessonInfo}>
                      <Text style={[typography.body, { color: colors.text }]}>
                        {td.label[uiLanguage]}
                      </Text>
                    </View>
                    <View style={styles.barContainer}>
                      <View style={[styles.bar, { backgroundColor: colors.surface }]}>
                        <View
                          style={[
                            styles.barFill,
                            {
                              backgroundColor: isNegative ? colors.error : colors.success,
                              width: `${barPercent}%`,
                            },
                          ]}
                        />
                      </View>
                      <Text
                        style={[
                          typography.captionBold,
                          {
                            color: isNegative ? colors.error : colors.success,
                            width: 45,
                            textAlign: 'right',
                          },
                        ]}
                      >
                        {td.score > 0 ? '+' : ''}{td.score}
                      </Text>
                    </View>
                  </View>
                );
              })}
            </View>
          );
        })()}

        {/* Per-level lesson progress */}
        {curriculum.map((levelDef) => {
          const levelLessons = levelDef.lessons;
          const levelCompleted = levelLessons.filter((l) =>
            isLessonCompleted(practiceLanguage, l.id)
          ).length;
          const levelColor = LEVEL_COLORS[levelDef.level];

          const hasLevelData = levelLessons.some((l) => {
            const p = getLessonProgress(practiceLanguage, l.id);
            return p && p.totalExercises > 0;
          });

          if (!hasLevelData) return null;

          return (
            <View key={levelDef.level} style={styles.section}>
              <View style={styles.sectionHeader}>
                <View style={[styles.sectionBadge, { backgroundColor: levelColor + '20' }]}>
                  <Text style={[typography.captionBold, { color: levelColor }]}>{levelDef.level}</Text>
                </View>
                <Text style={[typography.h3, { color: colors.text, flex: 1 }]}>
                  {levelDef.title[uiLanguage]}
                </Text>
                <Text style={[typography.captionBold, { color: colors.textSecondary }]}>
                  {levelCompleted}/{levelLessons.length}
                </Text>
              </View>

              {levelLessons.map((lesson) => {
                const progress = getLessonProgress(practiceLanguage, lesson.id);
                if (!progress || progress.totalExercises === 0) return null;
                const acc = progress.bestAccuracy;

                return (
                  <View key={lesson.id} style={[styles.lessonRow, { borderBottomColor: colors.border }]}>
                    <View style={styles.lessonInfo}>
                      <Text style={[typography.body, { color: colors.text }]}>
                        {lesson.title[practiceLanguage]}
                      </Text>
                      <Text style={[typography.caption, { color: colors.textSecondary }]}>
                        {progress.completedSessions}x {t('progress.completed')}
                      </Text>
                    </View>
                    <View style={styles.barContainer}>
                      <View style={[styles.bar, { backgroundColor: colors.surface }]}>
                        <View
                          style={[
                            styles.barFill,
                            {
                              backgroundColor: acc >= 70 ? colors.success : acc >= 40 ? colors.warning : colors.error,
                              width: `${acc}%`,
                            },
                          ]}
                        />
                      </View>
                      <Text style={[typography.captionBold, { color: colors.text, width: 45, textAlign: 'right' }]}>
                        {acc}%
                      </Text>
                    </View>
                  </View>
                );
              })}
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingBottom: 32 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 16,
    gap: 12,
  },
  levelPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  // XP Level Card
  xpCard: { marginHorizontal: 24, marginBottom: 16 },
  xpCardContent: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  xpRingContainer: { position: 'relative', width: 72, height: 72, alignItems: 'center', justifyContent: 'center' },
  xpRingLabel: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  xpInfo: { flex: 1 },
  xpBarTrack: { height: 8, borderRadius: 4, overflow: 'hidden' },
  xpBarFill: { height: '100%', borderRadius: 4 },
  // Stats
  statsRow: { flexDirection: 'row', paddingHorizontal: 24, gap: 12, marginBottom: 16 },
  statCard: { flex: 1, alignItems: 'center', paddingHorizontal: 8 },
  // Weekly Chart
  chartRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', paddingHorizontal: 4 },
  chartCol: { alignItems: 'center', flex: 1 },
  chartBar: { width: 20, borderRadius: 6, minHeight: 4 },
  // Achievements
  achievementsRow: { paddingHorizontal: 24, gap: 12, paddingBottom: 4 },
  achievementCard: {
    width: 100,
    alignItems: 'center',
    padding: 12,
    borderRadius: 14,
    borderWidth: 1.5,
  },
  // Sections
  section: { marginTop: 8 },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 8,
    gap: 8,
  },
  sectionBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  lessonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  lessonInfo: { flex: 1 },
  barContainer: { flexDirection: 'row', alignItems: 'center', width: 140 },
  bar: { height: 8, borderRadius: 4, flex: 1, overflow: 'hidden', marginRight: 8 },
  barFill: { height: '100%', borderRadius: 4 },
  emptyState: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40 },
});
