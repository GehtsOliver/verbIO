import React, { useState, useCallback, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../src/theme';
import { typography } from '../../src/theme/typography';
import { Button } from '../../src/components/ui/Button';
import { useExerciseStore } from '../../src/stores/exercise-store';
import { useSettingsStore } from '../../src/stores/settings-store';
import { useLessonProgressStore } from '../../src/stores/lesson-progress-store';
import { useXPStore, calculateXP } from '../../src/stores/xp-store';
import { useProgressStore } from '../../src/stores/progress-store';
import { useAchievementsStore } from '../../src/stores/achievements-store';
import { useLevelStore } from '../../src/stores/level-store';
import { checkAnswer } from '../../src/engine/answer-checker';
import { ConjugationExerciseView } from '../../src/components/exercise/ConjugationExercise';
import { FillBlankExerciseView } from '../../src/components/exercise/FillBlankExercise';
import { TranslationExerciseView } from '../../src/components/exercise/TranslationExercise';
import { TenseRecognitionExerciseView } from '../../src/components/exercise/TenseRecognitionExercise';
import { ChoiceExerciseView } from '../../src/components/exercise/ChoiceExercise';
import { FeedbackOverlay } from '../../src/components/exercise/FeedbackOverlay';
import { SessionComplete } from '../../src/components/exercise/SessionComplete';
import { ComboCounter } from '../../src/components/animations/ComboCounter';
import { CorrectFlash } from '../../src/components/animations/CorrectFlash';
import { ShakeView } from '../../src/components/animations/ShakeView';
import { AnswerResult, LessonDefinition } from '../../src/types';
import { getCurriculumForLanguage } from '../../src/data/curriculum';
import { generateLessonExercises } from '../../src/engine/lesson-exercise-generator';
import { getGrammarExplanation } from '../../src/data/grammar';
import { tensesByLanguage } from '../../src/data/tenses';
import { GrammarExplanation } from '../../src/types/curriculum';
import { useTenseMasteryStore } from '../../src/stores/tense-mastery-store';
import { useVerbRepeatStore } from '../../src/stores/verb-repeat-store';
const cap = (s: string) => s.replace(/(^|[/])(\p{L})/gu, (_, sep, ch) => sep + ch.toUpperCase());

export default function LessonExerciseScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  const { lessonId, showExplanation } = useLocalSearchParams<{ lessonId: string; showExplanation?: string }>();
  const practiceLanguage = useSettingsStore((s) => s.practiceLanguage);
  const uiLanguage = useSettingsStore((s) => s.uiLanguage);
  const exerciseCount = useSettingsStore((s) => s.exerciseCount);

  const {
    exercises,
    currentIndex,
    answers,
    isSessionActive,
    startSession,
    recordAnswer: storeAnswer,
    nextExercise,
    endSession,
  } = useExerciseStore();

  const recordLessonResult = useLessonProgressStore((s) => s.recordLessonResult);
  const hasViewedExplanation = useLessonProgressStore((s) => s.hasViewedExplanation);
  const markExplanationViewed = useLessonProgressStore((s) => s.markExplanationViewed);
  const recordMasteryCorrect = useTenseMasteryStore((s) => s.recordCorrect);
  const recordMasteryWrong = useTenseMasteryStore((s) => s.recordWrong);
  const recordVerbCorrect = useVerbRepeatStore((s) => s.recordCorrect);
  const recordVerbWrong = useVerbRepeatStore((s) => s.recordWrong);
  const getRepeatVerbs = useVerbRepeatStore((s) => s.getRepeatVerbs);

  const addXP = useXPStore((s) => s.addXP);
  const totalXP = useXPStore((s) => s.totalXP);
  const currentStreak = useProgressStore((s) => s.streak.currentStreak);
  const currentLevel = useLevelStore((s) => s.currentLevel);
  const recordAchievementSession = useAchievementsStore((s) => s.recordSession);
  const checkAchievements = useAchievementsStore((s) => s.checkAchievements);
  const currentCombo = useExerciseStore((s) => s.currentCombo);
  const bestCombo = useExerciseStore((s) => s.bestCombo);
  const sessionXP = useExerciseStore((s) => s.sessionXP);
  const addSessionXP = useExerciseStore((s) => s.addSessionXP);

  const [feedbackResult, setFeedbackResult] = useState<AnswerResult | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [lastXPEarned, setLastXPEarned] = useState(0);
  const [correctFlashTrigger, setCorrectFlashTrigger] = useState(false);
  const [shakeTrigger, setShakeTrigger] = useState(false);
  const [lesson, setLesson] = useState<LessonDefinition | null>(null);
  const [grammar, setGrammar] = useState<GrammarExplanation | null>(null);
  const [showingExplanation, setShowingExplanation] = useState(false);
  const [initialized, setInitialized] = useState(false);

  // Animated progress bar
  const progressWidth = useSharedValue(0);
  useEffect(() => {
    if (exercises.length > 0) {
      progressWidth.value = withTiming((currentIndex / exercises.length) * 100, { duration: 400 });
    }
  }, [currentIndex, exercises.length]);
  const progressAnimatedStyle = useAnimatedStyle(() => ({
    width: `${progressWidth.value}%` as any,
  }));

  useEffect(() => {
    if (!lessonId || initialized) return;

    const curriculum = getCurriculumForLanguage(practiceLanguage);
    let foundLesson: LessonDefinition | null = null;
    for (const level of curriculum) {
      const found = level.lessons.find((l) => l.id === lessonId);
      if (found) {
        foundLesson = found;
        break;
      }
    }

    if (foundLesson) {
      setLesson(foundLesson);
      const grammarData = getGrammarExplanation(practiceLanguage, lessonId);
      setGrammar(grammarData);

      const alreadyViewed = hasViewedExplanation(practiceLanguage, lessonId);
      const forceShow = showExplanation === 'true';

      if (grammarData && (!alreadyViewed || forceShow)) {
        setShowingExplanation(true);
      } else {
        startExercises(foundLesson);
      }
      setInitialized(true);
    }
  }, [lessonId]);

  const startExercises = useCallback((lessonDef: LessonDefinition) => {
    if (isSessionActive) return;
    // Collect repeat verbs across all tenses in this lesson
    const tenses = lessonDef.tenses ?? [];
    const repeatVerbs = tenses.flatMap((t) => getRepeatVerbs(practiceLanguage, t));
    const uniqueRepeats = [...new Set(repeatVerbs)];
    const generated = generateLessonExercises(lessonDef, practiceLanguage, uiLanguage, exerciseCount, uniqueRepeats);
    startSession(generated, tenses, lessonDef.id);
  }, [practiceLanguage, uiLanguage, exerciseCount, isSessionActive, startSession, getRepeatVerbs]);

  const handleStartExercises = useCallback(() => {
    if (lessonId) {
      markExplanationViewed(practiceLanguage, lessonId);
    }
    setShowingExplanation(false);
    if (lesson) {
      startExercises(lesson);
    }
  }, [lesson, lessonId, practiceLanguage, markExplanationViewed, startExercises]);

  const currentExercise = exercises[currentIndex] ?? null;
  const isComplete = isSessionActive && currentIndex >= exercises.length;

  const handleSubmit = useCallback(
    (userAnswer: string) => {
      if (!currentExercise) return;

      const result = checkAnswer(
        userAnswer,
        currentExercise.correctAnswer,
        currentExercise.explanation
      );

      storeAnswer(result);
      setFeedbackResult(result);
      setShowFeedback(true);

      if (result.correct) {
        // XP calculation uses the combo AFTER recording (currentCombo is pre-increment)
        const newCombo = currentCombo + 1;
        const xp = calculateXP(10, newCombo, currentStreak);
        addXP(xp);
        addSessionXP(xp);
        setLastXPEarned(xp);
        setCorrectFlashTrigger((v) => !v);
      } else {
        setLastXPEarned(0);
        setShakeTrigger((v) => !v);
      }

      if (currentExercise.tense) {
        if (result.correct) {
          recordMasteryCorrect(practiceLanguage, currentExercise.tense);
        } else {
          recordMasteryWrong(practiceLanguage, currentExercise.tense);
        }
      }

      // Track verb repeat status
      if (currentExercise.verb && currentExercise.tense) {
        if (result.correct) {
          recordVerbCorrect(practiceLanguage, currentExercise.verb, currentExercise.tense);
        } else {
          recordVerbWrong(practiceLanguage, currentExercise.verb, currentExercise.tense);
        }
      }
    },
    [currentExercise, storeAnswer, practiceLanguage, currentCombo, currentStreak, addXP, addSessionXP, recordMasteryCorrect, recordMasteryWrong, recordVerbCorrect, recordVerbWrong]
  );

  const handleNext = useCallback(() => {
    setShowFeedback(false);
    setFeedbackResult(null);
    nextExercise();
  }, [nextExercise]);

  const handleFinish = useCallback(() => {
    const correctCount = answers.filter((a) => a.correct).length;
    const accuracy = answers.length > 0 ? Math.round((correctCount / answers.length) * 100) : 0;
    if (lessonId) {
      recordLessonResult(practiceLanguage, lessonId, answers.length, correctCount);
    }
    // Record for achievements
    recordAchievementSession(accuracy, bestCombo, practiceLanguage);
    checkAchievements({
      currentStreak,
      totalXP,
      sessionAccuracy: accuracy,
      currentLevel,
      lessonsCompleted: 1,
    });
    endSession();
    router.replace('/(tabs)');
  }, [answers, lessonId, bestCombo, practiceLanguage, currentStreak, totalXP, currentLevel, recordLessonResult, recordAchievementSession, checkAchievements, endSession, router]);

  // ─── Explanation Screen ──────────────────────────────────────────────
  if (showingExplanation && grammar && lesson) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <ScrollView contentContainerStyle={styles.explanationContent} showsVerticalScrollIndicator={false}>
          <Text style={[typography.h2, { color: colors.text, textAlign: 'center', marginBottom: 20 }]}>
            {lesson.title[practiceLanguage]}
          </Text>

          <View style={[styles.ruleCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[typography.body, { color: colors.text, lineHeight: 22 }]}>
              {grammar.rule[uiLanguage]}
            </Text>
          </View>

          <Text style={[typography.captionBold, { color: colors.textSecondary, marginTop: 24, marginBottom: 12, textTransform: 'uppercase', letterSpacing: 1 }]}>
            {t('explanation.examples')}
          </Text>

          {grammar.examples.map((example, index) => (
            <View key={index} style={[styles.exampleCard, { backgroundColor: colors.surface, borderLeftColor: colors.primary }]}>
              <Text style={[typography.bodyBold, { color: colors.text, marginBottom: 4 }]}>
                {example.sentence}
              </Text>
              <Text style={[typography.caption, { color: colors.textSecondary, fontStyle: 'italic' }]}>
                {example.translation[uiLanguage]}
              </Text>
            </View>
          ))}
        </ScrollView>

        <View style={styles.explanationFooter}>
          <Button
            title={t('explanation.startExercises')}
            onPress={handleStartExercises}
          />
        </View>
      </SafeAreaView>
    );
  }

  // ─── Loading ─────────────────────────────────────────────────────────
  if (!isSessionActive || exercises.length === 0) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.center}>
          <Text style={[typography.body, { color: colors.textSecondary }]}>Loading...</Text>
        </View>
      </SafeAreaView>
    );
  }

  // ─── Session Complete ────────────────────────────────────────────────
  if (isComplete) {
    const correctCount = answers.filter((a) => a.correct).length;

    // Award session-complete bonus XP
    const sessionBonusXP = 20;
    const perfectBonus = correctCount === exercises.length ? 50 : 0;

    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <SessionComplete
          correctCount={correctCount}
          totalCount={exercises.length}
          sessionXP={sessionXP + sessionBonusXP + perfectBonus}
          bestCombo={bestCombo}
          lessonTitle={lesson?.title[practiceLanguage]}
          onFinish={() => {
            addXP(sessionBonusXP + perfectBonus);
            handleFinish();
          }}
        />
      </SafeAreaView>
    );
  }

  // ─── Exercise Screen ─────────────────────────────────────────────────
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <CorrectFlash trigger={correctFlashTrigger} color={colors.success + '20'} />

      <View style={styles.progressBar}>
        <View style={[styles.progressTrack, { backgroundColor: colors.surface }]}>
          <Animated.View
            style={[
              styles.progressFill,
              { backgroundColor: colors.primary },
              progressAnimatedStyle,
            ]}
          />
        </View>
        <View style={styles.progressInfo}>
          <Text style={[typography.caption, { color: colors.xp }]}>
            {sessionXP} XP
          </Text>
          <Text style={[typography.caption, { color: colors.textSecondary }]}>
            {currentIndex + 1} {t('exercise.of')} {exercises.length}
          </Text>
          {currentCombo >= 2 && <ComboCounter combo={currentCombo} />}
        </View>
      </View>

      <ShakeView trigger={shakeTrigger} style={styles.exerciseContainer}>
      <View key={currentExercise.id}>
        {currentExercise.type !== 'tense_recognition' && currentExercise.type !== 'choice' && (
          <View style={styles.exerciseHeader}>
            <Text style={[typography.caption, { color: colors.textSecondary, marginBottom: 10, textAlign: 'center' }]}>
              {currentExercise.type === 'conjugation' && t('exercise.conjugate')}
              {currentExercise.type === 'fill_blank' && t('exercise.fillBlank')}
              {currentExercise.type === 'translation' && t('exercise.translate')}
            </Text>
            <View style={styles.badgeRow}>
              {('pronoun' in currentExercise) && currentExercise.pronoun && (
                <View style={[styles.badge, { backgroundColor: colors.primaryLight }]}>
                  <Text style={[typography.caption, { color: colors.primary, fontWeight: '700' }]}>
                    {cap(currentExercise.pronoun)}
                  </Text>
                </View>
              )}
              {currentExercise.tense && (
                <View style={[styles.badge, { backgroundColor: colors.primaryLight }]}>
                  <Text style={[typography.caption, { color: colors.primary, fontWeight: '700' }]}>
                    {tensesByLanguage[practiceLanguage].find((td) => td.id === currentExercise.tense)?.label[practiceLanguage] ?? currentExercise.tense}
                  </Text>
                </View>
              )}
            </View>
          </View>
        )}
        {currentExercise.type === 'conjugation' && (
          <ConjugationExerciseView exercise={currentExercise} onSubmit={handleSubmit} />
        )}
        {currentExercise.type === 'fill_blank' && (
          <FillBlankExerciseView exercise={currentExercise} onSubmit={handleSubmit} />
        )}
        {currentExercise.type === 'translation' && (
          <TranslationExerciseView exercise={currentExercise} onSubmit={handleSubmit} />
        )}
        {currentExercise.type === 'tense_recognition' && (
          <TenseRecognitionExerciseView exercise={currentExercise} onSubmit={handleSubmit} />
        )}
        {currentExercise.type === 'choice' && (
          <ChoiceExerciseView exercise={currentExercise} onSubmit={handleSubmit} />
        )}
      </View>
      </ShakeView>

      <FeedbackOverlay
        result={feedbackResult}
        visible={showFeedback}
        onNext={handleNext}
        xpEarned={lastXPEarned}
        combo={currentCombo}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  progressBar: { paddingHorizontal: 24, paddingTop: 16 },
  progressInfo: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 },
  progressTrack: { width: '100%', height: 6, borderRadius: 3, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 3 },
  exerciseContainer: { flex: 1, justifyContent: 'center', paddingBottom: 40 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  exerciseHeader: { alignItems: 'center', marginBottom: 16 },
  badgeRow: { flexDirection: 'row', justifyContent: 'center', gap: 8 },
  badge: { paddingHorizontal: 14, paddingVertical: 5, borderRadius: 12 },
  explanationContent: {
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 100,
  },
  ruleCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  exampleCard: {
    padding: 14,
    borderRadius: 10,
    borderLeftWidth: 3,
    marginBottom: 10,
  },
  explanationFooter: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 24,
    paddingBottom: 32,
    paddingTop: 12,
  },
});
