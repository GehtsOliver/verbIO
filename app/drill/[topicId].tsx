import React, { useState, useCallback, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, BackHandler, KeyboardAvoidingView, Platform, Animated } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../src/theme';
import { typography } from '../../src/theme/typography';
import { useExerciseStore } from '../../src/stores/exercise-store';
import { useSettingsStore } from '../../src/stores/settings-store';
import { useLessonProgressStore } from '../../src/stores/lesson-progress-store';
import { useSM2Store } from '../../src/stores/sm2-store';
import { useErrorLogStore } from '../../src/stores/error-log-store';
import { useVocabStore } from '../../src/stores/vocab-store';
import { gradeFromAnswer } from '../../src/engine/sm2';
import { checkAnswer } from '../../src/engine/answer-checker';
import { getCurriculumForLanguage } from '../../src/data/curriculum';
import { generateLessonExercises } from '../../src/engine/lesson-exercise-generator';
import { ConjugationExerciseView } from '../../src/components/exercise/ConjugationExercise';
import { FillBlankExerciseView } from '../../src/components/exercise/FillBlankExercise';
import { TranslationExerciseView } from '../../src/components/exercise/TranslationExercise';
import { TenseRecognitionExerciseView } from '../../src/components/exercise/TenseRecognitionExercise';
import { ChoiceExerciseView } from '../../src/components/exercise/ChoiceExercise';
import { TransformationExerciseView } from '../../src/components/exercise/TransformationExercise';
import { FeedbackOverlay } from '../../src/components/exercise/FeedbackOverlay';
import { SessionComplete } from '../../src/components/exercise/SessionComplete';
import { CorrectFlash } from '../../src/components/animations/CorrectFlash';
import { ShakeView } from '../../src/components/animations/ShakeView';
import { AnswerResult, LessonDefinition, Exercise } from '../../src/types';
import { tensesByLanguage } from '../../src/data/tenses';
import { getGrammarExplanation } from '../../src/data/grammar';
import { useLLMExerciseCache } from '../../src/stores/llm-exercise-cache';
import { useSeenExercisesStore } from '../../src/stores/seen-exercises-store';
import { GrammarHelpButton } from '../../src/components/exercise/GrammarHelpButton';
import { GrammarHelpOverlay } from '../../src/components/exercise/GrammarHelpOverlay';
import { ExitSessionModal } from '../../src/components/exercise/ExitSessionModal';
import { useSessionHistoryStore } from '../../src/stores/session-history-store';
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

