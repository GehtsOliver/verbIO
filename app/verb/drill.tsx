import React, { useState, useCallback, useEffect, useMemo, useRef } from 'react';
import { View, Text, ScrollView, StyleSheet, SafeAreaView, TouchableOpacity, Animated } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../src/theme';
import { typography } from '../../src/theme/typography';
import { useExerciseStore } from '../../src/stores/exercise-store';
import { useSettingsStore } from '../../src/stores/settings-store';
import { useSM2Store } from '../../src/stores/sm2-store';
import { useErrorLogStore } from '../../src/stores/error-log-store';
import { gradeFromAnswer } from '../../src/engine/sm2';
import { checkAnswer } from '../../src/engine/answer-checker';
import { generateExercises } from '../../src/engine/exercise-generator';
import { getVerbsForLanguage } from '../../src/data/verbs';
import { tensesByLanguage } from '../../src/data/tenses';
import { ConjugationExerciseView } from '../../src/components/exercise/ConjugationExercise';
import { TranslationExerciseView } from '../../src/components/exercise/TranslationExercise';
import { TenseRecognitionExerciseView } from '../../src/components/exercise/TenseRecognitionExercise';
import { FeedbackOverlay } from '../../src/components/exercise/FeedbackOverlay';
import { SessionComplete } from '../../src/components/exercise/SessionComplete';
import { CorrectFlash } from '../../src/components/animations/CorrectFlash';
import { ShakeView } from '../../src/components/animations/ShakeView';
import { AnswerResult, Tense, TenseDefinition } from '../../src/types';

const cap = (s: string) => s.replace(/(^|[/])(\p{L})/gu, (_, sep, ch) => sep + ch.toUpperCase());

type Phase = 'select' | 'drill';

