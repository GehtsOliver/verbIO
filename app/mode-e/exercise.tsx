import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../src/theme';
import { typography } from '../../src/theme/typography';
import { Button } from '../../src/components/ui/Button';
import { useMinimalPairsStore } from '../../src/stores/minimal-pairs-store';
import { useProgressStore } from '../../src/stores/progress-store';
import { useSettingsStore } from '../../src/stores/settings-store';
import { MinimalPairView } from '../../src/components/minimal-pairs/MinimalPairView';
import { MinimalPairFeedback } from '../../src/components/minimal-pairs/MinimalPairFeedback';
import { MinimalPairResult, Tense } from '../../src/types';

export default function MinimalPairsExerciseScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  const practiceLanguage = useSettingsStore((s) => s.practiceLanguage);
  const uiLanguage = useSettingsStore((s) => s.uiLanguage);

  const {
    exercises,
    currentIndex,
    answers,
    pairId,
    isSessionActive,
    recordAnswer: storeAnswer,
    nextExercise,
    endSession,
  } = useMinimalPairsStore();

  const { recordMinimalPairAnswer, completeMinimalPairSession } = useProgressStore();

  const [feedbackResult, setFeedbackResult] = useState<MinimalPairResult | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const currentExercise = exercises[currentIndex] ?? null;
  const isComplete = currentIndex >= exercises.length;

  const handleSubmit = useCallback(
    (selectedTense: Tense) => {
      if (!currentExercise) return;

      const correct = selectedTense === currentExercise.correctTense;

      const result: MinimalPairResult = {
        correct,
        userAnswer: selectedTense,
        correctTense: currentExercise.correctTense,
        wrongTense: currentExercise.wrongTense,
        explanation: currentExercise.explanation[uiLanguage],
      };

      storeAnswer(result);
      recordMinimalPairAnswer(practiceLanguage, pairId, correct);
      setFeedbackResult(result);
      setShowFeedback(true);
    },
    [currentExercise, storeAnswer, recordMinimalPairAnswer, practiceLanguage, pairId, uiLanguage]
  );

  const handleNext = useCallback(() => {
    setShowFeedback(false);
    setFeedbackResult(null);
    nextExercise();
  }, [nextExercise]);

  const handleFinish = useCallback(() => {
    completeMinimalPairSession(practiceLanguage);
    endSession();
    router.replace('/(tabs)');
  }, [completeMinimalPairSession, endSession, router, practiceLanguage]);

  if (!isSessionActive || exercises.length === 0) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.center}>
          <Text style={[typography.body, { color: colors.textSecondary }]}>No active session</Text>
          <Button title={t('exercise.backToHome')} onPress={() => router.replace('/(tabs)')} style={{ marginTop: 16 }} />
        </View>
      </SafeAreaView>
    );
  }

  if (isComplete) {
    const correctCount = answers.filter((a) => a.correct).length;
    const accuracy = Math.round((correctCount / exercises.length) * 100);

    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.center}>
          <Text style={[typography.h1, { color: colors.text, marginBottom: 12 }]}>
            {t('exercise.sessionComplete')}
          </Text>
          <Text style={[typography.h2, { color: colors.primary, marginBottom: 8 }]}>
            {t('exercise.yourScore', { score: correctCount, total: exercises.length })}
          </Text>
          <Text style={[typography.body, { color: colors.textSecondary, marginBottom: 32 }]}>
            {t('exercise.accuracy', { percent: accuracy })}
          </Text>
          <Button title={t('exercise.backToHome')} onPress={handleFinish} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.progressBar}>
        <View style={[styles.progressTrack, { backgroundColor: colors.surface }]}>
          <View
            style={[
              styles.progressFill,
              {
                backgroundColor: colors.primary,
                width: `${((currentIndex) / exercises.length) * 100}%`,
              },
            ]}
          />
        </View>
        <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 4 }]}>
          {currentIndex + 1} {t('exercise.of')} {exercises.length}
        </Text>
      </View>

      <View style={styles.exerciseContainer} key={currentExercise.id}>
        <MinimalPairView exercise={currentExercise} onSubmit={handleSubmit} />
      </View>

      <MinimalPairFeedback result={feedbackResult} visible={showFeedback} onNext={handleNext} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  progressBar: { paddingHorizontal: 24, paddingTop: 16, alignItems: 'center' },
  progressTrack: { width: '100%', height: 6, borderRadius: 3, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 3 },
  exerciseContainer: { flex: 1, justifyContent: 'center', paddingBottom: 40 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
});
