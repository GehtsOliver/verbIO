import React, { useState, useCallback, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, SafeAreaView, BackHandler, KeyboardAvoidingView, Platform, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../src/theme';
import { typography } from '../src/theme/typography';
import { useSettingsStore } from '../src/stores/settings-store';
import { useVocabStore } from '../src/stores/vocab-store';
import { useSessionHistoryStore } from '../src/stores/session-history-store';
import { checkAnswer } from '../src/engine/answer-checker';
import { gradeFromAnswer } from '../src/engine/sm2';
import { generateVocabExercises } from '../src/engine/vocab-exercise-generator';
import { VocabFlashcard } from '../src/components/vocab/VocabFlashcard';
import { VocabTypeTranslation } from '../src/components/vocab/VocabTypeTranslation';
import { VocabChoice } from '../src/components/vocab/VocabChoice';
import { FeedbackOverlay } from '../src/components/exercise/FeedbackOverlay';
import { SessionComplete } from '../src/components/exercise/SessionComplete';
import { CorrectFlash } from '../src/components/animations/CorrectFlash';
import { ShakeView } from '../src/components/animations/ShakeView';
import { ExitSessionModal } from '../src/components/exercise/ExitSessionModal';
import { Ionicons } from '@expo/vector-icons';
import type { VocabExercise } from '../src/types/vocab';
import type { AnswerResult } from '../src/types';

export default function VocabReviewScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  const practiceLanguage = useSettingsStore((s) => s.practiceLanguage);
  const uiLanguage = useSettingsStore((s) => s.uiLanguage);
  const accentMode = useSettingsStore((s) => s.accentMode);
  const getDueVocab = useVocabStore((s) => s.getDueVocab);
  const getAllVocab = useVocabStore((s) => s.getAllVocab);
  const recordVocabAnswer = useVocabStore((s) => s.recordVocabAnswer);
  const recordSession = useSessionHistoryStore((s) => s.recordSession);

  const [exercises, setExercises] = useState<VocabExercise[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<{ correct: boolean }[]>([]);
  const [isActive, setIsActive] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);

  const [feedbackResult, setFeedbackResult] = useState<AnswerResult | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [correctFlashTrigger, setCorrectFlashTrigger] = useState(false);
  const [shakeTrigger, setShakeTrigger] = useState(false);
  const [pendingGrades, setPendingGrades] = useState<{ key: string; grade: number }[]>([]);

  const progressAnim = useRef(new Animated.Value(0)).current;
  const progressStyle = {
    width: progressAnim.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }),
  };

  const isComplete = isActive && currentIndex >= exercises.length;

  useEffect(() => {
    const handler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (isActive && !isComplete) {
        setShowExitModal(true);
        return true;
      }
      return false;
    });
    return () => handler.remove();
  }, [isActive, isComplete]);

  useEffect(() => {
    const due = getDueVocab(practiceLanguage);
    if (due.length === 0) {
      router.back();
      return;
    }
    const all = getAllVocab(practiceLanguage);
    const generated = generateVocabExercises(due, 10, all);
    setExercises(generated);
    setCurrentIndex(0);
    setAnswers([]);
    setIsActive(true);
  }, []);

  useEffect(() => {
    if (exercises.length > 0) {
      Animated.timing(progressAnim, {
        toValue: currentIndex / exercises.length,
        duration: 300,
        useNativeDriver: false,
      }).start();
    }
  }, [currentIndex, exercises.length]);

  const currentExercise = exercises[currentIndex] ?? null;

  const handleFlashcardGrade = useCallback((grade: 1 | 4) => {
    if (!currentExercise) return;
    setPendingGrades((prev) => [...prev, { key: currentExercise.vocabKey, grade }]);
    setAnswers((prev) => [...prev, { correct: grade >= 3 }]);
    if (grade >= 3) {
      setCorrectFlashTrigger((v) => !v);
    } else {
      setShakeTrigger((v) => !v);
    }
    setTimeout(() => setCurrentIndex((i) => i + 1), 400);
  }, [currentExercise]);

  const handleChoiceAnswer = useCallback((correct: boolean) => {
    if (!currentExercise) return;
    const grade = correct ? 4 : 1;
    setPendingGrades((prev) => [...prev, { key: currentExercise.vocabKey, grade }]);
    setAnswers((prev) => [...prev, { correct }]);
    if (correct) {
      setCorrectFlashTrigger((v) => !v);
    } else {
      setShakeTrigger((v) => !v);
    }
    setTimeout(() => setCurrentIndex((i) => i + 1), 600);
  }, [currentExercise]);

  const handleTypeSubmit = useCallback((userAnswer: string) => {
    if (!currentExercise || currentExercise.type !== 'vocab_type_translation') return;

    const result = checkAnswer(
      userAnswer,
      currentExercise.correctAnswer,
      currentExercise.explanation,
      undefined,
      accentMode === 'strict',
    );
    setFeedbackResult(result);
    setShowFeedback(true);

    if (result.correct) {
      setCorrectFlashTrigger((v) => !v);
    } else {
      setShakeTrigger((v) => !v);
    }
  }, [currentExercise, accentMode]);

  const handleFinalResult = useCallback((correct: boolean) => {
    if (!currentExercise) return;
    const grade = correct ? gradeFromAnswer(true, feedbackResult?.accentWarning ?? false, feedbackResult?.nearMiss ?? false) : 1;
    setPendingGrades((prev) => [...prev, { key: currentExercise.vocabKey, grade }]);
    setAnswers((prev) => [...prev, { correct }]);
  }, [currentExercise, feedbackResult]);

  const handleNext = useCallback(() => {
    setShowFeedback(false);
    setFeedbackResult(null);
    setCurrentIndex((i) => i + 1);
  }, []);

  const handleFinish = useCallback(() => {
    pendingGrades.forEach(({ key, grade }) => recordVocabAnswer(practiceLanguage, key, grade as 0 | 1 | 2 | 3 | 4 | 5));
    const correctCount = answers.filter((a) => a.correct).length;
    recordSession({
      lang: practiceLanguage,
      type: 'vocab_review',
      totalExercises: answers.length,
      correctAnswers: correctCount,
      accuracy: answers.length > 0 ? Math.round((correctCount / answers.length) * 100) : 0,
      label: t('vocab.title', { defaultValue: 'Vocabulary' }),
    });
    setIsActive(false);
    router.replace('/(tabs)');
  }, [answers, pendingGrades, practiceLanguage, recordVocabAnswer, recordSession, router, t]);

  if (!isActive || exercises.length === 0) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.center}>
          <Text style={[typography.body, { color: colors.textMuted }]}>
            {t('vocab.emptyState', { defaultValue: 'No vocabulary to review.' })}
          </Text>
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
          totalCount={answers.length}
          lessonTitle={t('vocab.title', { defaultValue: 'Vocabulary' })}
          onFinish={handleFinish}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Ionicons
          name="close"
          size={28}
          color={colors.text}
          onPress={() => setShowExitModal(true)}
        />
        <Text style={[typography.caption, { color: colors.textMuted }]}>
          {currentIndex + 1} {t('exercise.of', { defaultValue: 'of' })} {exercises.length}
        </Text>
      </View>

      <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
        <Animated.View style={[styles.progressFill, { backgroundColor: colors.primary }, progressStyle]} />
      </View>

      <CorrectFlash trigger={correctFlashTrigger} />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
      <ShakeView trigger={shakeTrigger}>
        <View style={styles.exerciseArea}>
          {currentExercise.type === 'vocab_flashcard' ? (
            <VocabFlashcard
              exercise={currentExercise}
              practiceLanguage={practiceLanguage}
              uiLanguage={uiLanguage}
              onGrade={handleFlashcardGrade}
            />
          ) : currentExercise.type === 'vocab_choice' ? (
            <VocabChoice
              exercise={currentExercise}
              practiceLanguage={practiceLanguage}
              uiLanguage={uiLanguage}
              onAnswer={handleChoiceAnswer}
            />
          ) : (
            <VocabTypeTranslation
              exercise={currentExercise}
              practiceLanguage={practiceLanguage}
              uiLanguage={uiLanguage}
              onSubmit={handleTypeSubmit}
            />
          )}
        </View>
      </ShakeView>
      </KeyboardAvoidingView>

      {showFeedback && feedbackResult && currentExercise.type === 'vocab_type_translation' && (
        <FeedbackOverlay
          visible={showFeedback}
          result={feedbackResult}
          exercise={currentExercise as any}
          practiceLanguage={practiceLanguage}
          uiLanguage={uiLanguage}
          onNext={handleNext}
          onFinalResult={handleFinalResult}
        />
      )}

      <ExitSessionModal
        visible={showExitModal}
        onStay={() => setShowExitModal(false)}
        onLeave={() => {
          setIsActive(false);
          router.back();
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 4,
  },
  progressBar: {
    height: 4,
    borderRadius: 2,
    marginHorizontal: 16,
    marginBottom: 8,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  exerciseArea: {
    flex: 1,
  },
});
