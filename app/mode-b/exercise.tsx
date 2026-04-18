import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../src/theme';
import { typography } from '../../src/theme/typography';
import { Button } from '../../src/components/ui/Button';
import { useContextStore } from '../../src/stores/context-store';
import { useProgressStore } from '../../src/stores/progress-store';
import { useSettingsStore } from '../../src/stores/settings-store';
import { checkContextAnswer } from '../../src/engine/context-checker';
import { ContextExerciseView } from '../../src/components/context/ContextExerciseView';
import { ContextFeedbackOverlay } from '../../src/components/context/ContextFeedbackOverlay';
import { ContextAnswerResult, UILanguage } from '../../src/types';

export default function ContextExerciseScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  const practiceLanguage = useSettingsStore((s) => s.practiceLanguage);

  const {
    sentences,
    currentSentenceIndex,
    currentGapIndex,
    answers,
    isSessionActive,
    recordAnswer: storeAnswer,
    nextGap,
    endSession,
    getTotalGaps,
    getCompletedGaps,
  } = useContextStore();

  const { recordContextAnswer, completeContextSession } = useProgressStore();

  const [feedbackResult, setFeedbackResult] = useState<ContextAnswerResult | null>(null);
  const [feedbackExplanation, setFeedbackExplanation] = useState<Record<UILanguage, string> | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const currentSentence = sentences[currentSentenceIndex] ?? null;
  const totalGaps = getTotalGaps();
  const completedGaps = getCompletedGaps();
  const isComplete = !currentSentence || currentSentenceIndex >= sentences.length;

  const handleSubmit = useCallback(
    (userAnswer: string) => {
      if (!currentSentence) return;
      const gap = currentSentence.gaps[currentGapIndex];
      if (!gap) return;

      const result = checkContextAnswer(userAnswer, gap, practiceLanguage);
      storeAnswer(result);
      recordContextAnswer(practiceLanguage, currentSentence.category, result.correct, result.tenseCorrect);
      setFeedbackResult(result);
      setFeedbackExplanation(gap.explanation);
      setShowFeedback(true);
    },
    [currentSentence, currentGapIndex, storeAnswer, recordContextAnswer, practiceLanguage]
  );

  const handleNext = useCallback(() => {
    setShowFeedback(false);
    setFeedbackResult(null);
    setFeedbackExplanation(null);
    nextGap();
  }, [nextGap]);

  const handleFinish = useCallback(() => {
    completeContextSession(practiceLanguage);
    endSession();
    router.replace('/(tabs)');
  }, [completeContextSession, endSession, router, practiceLanguage]);

  if (!isSessionActive || sentences.length === 0) {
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
    const tenseCorrectCount = answers.filter((a) => a.tenseCorrect).length;
    const accuracy = Math.round((correctCount / answers.length) * 100);
    const tenseAccuracy = Math.round((tenseCorrectCount / answers.length) * 100);

    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.center}>
          <Text style={[typography.h1, { color: colors.text, marginBottom: 12 }]}>
            {t('exercise.sessionComplete')}
          </Text>
          <Text style={[typography.h2, { color: colors.primary, marginBottom: 8 }]}>
            {t('exercise.yourScore', { score: correctCount, total: answers.length })}
          </Text>
          <Text style={[typography.body, { color: colors.textSecondary, marginBottom: 4 }]}>
            {t('exercise.accuracy', { percent: accuracy })}
          </Text>
          <Text style={[typography.body, { color: colors.textSecondary, marginBottom: 32 }]}>
            {t('modeB.tenseAccuracy', { percent: tenseAccuracy })}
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
                width: `${(completedGaps / totalGaps) * 100}%`,
              },
            ]}
          />
        </View>
        <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 4 }]}>
          {completedGaps + 1} {t('exercise.of')} {totalGaps}
        </Text>
      </View>

      <View style={styles.exerciseContainer} key={`${currentSentenceIndex}-${currentGapIndex}`}>
        <ContextExerciseView
          sentence={currentSentence}
          gapIndex={currentGapIndex}
          onSubmit={handleSubmit}
        />
      </View>

      <ContextFeedbackOverlay
        result={feedbackResult}
        visible={showFeedback}
        onNext={handleNext}
        explanation={feedbackExplanation}
      />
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