export default function VerbDrillScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  const { infinitives: infinitivesParam, mode } = useLocalSearchParams<{
    infinitives: string;
    mode?: string;
  }>();

  const practiceLanguage = useSettingsStore((s) => s.practiceLanguage);
  const uiLanguage = useSettingsStore((s) => s.uiLanguage);
  const accentMode = useSettingsStore((s) => s.accentMode);
  const verbExerciseCount = useSettingsStore((s) => s.verbExerciseCount);
  const pronounFilter = useSettingsStore((s) => s.pronounFilter)[practiceLanguage] ?? [];
  const setPronounFilter = useSettingsStore((s) => s.setPronounFilter);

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

  const recordSM2Answer = useSM2Store((s) => s.recordAnswer);
  const logError = useErrorLogStore((s) => s.logError);

  const infinitives = useMemo(
    () => (infinitivesParam ?? '').split(',').filter(Boolean),
    [infinitivesParam]
  );

  const verbs = useMemo(() => {
    const all = getVerbsForLanguage(practiceLanguage);
    return all.filter((v) => infinitives.includes(v.infinitive));
  }, [practiceLanguage, infinitives]);

  const tenseDefinitions = useMemo(
    () => tensesByLanguage[practiceLanguage],
    [practiceLanguage]
  );

  const availableTenses = useMemo(() => {
    return tenseDefinitions.filter((td) =>
      verbs.some((v) => v.conjugations[td.id])
    );
  }, [verbs, tenseDefinitions]);

  const allPronouns = useMemo(() => {
    const allTenseDefs = tensesByLanguage[practiceLanguage];
    const pronounSet = new Set<string>();
    for (const td of allTenseDefs) {
      for (const p of td.pronouns) pronounSet.add(p);
    }
    return [...pronounSet];
  }, [practiceLanguage]);

  const togglePronoun = (pronoun: string) => {
    const current = new Set(pronounFilter);
    if (current.has(pronoun)) current.delete(pronoun);
    else current.add(pronoun);
    setPronounFilter(practiceLanguage, [...current]);
  };

  const clearPronounFilter = () => {
    setPronounFilter(practiceLanguage, []);
  };

  const [phase, setPhase] = useState<Phase>(mode === 'problem' ? 'select' : 'select');
  const [selectedTenses, setSelectedTenses] = useState<Set<string>>(new Set());
  const [feedbackResult, setFeedbackResult] = useState<AnswerResult | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [correctFlashTrigger, setCorrectFlashTrigger] = useState(false);
  const [shakeTrigger, setShakeTrigger] = useState(false);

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

  const toggleTense = (tenseId: string) => {
    setSelectedTenses((prev) => {
      const next = new Set(prev);
      if (next.has(tenseId)) next.delete(tenseId);
      else next.add(tenseId);
      return next;
    });
  };

  const selectAll = () => {
    setSelectedTenses(new Set(availableTenses.map((td) => td.id)));
  };

  const selectNone = () => {
    setSelectedTenses(new Set());
  };

  const startDrill = () => {
    if (selectedTenses.size === 0) return;
    resetSession();
    const tenses = [...selectedTenses] as Tense[];
    const generated = generateExercises(
      practiceLanguage,
      uiLanguage,
      tenses,
      verbExerciseCount,
      { infinitives },
      undefined,
      pronounFilter.length > 0 ? pronounFilter : undefined,
    );
    if (generated.length > 0) {
      startSession(generated, tenses);
      setPhase('drill');
    }
  };

  const handleSubmit = useCallback(
    (userAnswer: string) => {
      const currentExercise = exercises[currentIndex];
      if (!currentExercise) return;

      const result = checkAnswer(
        userAnswer,
        currentExercise.correctAnswer,
        currentExercise.explanation,
        undefined,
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
    [exercises, currentIndex, storeAnswer, accentMode]
  );

  const handleFinalResult = useCallback(
    (correct: boolean) => {
      const currentExercise = exercises[currentIndex];
      if (!currentExercise) return;
      if (currentExercise.tense) {
        const grade = correct
          ? gradeFromAnswer(true, feedbackResult?.accentWarning ?? false, feedbackResult?.nearMiss ?? false)
          : gradeFromAnswer(false, false, false);
        recordSM2Answer(practiceLanguage, currentExercise.tense, grade, currentExercise.verb || undefined);
      }
      if (!correct && feedbackResult) {
        logError(practiceLanguage, feedbackResult.userAnswer, feedbackResult.correctAnswer, currentExercise.type, undefined, currentExercise.tense, currentExercise.verb || undefined);
      }
    },
    [exercises, currentIndex, feedbackResult, practiceLanguage, recordSM2Answer, logError]
  );

  const handleNext = useCallback(() => {
    setShowFeedback(false);
    setFeedbackResult(null);
    nextExercise();
  }, [nextExercise]);

  const handleFinish = useCallback(() => {
    endSession();
    router.back();
  }, [endSession, router]);

  // Tense selection phase
  if (phase === 'select') {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.selectHeader}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </TouchableOpacity>
          <View style={styles.selectHeaderCenter}>
            <Text style={[styles.selectTitle, { color: colors.text }]}>
              {infinitives.length === 1 ? infinitives[0] : `${infinitives.length} verbs`}
            </Text>
            <Text style={[styles.selectSubtitle, { color: colors.textSecondary }]}>
              {t('verb.selectTenses')}
            </Text>
          </View>
        </View>

        <ScrollView style={styles.selectScroll} showsVerticalScrollIndicator={false}>
          <View style={styles.selectContent}>
            <View style={styles.shortcuts}>
              <TouchableOpacity
                style={[styles.shortcutButton, { backgroundColor: colors.card, borderColor: colors.border }]}
                onPress={selectAll}
              >
                <Text style={[styles.shortcutText, { color: colors.primary }]}>{t('verb.allTenses')}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.shortcutButton, { backgroundColor: colors.card, borderColor: colors.border }]}
                onPress={selectNone}
              >
                <Text style={[styles.shortcutText, { color: colors.textSecondary }]}>{t('verb.noTenses')}</Text>
              </TouchableOpacity>
            </View>

            <View style={[styles.tenseList, { backgroundColor: colors.card, borderColor: colors.border }]}>
              {availableTenses.map((td, idx) => (
                <TouchableOpacity
                  key={td.id}
                  style={[
                    styles.tenseRow,
                    idx < availableTenses.length - 1 && { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border },
                  ]}
                  onPress={() => toggleTense(td.id)}
                  activeOpacity={0.7}
                >
                  <Ionicons
                    name={selectedTenses.has(td.id) ? 'checkbox' : 'square-outline'}
                    size={22}
                    color={selectedTenses.has(td.id) ? colors.primary : colors.textMuted}
                  />
                  <Text style={[styles.tenseLabel, { color: colors.text }]}>
                    {td.label[uiLanguage]}{td.literary ? ' [Lit.]' : ''}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>
              {t('verb.filterPersons')}
            </Text>
            <View style={styles.pronounRow}>
              <TouchableOpacity
                style={[
                  styles.pronounChip,
                  {
                    backgroundColor: pronounFilter.length === 0 ? colors.primary : colors.card,
                    borderColor: pronounFilter.length === 0 ? colors.primary : colors.border,
                  },
                ]}
                onPress={clearPronounFilter}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.pronounChipText,
                    { color: pronounFilter.length === 0 ? '#fff' : colors.textSecondary },
                  ]}
                >
                  {t('verb.allPersons')}
                </Text>
              </TouchableOpacity>
              {allPronouns.map((p) => {
                const active = pronounFilter.includes(p);
                return (
                  <TouchableOpacity
                    key={p}
                    style={[
                      styles.pronounChip,
                      {
                        backgroundColor: active ? colors.primary : colors.card,
                        borderColor: active ? colors.primary : colors.border,
                      },
                    ]}
                    onPress={() => togglePronoun(p)}
                    activeOpacity={0.7}
                  >
                    <Text
                      style={[
                        styles.pronounChipText,
                        { color: active ? '#fff' : colors.text },
                      ]}
                    >
                      {p}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <View style={styles.bottomPadding} />
          </View>
        </ScrollView>

        <View style={styles.startWrapper}>
          <TouchableOpacity
            style={[
              styles.startButton,
              { backgroundColor: selectedTenses.size > 0 ? colors.primary : colors.surface },
            ]}
            onPress={startDrill}
            disabled={selectedTenses.size === 0}
            activeOpacity={0.8}
          >
            <Ionicons name="play" size={20} color={selectedTenses.size > 0 ? '#fff' : colors.textMuted} />
            <Text
              style={[
                styles.startButtonText,
                { color: selectedTenses.size > 0 ? '#fff' : colors.textMuted },
              ]}
            >
              {t('verb.startDrill')} ({t('verb.tenseCount', { count: selectedTenses.size })})
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // Drill phase
  const currentExercise = exercises[currentIndex] ?? null;
  const isComplete = isSessionActive && currentIndex >= exercises.length;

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
    const title = infinitives.length === 1 ? infinitives[0] : `${infinitives.length} verbs`;
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <SessionComplete
          correctCount={correctCount}
          totalCount={exercises.length}
          lessonTitle={title}
          onFinish={handleFinish}
          onContinue={startDrill}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <CorrectFlash trigger={correctFlashTrigger} color={colors.success + '20'} />

      <View style={styles.progressBar}>
        <View style={[styles.progressTrack, { backgroundColor: colors.surface }]}>
          <Animated.View
            style={[styles.progressFill, { backgroundColor: colors.primary }, progressAnimatedStyle]}
          />
        </View>
        <View style={styles.progressInfo}>
          <TouchableOpacity onPress={() => { endSession(); router.back(); }} style={styles.closeButton}>
            <Ionicons name="close" size={22} color={colors.textSecondary} />
          </TouchableOpacity>
          <Text style={[typography.caption, { color: colors.textSecondary }]}>
            {currentIndex + 1} / {exercises.length}
          </Text>
        </View>
      </View>

      <ShakeView trigger={shakeTrigger} style={styles.exerciseContainer}>
        <View key={currentExercise.id}>
          {currentExercise.type !== 'tense_recognition' && (
            <View style={styles.exerciseHeader}>
              <Text style={[typography.caption, { color: colors.textSecondary, marginBottom: 10, textAlign: 'center' }]}>
                {currentExercise.type === 'conjugation' && t('exercise.conjugate')}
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
                      {tenseDefinitions.find((td) => td.id === currentExercise.tense)?.label[practiceLanguage] ?? currentExercise.tense}
                    </Text>
                  </View>
                )}
              </View>
            </View>
          )}
          {currentExercise.type === 'conjugation' && (
            <ConjugationExerciseView exercise={currentExercise as any} practiceLanguage={practiceLanguage} uiLanguage={uiLanguage} onSubmit={handleSubmit} />
          )}
          {currentExercise.type === 'translation' && (
            <TranslationExerciseView exercise={currentExercise as any} onSubmit={handleSubmit} />
          )}
          {currentExercise.type === 'tense_recognition' && (
            <TenseRecognitionExerciseView exercise={currentExercise as any} onSubmit={handleSubmit} />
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
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  backButton: {
    padding: 4,
  },
  selectHeaderCenter: {
    flex: 1,
  },
  selectTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  selectSubtitle: {
    fontSize: 13,
    marginTop: 2,
  },
  selectScroll: {
    flex: 1,
  },
  selectContent: {
    maxWidth: 640,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 16,
  },
  shortcuts: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  shortcutButton: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
  },
  shortcutText: {
    fontSize: 13,
    fontWeight: '600',
  },
  tenseList: {
    borderRadius: 14,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: 20,
  },
  tenseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    gap: 12,
  },
  tenseLabel: {
    fontSize: 15,
    fontWeight: '500',
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  pronounRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  pronounChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
  },
  pronounChipText: {
    fontSize: 14,
    fontWeight: '600',
  },
  bottomPadding: {
    height: 100,
  },
  startWrapper: {
    position: 'absolute',
    bottom: 32,
    left: 16,
    right: 16,
    alignItems: 'center',
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
    paddingVertical: 16,
    borderRadius: 28,
    gap: 8,
    maxWidth: 640,
    width: '100%',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  startButtonText: {
    fontSize: 16,
    fontWeight: '700',
  },
  progressBar: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 4,
  },
  progressTrack: {
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  progressInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  closeButton: {
    padding: 4,
  },
  exerciseContainer: {
    flex: 1,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  exerciseHeader: { alignItems: 'center', marginBottom: 16 },
  badgeRow: { flexDirection: 'row', justifyContent: 'center', gap: 8 },
  badge: { paddingHorizontal: 14, paddingVertical: 5, borderRadius: 12 },
});