export default function DrillScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  const { topicId, lessonIds: lessonIdsParam, label } = useLocalSearchParams<{
    topicId: string;
    lessonIds: string;
    label?: string;
  }>();
  const practiceLanguage = useSettingsStore((s) => s.practiceLanguage);
  const uiLanguage = useSettingsStore((s) => s.uiLanguage);
  const exerciseCount = useSettingsStore((s) => s.exerciseCount);
  const accentMode = useSettingsStore((s) => s.accentMode);
  const pronounFilter = useSettingsStore((s) => s.pronounFilter)[practiceLanguage];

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

  const recordLessonResult = useLessonProgressStore((s) => s.recordLessonResult);
  const recordSM2Answer = useSM2Store((s) => s.recordAnswer);
  const recordTopicAnswer = useSM2Store((s) => s.recordTopicAnswer);
  const getRepeatVerbs = useSM2Store((s) => s.getRepeatVerbs);
  const logError = useErrorLogStore((s) => s.logError);

  const drillTopicTypes = React.useMemo(() => {
    if (!lessonIdsParam) return new Set<string>();
    const ids = lessonIdsParam.split(',');
    const curriculum = getCurriculumForLanguage(practiceLanguage);
    const allLessons = curriculum.flatMap((lv) => lv.lessons);
    const types = new Set<string>();
    for (const id of ids) {
      const lesson = allLessons.find((l) => l.id === id);
      if (lesson && lesson.topicType !== 'conjugation') {
        types.add(lesson.topicType);
      }
    }
    return types;
  }, [lessonIdsParam, practiceLanguage]);

  const [feedbackResult, setFeedbackResult] = useState<AnswerResult | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [correctFlashTrigger, setCorrectFlashTrigger] = useState(false);
  const [shakeTrigger, setShakeTrigger] = useState(false);
  const [showGrammarHelp, setShowGrammarHelp] = useState(false);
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

  const grammarExplanation = topicId ? getGrammarExplanation(practiceLanguage, topicId) : null;

  const progressWidth = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (exercises.length > 0) {
      Animated.timing(progressWidth, {
        toValue: (currentIndex / exercises.length) * 100,
        duration: 400,
        useNativeDriver: false,
      }).start();
    }
  }, [currentIndex, exercises.length]);
  const progressAnimatedStyle = {
    width: progressWidth.interpolate({ inputRange: [0, 100], outputRange: ['0%', '100%'] }),
  };

  const startNewSession = useCallback(() => {
    if (!lessonIdsParam) return;
    resetSession();

    const ids = lessonIdsParam.split(',');
    const curriculum = getCurriculumForLanguage(practiceLanguage);
    const allLessons = curriculum.flatMap((lv) => lv.lessons);
    const matchedLessons = ids
      .map((id) => allLessons.find((l) => l.id === id))
      .filter((l): l is LessonDefinition => !!l);

    if (matchedLessons.length === 0) return;

    const allExercises: Exercise[] = [];
    const perLesson = Math.max(2, Math.ceil(exerciseCount / matchedLessons.length));
    for (const lesson of matchedLessons) {
      const tenses = lesson.tenses ?? [];
      const repeatVerbs = tenses.flatMap((t) => getRepeatVerbs(practiceLanguage, t));
      const uniqueRepeats = [...new Set(repeatVerbs)];
      const generated = generateLessonExercises(lesson, practiceLanguage, uiLanguage, perLesson, uniqueRepeats, pronounFilter);
      allExercises.push(...generated);
    }

    const trimmed = allExercises.sort(() => Math.random() - 0.5).slice(0, exerciseCount);

    if (trimmed.length > 0) {
      const tenses = matchedLessons.flatMap((l) => l.tenses ?? []);
      startSession(trimmed, tenses);
    }
  }, [lessonIdsParam, practiceLanguage, uiLanguage, exerciseCount, resetSession, startSession, getRepeatVerbs]);

  useEffect(() => {
    startNewSession();
  }, []);

  useEffect(() => {
    if (!lessonIdsParam) return;
    const ids = lessonIdsParam.split(',');
    const curriculum = getCurriculumForLanguage(practiceLanguage);
    const allLessons = curriculum.flatMap((lv) => lv.lessons);
    for (const id of ids) {
      const lesson = allLessons.find((l) => l.id === id);
      if (lesson?.choiceDataId && lesson.exerciseTypes.includes('choice')) {
        useLLMExerciseCache.getState().fetchBatch(practiceLanguage, lesson.topicType);
      }
    }
  }, [lessonIdsParam, practiceLanguage]);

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
      const grade = correct
        ? gradeFromAnswer(true, feedbackResult?.accentWarning ?? false, feedbackResult?.nearMiss ?? false)
        : gradeFromAnswer(false, false, false);
      if (currentExercise.tense) {
        recordSM2Answer(practiceLanguage, currentExercise.tense, grade, currentExercise.verb || undefined);
      }
      for (const tt of drillTopicTypes) {
        recordTopicAnswer(practiceLanguage, tt, grade);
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
    [currentExercise, feedbackResult, practiceLanguage, uiLanguage, recordSM2Answer, recordTopicAnswer, drillTopicTypes, logError]
  );

  const handleNext = useCallback(() => {
    setShowFeedback(false);
    setFeedbackResult(null);
    nextExercise();
  }, [nextExercise]);

  const handleFinish = useCallback(() => {
    const correctCount = answers.filter((a) => a.correct).length;
    const ids = (lessonIdsParam ?? '').split(',');
    for (const id of ids) {
      if (id) {
        recordLessonResult(practiceLanguage, id, answers.length, correctCount);
      }
    }

    const curriculum = getCurriculumForLanguage(practiceLanguage);
    const allLessons = curriculum.flatMap((lv) => lv.lessons);
    const markSeen = useSeenExercisesStore.getState().markSeen;
    for (const id of ids) {
      const lesson = allLessons.find((l) => l.id === id);
      if (lesson?.choiceDataId) {
        const choiceIds = exercises
          .filter((e) => (e.type === 'choice' || e.type === 'fill_blank') && e.id && !e.id.startsWith('choice-'))
          .map((e) => e.id);
        if (choiceIds.length > 0) {
          markSeen(practiceLanguage, lesson.topicType, choiceIds);
        }
      }
    }

    recordSession({
      lang: practiceLanguage,
      type: 'drill',
      totalExercises: answers.length,
      correctAnswers: correctCount,
      accuracy: answers.length > 0 ? Math.round((correctCount / answers.length) * 100) : 0,
      label: label ?? topicId,
    });

    endSession();
    router.replace('/(tabs)');
  }, [answers, lessonIdsParam, practiceLanguage, exercises, recordLessonResult, endSession, router, recordSession, label, topicId]);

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
          lessonTitle={label ?? topicId}
          onFinish={handleFinish}
          onContinue={startNewSession}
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
        {label && (
          <Text style={[typography.h3, styles.topicTitleInline, { color: colors.text }]} numberOfLines={1}>
            {label}
          </Text>
        )}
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
          {grammarExplanation && (
            <GrammarHelpButton onPress={() => setShowGrammarHelp(true)} />
          )}
          <Text style={[typography.caption, { color: colors.textSecondary }]}>
            {currentIndex + 1} {t('exercise.of')} {exercises.length}
          </Text>
        </View>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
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
      </KeyboardAvoidingView>

      <FeedbackOverlay
        result={feedbackResult}
        visible={showFeedback}
        onNext={handleNext}
        exercise={currentExercise}
        grammarRule={grammarExplanation?.rule[uiLanguage]}
        practiceLanguage={practiceLanguage}
        uiLanguage={uiLanguage}
        onFinalResult={handleFinalResult}
      />

      {grammarExplanation && (
        <GrammarHelpOverlay
          visible={showGrammarHelp}
          explanation={grammarExplanation}
          uiLanguage={uiLanguage}
          onClose={() => setShowGrammarHelp(false)}
        />
      )}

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
  headerRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingTop: 12 },
  closeBtn: { padding: 4 },
  topicTitleInline: { flex: 1, textAlign: 'center', paddingHorizontal: 8 },
  progressBar: { paddingHorizontal: 24, paddingTop: 8 },
  progressInfo: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 },
  progressTrack: { width: '100%', height: 6, borderRadius: 3, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 3 },
  exerciseContainer: { flex: 1, justifyContent: 'center', paddingBottom: 40 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  exerciseHeader: { alignItems: 'center', marginBottom: 16 },
  badgeRow: { flexDirection: 'row', justifyContent: 'center', gap: 8 },
  badge: { paddingHorizontal: 14, paddingVertical: 5, borderRadius: 12 },
});
