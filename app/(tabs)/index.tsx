import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../src/theme';
import { typography } from '../../src/theme/typography';
import { useSettingsStore } from '../../src/stores/settings-store';
import { useLevelStore } from '../../src/stores/level-store';
import { useLessonProgressStore } from '../../src/stores/lesson-progress-store';
import { getCurriculumForLanguage } from '../../src/data/curriculum';
import { LevelHeader } from '../../src/components/lesson/LevelHeader';
import { LessonCard } from '../../src/components/lesson/LessonCard';
import { Ionicons } from '@expo/vector-icons';
import { CEFRLevel, LessonDefinition } from '../../src/types';
import { useTenseMasteryStore } from '../../src/stores/tense-mastery-store';
import { Loro } from '../../src/components/mascot/Lingo';
import { DailyStatusBar } from '../../src/components/home/DailyStatusBar';
import { useDailyChallengeStore } from '../../src/stores/daily-challenge-store';
import { useVerbRepeatStore } from '../../src/stores/verb-repeat-store';

const LEVELS_ORDER: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export default function HomeScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  const practiceLanguage = useSettingsStore((s) => s.practiceLanguage);
  const uiLanguage = useSettingsStore((s) => s.uiLanguage);
  const currentLevel = useLevelStore((s) => s.currentLevel);
  const isLessonCompleted = useLessonProgressStore((s) => s.isLessonCompleted);
  const getLessonProgress = useLessonProgressStore((s) => s.getLessonProgress);
  const hasViewedExplanation = useLessonProgressStore((s) => s.hasViewedExplanation);
  const getWeakTenses = useTenseMasteryStore((s) => s.getWeakTenses);
  const isChallengeCompletedToday = useDailyChallengeStore((s) => s.isCompletedToday);
  const getRepeatVerbs = useVerbRepeatStore((s) => s.getRepeatVerbs);

  const challengeDone = isChallengeCompletedToday();

  // Count weak items for review card
  const weakItemCount = useMemo(() => {
    const weak = getWeakTenses(practiceLanguage, 10);
    const repeatCount = weak.reduce((sum, w) => {
      return sum + getRepeatVerbs(practiceLanguage, w.tense).length;
    }, 0);
    return weak.length + repeatCount;
  }, [practiceLanguage, getWeakTenses, getRepeatVerbs]);

  const weakTenses = useMemo(
    () => getWeakTenses(practiceLanguage, 5),
    [getWeakTenses, practiceLanguage]
  );

  // Lesson IDs that contain weak tenses — used for highlighting + sorting
  const recommendedLessonIds = useMemo(() => {
    if (weakTenses.length === 0) return new Set<string>();
    const allLessons = getCurriculumForLanguage(practiceLanguage).flatMap((lv) => lv.lessons);
    const ids = new Set<string>();
    for (const { tense } of weakTenses) {
      const lesson = allLessons.find((l) => l.tenses?.includes(tense));
      if (lesson) ids.add(lesson.id);
    }
    return ids;
  }, [weakTenses, practiceLanguage]);

  const curriculum = useMemo(
    () => getCurriculumForLanguage(practiceLanguage),
    [practiceLanguage]
  );

  const currentLevelDef = curriculum.find((l) => l.level === currentLevel);
  const currentLevelIdx = LEVELS_ORDER.indexOf(currentLevel);



  const completedCount = useMemo(() => {
    if (!currentLevelDef) return 0;
    return currentLevelDef.lessons.filter((l) =>
      isLessonCompleted(practiceLanguage, l.id)
    ).length;
  }, [currentLevelDef, practiceLanguage, isLessonCompleted]);

  const getLessonStatus = (lesson: LessonDefinition, index: number, levelIdx: number): 'completed' | 'active' | 'locked' => {
    if (isLessonCompleted(practiceLanguage, lesson.id)) return 'completed';
    if (levelIdx > currentLevelIdx) return 'locked';
    if (levelIdx < currentLevelIdx) return 'active';
    // Current level: first uncompleted lesson is active, rest are locked
    if (index === 0) return 'active';
    const lessons = currentLevelDef?.lessons ?? [];
    const prevLesson = lessons[index - 1];
    if (prevLesson && isLessonCompleted(practiceLanguage, prevLesson.id)) return 'active';
    return 'locked';
  };

  const handleLessonPress = (lessonId: string) => {
    router.push(`/lesson/${lessonId}` as any);
  };

  const handleNotesPress = (lessonId: string) => {
    router.push(`/lesson/${lessonId}?showExplanation=true` as any);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={[styles.topBar, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Loro size={48} emotion="neutral" />
          <DailyStatusBar />
        </View>

        {/* Daily Challenge Card */}
        {!challengeDone && (
          <TouchableOpacity
            style={[styles.challengeCard, { backgroundColor: colors.xpLight, borderColor: colors.xp }]}
            onPress={() => router.push('/daily-challenge' as any)}
            activeOpacity={0.8}
          >
            <View style={styles.challengeContent}>
              <Text style={[typography.bodyBold, { color: colors.xp }]}>
                {t('home.dailyChallenge', { defaultValue: 'Daily Challenge' })}
              </Text>
              <Text style={[typography.caption, { color: colors.textSecondary }]}>
                {t('home.dailyChallengeDesc', { defaultValue: '5 questions — 2x XP' })}
              </Text>
            </View>
            <Ionicons name="flash" size={24} color={colors.xp} />
          </TouchableOpacity>
        )}

        {/* Review Card */}
        {weakItemCount >= 5 && (
          <TouchableOpacity
            style={[styles.reviewCard, { backgroundColor: colors.warningLight, borderColor: colors.warning }]}
            onPress={() => router.push('/review' as any)}
            activeOpacity={0.8}
          >
            <View style={styles.challengeContent}>
              <Text style={[typography.bodyBold, { color: colors.warning }]}>
                {t('home.reviewMode', { defaultValue: 'Review' })}
              </Text>
              <Text style={[typography.caption, { color: colors.textSecondary }]}>
                {t('home.reviewModeDesc', { count: weakItemCount, defaultValue: '{{count}} items to review' })}
              </Text>
            </View>
            <Ionicons name="refresh" size={24} color={colors.warning} />
          </TouchableOpacity>
        )}

        {currentLevelDef && (
          <LevelHeader
            level={currentLevel}
            levelTitle={currentLevelDef.title[uiLanguage]}
            completedLessons={completedCount}
            totalLessons={currentLevelDef.lessons.length}
          />
        )}

        {(() => {
          const lessons = currentLevelDef?.lessons ?? [];
          // Build display list: recommended first, then the rest in original order
          const recommended = lessons.filter((l) => recommendedLessonIds.has(l.id));
          const rest = lessons.filter((l) => !recommendedLessonIds.has(l.id));
          const sorted = [...recommended, ...rest];

          return sorted.map((lesson) => {
            const originalIndex = lessons.indexOf(lesson);
            const status = getLessonStatus(lesson, originalIndex, currentLevelIdx);
            const progress = getLessonProgress(practiceLanguage, lesson.id);
            const descLang = currentLevelIdx >= 2 ? practiceLanguage : uiLanguage;
            const explanationViewed = hasViewedExplanation(practiceLanguage, lesson.id);
            const isRec = recommendedLessonIds.has(lesson.id);

            return (
              <View key={lesson.id} style={styles.cardWrapper}>
                <LessonCard
                  order={lesson.order}
                  title={lesson.title[practiceLanguage]}
                  description={lesson.description[descLang]}
                  status={status}
                  bestAccuracy={progress?.bestAccuracy}
                  hasExplanation={explanationViewed}
                  isRecommended={isRec}
                  onPress={() => handleLessonPress(lesson.id)}
                  onNotesPress={() => handleNotesPress(lesson.id)}
                />
              </View>
            );
          });
        })()}

        {/* Level-up test button */}
        {currentLevelIdx < LEVELS_ORDER.length - 1 ? (
          <View style={styles.levelUpSection}>
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            <TouchableOpacity
              style={[styles.levelUpButton, { backgroundColor: colors.primary }]}
              onPress={() => router.push('/levelup-test' as any)}
              activeOpacity={0.8}
            >
              <Ionicons name="arrow-up-circle" size={24} color="#fff" />
              <View style={styles.levelUpTextContainer}>
                <Text style={[typography.bodyBold, { color: '#fff' }]}>
                  {t('home.levelUpButton', { level: LEVELS_ORDER[currentLevelIdx + 1] })}
                </Text>
                <Text style={[typography.caption, { color: 'rgba(255,255,255,0.8)' }]}>
                  {t('home.levelUpDescription')}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="rgba(255,255,255,0.8)" />
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.levelUpSection}>
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            <Text style={[typography.body, { color: colors.textMuted, textAlign: 'center', marginTop: 16 }]}>
              {t('home.maxLevelReached')}
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 14,
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 40,
  },
  challengeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 12,
  },
  reviewCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 12,
  },
  challengeContent: {
    flex: 1,
    gap: 2,
  },
  cardWrapper: {
    marginBottom: 10,
  },
  levelUpSection: {
    marginTop: 8,
  },
  divider: {
    height: 1,
    marginHorizontal: 20,
  },
  levelUpButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    padding: 16,
    marginTop: 16,
    gap: 12,
  },
  levelUpTextContainer: {
    flex: 1,
  },
});
