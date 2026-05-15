import React, { useState, useCallback, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, BackHandler } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../src/theme';
import { typography } from '../src/theme/typography';
import { useExerciseStore } from '../src/stores/exercise-store';
import { useSettingsStore } from '../src/stores/settings-store';
import { useSM2Store } from '../src/stores/sm2-store';
import { useErrorLogStore } from '../src/stores/error-log-store';
import { useVocabStore } from '../src/stores/vocab-store';
import { gradeFromAnswer } from '../src/engine/sm2';
import { checkAnswer } from '../src/engine/answer-checker';
import { generateExercisesForReview } from '../src/engine/review-exercise-generator';
import { ConjugationExerciseView } from '../src/components/exercise/ConjugationExercise';
import { FillBlankExerciseView } from '../src/components/exercise/FillBlankExercise';
import { TranslationExerciseView } from '../src/components/exercise/TranslationExercise';
import { TenseRecognitionExerciseView } from '../src/components/exercise/TenseRecognitionExercise';
import { ChoiceExerciseView } from '../src/components/exercise/ChoiceExercise';
import { TransformationExerciseView } from '../src/components/exercise/TransformationExercise';
import { FeedbackOverlay } from '../src/components/exercise/FeedbackOverlay';
import { SessionComplete } from '../src/components/exercise/SessionComplete';
import { CorrectFlash } from '../src/components/animations/CorrectFlash';
import { ShakeView } from '../src/components/animations/ShakeView';
import { AnswerResult } from '../src/types';
import { tensesByLanguage } from '../src/data/tenses';
import { ExitSessionModal } from '../src/components/exercise/ExitSessionModal';
import { useSessionHistoryStore } from '../src/stores/session-history-store';
import { Ionicons } from '@expo/vector-icons';
const cap = (s: string) => s.replace(/(^|[/])(\p{L})/gu, (_, sep, ch) => sep + ch.toUpperCase());

const PERSON_LABELS: Record<string, string> = {
  'ich': '1. Sg.', 'je': '1. Sg.', 'yo': '1. Sg.', 'I': '1. Sg.',
  'du': '2. Sg.', 'tu': '2. Sg.', 'tú': '2. Sg.', 'you': '2. Sg.',
  'er/sie/es': '3. Sg.', 'il/elle': '3. Sg.', 'él/ella': '3. Sg.', 'he/she': '3. Sg.',
  'wir': '1. Pl.', 'nous': '1. Pl.', 'nosotros': '1. Pl.', 'we': '1. Pl.',
  'ihr': '2. Pl.', 'vous': '2. Pl.', 'vosotros': '2. Pl.',
  'sie': '3. Pl.', 'ils/elles': '3. Pl.', 'ellos/ellas': '3. Pl.', 'they': '3. Pl.',
};

