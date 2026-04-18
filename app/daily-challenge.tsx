import React, { useState, useCallback, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../src/theme';
import { typography } from '../src/theme/typography';
import { Button } from '../src/components/ui/Button';
import { useExerciseStore } from '../src/stores/exercise-store';
import { useSettingsStore } from '../src/stores/settings-store';
import { useXPStore, calculateXP } from '../src/stores/xp-store';
import { useProgressStore } from '../src/stores/progress-store';
import { useTenseMasteryStore } from '../src/stores/tense-mastery-store';
import { useVerbRepeatStore } from '../src/stores/verb-repeat-store';
import { useDailyChallengeStore } from '../src/stores/daily-challenge-store';
import { generateExercises } from '../src/engine/exercise-generator';
import { checkAnswer } from '../src/engine/answer-checker';
import { ConjugationExerciseView } from '../src/components/exercise/ConjugationExercise';
import { FillBlankExerciseView } from '../src/components/exercise/FillBlankExercise';
import { TranslationExerciseView } from '../src/components/exercise/TranslationExercise';
import { TenseRecognitionExerciseView } from '../src/components/exercise/TenseRecognitionExercise';
import { FeedbackOverlay } from '../src/components/exercise/FeedbackOverlay';
import { SessionComplete } from '../src/components/exercise/SessionComplete';
import { ComboCounter } from '../src/components/animations/ComboCounter';
import { CorrectFlash } from '../src/components/animations/CorrectFlash';
import { ShakeView } from '../src/components/animations/ShakeView';
import { AnswerResult } from '../src/types';
import { tensesByLanguage } from '../src/data/tenses';

const CHALLENGE_COUNT = 5;
const XP_MULTIPLIER = 2;

const cap = (s: string) => s.replace(/(^|[/])(\p{L})/gu, (_, sep, ch) => sep + ch.toUpperCase());

export default function DailyChallengeScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  const practiceLanguage = useSettingsStore((s) => s.practiceLanguage);
  const uiLanguage = useSettingsStore((s) => s.uiLanguage);

  const {
    exercises,
    currentIndex,
    answers,
    isSessionActive,
    currentCombo,
    bestCombo,
    sessionXP,
    startSession,
    recordAnswer: storeAnswer,
    addSessionXP,
    nextExercise,
    endSession,
  } = useExerciseStore();

  const addXP = useXPStore((s) => s.addXP);
  const currentStreak = useProgressStore((s) => s.streak.currentStreak);
  const getWeakTenses = useTenseMasteryStore((s) => s.getWeakTenses);
  const recordMasteryCorrect = useTenseMasteryStore((s) => s.recordCorrect);
  const recordMasteryWrong = useTenseMasteryStore((s) => s.recordWrong);
  const getRepeatVerbs = useVerbRepeatStore((s) => s.getRepeatVerbs);
  const recordVerbCorrect = useVerbRepeatStore((s) => s.recordCorrect);
  const recordVerbWrong = useVerbRepeatStore((s) => s.recordWrong);
  const markCompleted = useDailyChallengeStore((s) => s.markCompleted);

  const [feedbackResult, setFeedbackResult] = useState<AnswerResult | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [lastXPEarned, setLastXPEarned] = useState(0);
  const [correctFlashTrigger, setCorrectFlashTrigger] = useState(false);
  const [shakeTrigger, setShakeTrigger] = useState(false);

  const progressWidth = useSharedValue(0);
  useEffect(() => {
    if (exercises.length > 0) {
      progressWidth.value = withTiming((currentIndex / exercises.length) * 100, { duration: 400 });
    }
  }, [currentIndex, exercises.length]);
  const progressAnimatedStyle = useAnimatedStyle(() => ({
    width: `${progressWidth.value}%` as any,
  }));

  // Generate exercises from weak tenses
  useEffect(() => {
    if (isSessionActive) return;
    const weakTenses = getWeakTenses(practiceLanguage, 5);
    const tenses = weakTenses.length > 0
      ? weakTenses.map((w) => w.tense)
      : tensesByLanguage[practiceLanguage].slice(0, 3).map((t) => t.id);

    const repeatVerbs = tenses.flatMap((t) => getRepeatVerbs(practiceLanguage, t));
    const uniqueRepeats = [...new Set(repeatVerbs)];

    const generated = generateExercises(
      practiceLanguage,
      uiLanguage,
      tenses,
      CHALLENGE_COUNT,
      undefined,
      uniqueRepeats
    );
    startSession(generated, tenses);
  }, []);

  const currentExercise = exercises[currentIndex] ?? null;
  const isComplete = isSessionActive && currentIndex >= exercises.length;

  const handleSubmit = useCallback(
    (userAnswer: string) => {
      if (!currentExercise) return;
      const result = checkAnswer(userAnswer, currentExercise.correctAnswer, currentExercise.explanation);
      storeAnswer(result);
      setFeedbackResult(result);
      setShowFeedback(true);

      if (result.correct) {
        const newCombo = currentCombo + 1;
        const baseXP = calculateXP(10, newCombo, currentStreak);
        const xp = baseXP * XP_MULTIPLIER;
        addXP(xp);
        addSessionXP(xp);
        setLastXPEarned(xp);
        setCorrectFlashTrigger((v) => !v);
      } else {
        setLastXPEarned(0);
        setShakeTrigger((v) => !v);
      }

      if (currentExercise.tense) {
        if (result.correct) recordMasteryCorrect(practiceLanguage, currentExercise.tense);
        else recordMasteryWrong(practiceLanguage, currentExercise.tense);
      }
      if (currentExercise.verb && currentExercise.tense) {
        if (result.correct) recordVerbCorrect(practiceLanguage, currentExercise.verb, currentExercise.tense);
        else recordVerbWrong(practiceLanguage, currentExercise.verb, currentExercise.tense);
      }
    },
    [currentExercise, storeAnswer, currentCombo, currentStreak, addXP, addSessionXP, practiceLanguage]
  );

  const handleNext = useCallback(() => {
    setShowFeedback(false);
    setFeedbackResult(null);
    nextExercise();
  }, [nextExercise]);

  const handleFinish = useCallback(() => {
    const perfectBonus = answers.filter((a) => a.correct).length === exercises.length ? 100 : 0;
    const sessionBonus = 20 * XP_MULTIPLIER;
    addXP(sessionBonus + perfectBonus);
    markCompleted();
    endSession();
    router.replace('/(tabs)');
  }, [answers, exercises.length, addXP, markCompleted, endSession, router]);

  if (!isSessionActive || exercises.length === 0) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.center}>
          <Text style={[typography.body, { color: colors.textSecondary }]}>Loading...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (isComplete) {
    const correctCount = answers.filter((a) => a.correct).length;
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <SessionComplete
          correctCount={correctCount}
          totalCount={exercises.length}
          sessionXP={sessionXP + 40 + (correctCount === exercises.length ? 100 : 0)}
          bestCombo={bestCombo}
          lessonTitle={t('home.dailyChallenge', { defaultValue: 'Daily Challenge' })}
          onFinish={handleFinish}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <CorrectFlash trigger={correctFlashTrigger} color={colors.success + '20'} />

      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.xpLight }]}>
        <Text style={[typography.captionBold, { color: colors.xp }]}>
          Daily Challenge — 2x XP
        </Text>
      </View>

      <View style={styles.progressBar}>
        <View style={[styles.progressTrack, { backgroundColor: colors.surface }]}>
          <Animated.View style={[styles.progressFill, { backgroundColor: colors.xp }, progressAnimatedStyle]} />
        </View>
        <View style={styles.progressInfo}>
          <Text style={[typography.caption, { color: colors.xp }]}>{sessionXP} XP</Text>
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
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  header: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    alignItems: 'center',
    marginHorizontal: 24,
    marginTop: 12,
    borderRadius: 10,
  },
  progressBar: { paddingHorizontal: 24, paddingTop: 12 },
  progressTrack: { width: '100%', height: 6, borderRadius: 3, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 3 },
  progressInfo: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 },
  exerciseContainer: { flex: 1, justifyContent: 'center', paddingBottom: 40 },
  exerciseHeader: { alignItems: 'center', marginBottom: 16 },
  badgeRow: { flexDirection: 'row', justifyContent: 'center', gap: 8 },
  badge: { paddingHorizontal: 14, paddingVertical: 5, borderRadius: 12 },
});
