import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../src/theme';
import { typography } from '../../src/theme/typography';
import { Button } from '../../src/components/ui/Button';
import { useExerciseStore } from '../../src/stores/exercise-store';
import { useProgressStore } from '../../src/stores/progress-store';
import { checkAnswer } from '../../src/engine/answer-checker';
import { ConjugationExerciseView } from '../../src/components/exercise/ConjugationExercise';
import { FillBlankExerciseView } from '../../src/components/exercise/FillBlankExercise';
import { TranslationExerciseView } from '../../src/components/exercise/TranslationExercise';
import { TenseRecognitionExerciseView } from '../../src/components/exercise/TenseRecognitionExercise';
import { FeedbackOverlay } from '../../src/components/exercise/FeedbackOverlay';
import { AnswerResult } from '../../src/types';
import { useSettingsStore } from '../../src/stores/settings-store';
import { useTenseMasteryStore } from '../../src/stores/tense-mastery-store';
import { tensesByLanguage } from '../../src/data/tenses';
const cap = (s: string) => s.replace(/(^|[/])(\p{L})/gu, (_, sep, ch) => sep + ch.toUpperCase());

export default function ExerciseScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  const practiceLanguage = useSettingsStore((s) => s.practiceLanguage);

  const {
    exercises,
    currentIndex,
    answers,
    isSessionActive,
    recordAnswer: storeAnswer,
    nextExercise,
    endSession,
  } = useExerciseStore();

  const { recordAnswer: recordProgress, completeSession } = useProgressStore();
  const recordMasteryCorrect = useTenseMasteryStore((s) => s.recordCorrect);
  const recordMasteryWrong = useTenseMasteryStore((s) => s.recordWrong);

  const [feedbackResult, setFeedbackResult] = useState<AnswerResult | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const currentExercise = exercises[currentIndex] ?? null;
  const isComplete = currentIndex >= exercises.length;

  const handleSubmit = useCallback(
    (userAnswer: string) => {
      if (!currentExercise) return;

      const result = checkAnswer(
        userAnswer,
        currentExercise.correctAnswer,
        currentExercise.explanation
      );

      storeAnswer(result);
      if (currentExercise.tense) {
        recordProgress(practiceLanguage, currentExercise.tense, result.correct);
        if (result.correct) {
          recordMasteryCorrect(practiceLanguage, currentExercise.tense);
        } else {
          recordMasteryWrong(practiceLanguage, currentExercise.tense);
        }
      }
      setFeedbackResult(result);
      setShowFeedback(true);
    },
    [currentExercise, storeAnswer, recordProgress, practiceLanguage, recordMasteryCorrect, recordMasteryWrong]
  );

  const handleNext = useCallback(() => {
    setShowFeedback(false);
    setFeedbackResult(null);
    nextExercise();
  }, [nextExercise]);

  const handleFinish = useCallback(() => {
    completeSession(practiceLanguage);
    endSession();
    router.replace('/(tabs)');
  }, [completeSession, endSession, router]);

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
        {currentExercise.type !== 'tense_recognition' && (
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

      <FeedbackOverlay result={feedbackResult} visible={showFeedback} onNext={handleNext} />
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
  exerciseHeader: { alignItems: 'center', marginBottom: 16 },
  badgeRow: { flexDirection: 'row', justifyContent: 'center', gap: 8 },
  badge: { paddingHorizontal: 14, paddingVertical: 5, borderRadius: 12 },
});