export default function ReviewScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  const practiceLanguage = useSettingsStore((s) => s.practiceLanguage);
  const uiLanguage = useSettingsStore((s) => s.uiLanguage);
  const accentMode = useSettingsStore((s) => s.accentMode);

  const {
    exercises,
    currentIndex,
    answers,
    isSessionActive,
    startSession,
    recordAnswer: storeAnswer,
    nextExercise,
    endSession,
    resetSession,
  } = useExerciseStore();

  const getDueItems = useSM2Store((s) => s.getDueItems);
  const recordSM2Answer = useSM2Store((s) => s.recordAnswer);
  const logError = useErrorLogStore((s) => s.logError);

  const [feedbackResult, setFeedbackResult] = useState<AnswerResult | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [correctFlashTrigger, setCorrectFlashTrigger] = useState(false);
  const [shakeTrigger, setShakeTrigger] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);
  const recordSession = useSessionHistoryStore((s) => s.recordSession);

  const isComplete = isSessionActive && currentIndex >= exercises.length;

  useEffect(() => {
    const handler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (isSessionActive && !isComplete) {
        setShowExitModal(true);
        return true;
      }
      return false;
    });
    return () => handler.remove();
  }, [isSessionActive, isComplete]);

  const progressWidth = useSharedValue(0);
  useEffect(() => {
    if (exercises.length > 0) {
      progressWidth.value = withTiming((currentIndex / exercises.length) * 100, { duration: 400 });
    }
  }, [currentIndex, exercises.length]);
  const progressAnimatedStyle = useAnimatedStyle(() => ({
    width: `${progressWidth.value}%` as any,
  }));

  const startNewReview = useCallback(() => {
    resetSession();
    const dueItems = getDueItems(practiceLanguage);
    if (dueItems.length === 0) {
      router.back();
      return;
    }
    const generated = generateExercisesForReview(dueItems, practiceLanguage, uiLanguage);
    if (generated.length > 0) {
      const tenses = [...new Set(dueItems.map((i) => i.tense))];
      startSession(generated, tenses);
    }
  }, [practiceLanguage, uiLanguage, resetSession, getDueItems, startSession, router]);

  useEffect(() => {
    startNewReview();
  }, []);

  const currentExercise = exercises[currentIndex] ?? null;

  const handleSubmit = useCallback(
    (userAnswer: string) => {
      if (!currentExercise) return;

      const alts = currentExercise.type === 'transformation' ? currentExercise.alternativeAnswers : undefined;
      const result = checkAnswer(
        userAnswer,
        currentExercise.correctAnswer,
        currentExercise.explanation,
        alts,
        accentMode === 'strict'
      );

      storeAnswer(result);
      setFeedbackResult(result);
      setShowFeedback(true);

      if (result.correct) {
        setCorrectFlashTrigger((v) => !v);
      } else {
        setShakeTrigger((v) => !v);
      }
    },
    [currentExercise, storeAnswer, accentMode]
  );

  const handleFinalResult = useCallback(
    (correct: boolean) => {
      if (!currentExercise) return;
      if (currentExercise.tense) {
        const grade = correct
          ? gradeFromAnswer(true, feedbackResult?.accentWarning ?? false, feedbackResult?.nearMiss ?? false)
          : gradeFromAnswer(false, false, false);
        recordSM2Answer(practiceLanguage, currentExercise.tense, grade, currentExercise.verb || undefined);
      }
      if (!correct && feedbackResult) {
        logError(practiceLanguage, feedbackResult.userAnswer, feedbackResult.correctAnswer, currentExercise.type, undefined, currentExercise.tense, currentExercise.verb || undefined);
        const answer = feedbackResult.correctAnswer;
        if (answer && answer.split(/\s+/).length <= 3 && currentExercise.type !== 'conjugation') {
          const ctx = 'sentence' in currentExercise ? (currentExercise as any).sentence
            : 'sourceSentence' in currentExercise ? (currentExercise as any).sourceSentence : '';
          useVocabStore.getState().collectWord(practiceLanguage, answer, '', uiLanguage, ctx || '', 'error');
        }
      }
    },
    [currentExercise, feedbackResult, practiceLanguage, uiLanguage, recordSM2Answer, logError]
  );

  const handleNext = useCallback(() => {
    setShowFeedback(false);
    setFeedbackResult(null);
    nextExercise();
  }, [nextExercise]);

  const handleFinish = useCallback(() => {
    const correctCount = answers.filter((a) => a.correct).length;
    recordSession({
      lang: practiceLanguage,
      type: 'review',
      totalExercises: answers.length,
      correctAnswers: correctCount,
      accuracy: answers.length > 0 ? Math.round((correctCount / answers.length) * 100) : 0,
    });
    endSession();
    router.replace('/(tabs)');
  }, [endSession, router, answers, practiceLanguage, recordSession]);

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
          lessonTitle={t('review.title', { defaultValue: 'Review' })}
          onFinish={handleFinish}
          onContinue={startNewReview}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <CorrectFlash trigger={correctFlashTrigger} color={colors.success + '20'} />

      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => setShowExitModal(true)} style={styles.closeBtn} hitSlop={8}>
          <Ionicons name="close" size={24} color={colors.textSecondary} />
        </TouchableOpacity>
        <Text style={[typography.h3, styles.topicTitleInline, { color: colors.text }]}>
          {t('review.title', { defaultValue: 'Review' })}
        </Text>
        <View style={{ width: 32 }} />
      </View>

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
          <Text style={[typography.caption, { color: colors.textSecondary }]}>
            {currentIndex + 1} {t('exercise.of')} {exercises.length}
          </Text>
        </View>
      </View>

      <ShakeView trigger={shakeTrigger} style={styles.exerciseContainer}>
        <View key={currentExercise.id}>
          {currentExercise.type !== 'tense_recognition' && currentExercise.type !== 'choice' && currentExercise.type !== 'transformation' && (
            <View style={styles.exerciseHeader}>
              <Text style={[typography.caption, { color: colors.textSecondary, marginBottom: 10, textAlign: 'center' }]}>
                {currentExercise.type === 'conjugation' && t('exercise.conjugate')}
                {currentExercise.type === 'fill_blank' && t('exercise.fillBlank')}
                {currentExercise.type === 'translation' && t('exercise.translate')}
              </Text>
              <View style={styles.badgeRow}>
                {('pronoun' in currentExercise) && currentExercise.pronoun && PERSON_LABELS[currentExercise.pronoun] && (
                  <View style={[styles.badge, { backgroundColor: colors.primaryLight }]}>
                    <Text style={[typography.caption, { color: colors.primary, fontWeight: '700' }]}>
                      {PERSON_LABELS[currentExercise.pronoun]}
                    </Text>
                  </View>
                )}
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
            <ConjugationExerciseView exercise={currentExercise} practiceLanguage={practiceLanguage} uiLanguage={uiLanguage} onSubmit={handleSubmit} />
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
          {currentExercise.type === 'transformation' && (
            <TransformationExerciseView exercise={currentExercise} onSubmit={handleSubmit} />
          )}
        </View>
      </ShakeView>

      <FeedbackOverlay
        result={feedbackResult}
        visible={showFeedback}
        onNext={handleNext}
        exercise={currentExercise}
        practiceLanguage={practiceLanguage}
        uiLanguage={uiLanguage}
        onFinalResult={handleFinalResult}
      />

      <ExitSessionModal
        visible={showExitModal}
        onStay={() => setShowExitModal(false)}
        onLeave={() => {
          setShowExitModal(false);
          endSession();
          router.replace('/(tabs)');
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerRow: { flexDirection: 'row' as const, alignItems: 'center' as const, paddingHorizontal: 16, paddingTop: 12 },
  closeBtn: { padding: 4 },
  topicTitleInline: { flex: 1, textAlign: 'center' as const, paddingHorizontal: 8 },
  progressBar: { paddingHorizontal: 24, paddingTop: 8 },
  progressInfo: { flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', marginTop: 6 },
  progressTrack: { width: '100%', height: 6, borderRadius: 3, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 3 },
  exerciseContainer: { flex: 1, justifyContent: 'center', paddingBottom: 40 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  exerciseHeader: { alignItems: 'center', marginBottom: 16 },
  badgeRow: { flexDirection: 'row', justifyContent: 'center', gap: 8 },
  badge: { paddingHorizontal: 14, paddingVertical: 5, borderRadius: 12 },
});
