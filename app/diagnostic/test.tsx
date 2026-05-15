import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, SafeAreaView, TouchableOpacity, ActivityIndicator, BackHandler } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../src/theme';
import { typography } from '../../src/theme/typography';
import { useTranslation } from 'react-i18next';
import { useSettingsStore } from '../../src/stores/settings-store';
import { useDiagnosticStore } from '../../src/stores/diagnostic-store';
import { getDiagnosticItems } from '../../src/data/diagnostic';
import { checkAnswer } from '../../src/engine/answer-checker';
import { validateAlternativeAnswer, shouldValidateWithLLM } from '../../src/utils/llm-explainer';
import {
  createDiagnosticState,
  getNextItem,
  recordAnswer,
  isDiagnosticComplete,
  determineDiagnosticProfile,
  isPoolExhausted,
  pickSeenItems,
} from '../../src/engine/diagnostic-engine';
import { generateLLMDiagnosticBatch } from '../../src/engine/llm-diagnostic-generator';
import { DiagnosticItem, DiagnosticState, DIAGNOSTIC_AREAS, DiagnosticArea } from '../../src/types/diagnostic';
import { hapticSuccess, hapticError } from '../../src/utils/haptics';
import { playSound } from '../../src/utils/sounds';
import { Button } from '../../src/components/ui/Button';
import { ExitSessionModal } from '../../src/components/exercise/ExitSessionModal';
import { useSessionHistoryStore } from '../../src/stores/session-history-store';
import { useSeenExercisesStore } from '../../src/stores/seen-exercises-store';
import { TappableText } from '../../src/components/exercise/TappableText';

const AREA_LABELS: Record<string, Record<string, string>> = {
  indicative_tenses: { en: 'Indicative Tenses', es: 'Tiempos Indicativos', fr: 'Temps Indicatifs', de: 'Indikativ-Zeiten' },
  subjuntivo: { en: 'Subjunctive', es: 'Subjuntivo', fr: 'Subjonctif', de: 'Subjuntivo' },
  conditional_hypotheses: { en: 'Conditionals', es: 'Condicionales', fr: 'Conditionnels', de: 'Konditional' },
  mood_distinction: { en: 'Mood Choice', es: 'Elección de Modo', fr: 'Choix de Mode', de: 'Moduswahl' },
  structural_grammar: { en: 'Structure', es: 'Estructura', fr: 'Structure', de: 'Struktur' },
};

export default function DiagnosticTestScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  const { fromOnboarding } = useLocalSearchParams<{ fromOnboarding?: string }>();
  const practiceLanguage = useSettingsStore((s) => s.practiceLanguage);
  const uiLanguage = useSettingsStore((s) => s.uiLanguage);
  const accentMode = useSettingsStore((s) => s.accentMode);
  const addResult = useDiagnosticStore((s) => s.addResult);

  const [state, setState] = useState<DiagnosticState | null>(null);
  const [loading, setLoading] = useState(true);
  const [userInput, setUserInput] = useState('');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackCorrect, setFeedbackCorrect] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);
  const recordSession = useSessionHistoryStore((s) => s.recordSession);

  useEffect(() => {
    const handler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (state && !loading) {
        setShowExitModal(true);
        return true;
      }
      return false;
    });
    return () => handler.remove();
  }, [state, loading]);

  useEffect(() => {
    let cancelled = false;
    async function init() {
      const staticPool = getDiagnosticItems(practiceLanguage);
      const seenIds = new Set(useSeenExercisesStore.getState().getSeenIds(practiceLanguage, 'diagnostic'));

      if (!isPoolExhausted(staticPool, seenIds)) {
        if (!cancelled) {
          setState(createDiagnosticState(staticPool, seenIds));
          setLoading(false);
        }
        return;
      }

      const seenItems = pickSeenItems(staticPool, seenIds, 5);
      const existingSentences = staticPool
        .filter((i) => 'sentence' in i)
        .slice(0, 15)
        .map((i) => (i as any).sentence);

      const llmItems = await generateLLMDiagnosticBatch(practiceLanguage, existingSentences);
      const combinedPool = [...seenItems, ...llmItems];

      if (!cancelled) {
        setState(createDiagnosticState(combinedPool.length >= 15 ? combinedPool : staticPool));
        setLoading(false);
      }
    }
    init();
    return () => { cancelled = true; };
  }, [practiceLanguage]);

  const currentItem = useMemo(() => state ? getNextItem(state) : null, [state]);

  const areaProgress = useMemo(() => {
    if (!state) return DIAGNOSTIC_AREAS.map((a) => ({ area: a, asked: 0, locked: false, active: false }));
    return DIAGNOSTIC_AREAS.map((area) => {
      const as = state.areaState[area];
      return {
        area,
        asked: as.asked,
        locked: as.locked,
        active: currentItem?.area === area,
      };
    });
  }, [state, currentItem]);

  const advanceToNext = useCallback((itemForAnswer: DiagnosticItem, correct: boolean, answer: string) => {
    if (!state) return;
    const newState = recordAnswer(state, itemForAnswer, correct, answer);
    setState(newState);
    setUserInput('');
    setSelectedIndex(null);
    setShowFeedback(false);

    if (isDiagnosticComplete(newState) || getNextItem(newState) === null) {
      const answeredItemIds = newState.answered.map((a) => a.itemId);
      useSeenExercisesStore.getState().markSeen(practiceLanguage, 'diagnostic', answeredItemIds);

      const result = determineDiagnosticProfile(newState, practiceLanguage);
      addResult(result);

      recordSession({
        lang: practiceLanguage,
        type: 'diagnostic',
        totalExercises: newState.answered.length,
        correctAnswers: newState.answered.filter((a) => a.correct).length,
        accuracy: newState.answered.length > 0
          ? Math.round((newState.answered.filter((a) => a.correct).length / newState.answered.length) * 100)
          : 0,
      });
      router.replace({
        pathname: '/diagnostic/result',
        params: { resultId: result.id, ...(fromOnboarding === 'true' ? { fromOnboarding: 'true' } : {}) },
      } as any);
    }
  }, [state, practiceLanguage, addResult, router]);

  const handleAnswer = useCallback((correct: boolean, answer: string) => {
    if (!currentItem) return;
    setFeedbackCorrect(correct);
    setShowFeedback(true);

    if (correct) {
      hapticSuccess();
      playSound('correct');
      setTimeout(() => advanceToNext(currentItem, true, answer), 1200);
    } else {
      hapticError();
      playSound('wrong');

      if (shouldValidateWithLLM(currentItem.type) && 'correctAnswer' in currentItem) {
        const sentence = 'sentence' in currentItem ? currentItem.sentence : undefined;
        const instruction = 'instruction' in currentItem && currentItem.instruction
          ? (typeof currentItem.instruction === 'string' ? currentItem.instruction : currentItem.instruction.en)
          : undefined;
        const source = 'sourceSentence' in currentItem ? currentItem.sourceSentence : undefined;

        validateAlternativeAnswer({
          userAnswer: answer,
          expectedAnswer: currentItem.correctAnswer,
          exerciseType: currentItem.type,
          practiceLanguage,
          uiLanguage,
          sentence: sentence ?? source,
          instruction,
        }).then((validation) => {
          if (validation.accepted) {
            setFeedbackCorrect(true);
            hapticSuccess();
            playSound('correct');
            setTimeout(() => advanceToNext(currentItem, true, answer), 1200);
          } else {
            setTimeout(() => advanceToNext(currentItem, false, answer), 1200);
          }
        }).catch(() => {
          setTimeout(() => advanceToNext(currentItem, false, answer), 1200);
        });
      } else {
        setTimeout(() => advanceToNext(currentItem, false, answer), 1200);
      }
    }
  }, [state, currentItem, advanceToNext, practiceLanguage]);

  const handleSubmitFillBlank = useCallback(() => {
    if (!currentItem || currentItem.type !== 'fill_blank' || !userInput.trim()) return;
    const result = checkAnswer(
      userInput.trim(),
      currentItem.correctAnswer,
      '',
      currentItem.alternativeAnswers,
      accentMode === 'strict'
    );
    handleAnswer(result.correct, userInput.trim());
  }, [currentItem, userInput, handleAnswer, accentMode]);

  const handleSubmitTransformation = useCallback(() => {
    if (!currentItem || currentItem.type !== 'transformation' || !userInput.trim()) return;
    const result = checkAnswer(
      userInput.trim(),
      currentItem.correctAnswer,
      '',
      currentItem.alternativeAnswers,
      accentMode === 'strict'
    );
    handleAnswer(result.correct, userInput.trim());
  }, [currentItem, userInput, handleAnswer, accentMode]);

  const handleSelectOption = useCallback((index: number) => {
    if (showFeedback || !currentItem) return;
    if (currentItem.type !== 'multiple_choice' && currentItem.type !== 'error_finding') return;
    setSelectedIndex(index);
    const correct = index === currentItem.correctIndex;
    handleAnswer(correct, currentItem.options[index]);
  }, [showFeedback, currentItem, handleAnswer]);

  if (loading) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.emptyState}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={[typography.body, { color: colors.textSecondary, marginTop: 16 }]}>
            {t('diagnostic.preparing')}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!currentItem) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.emptyState}>
          <Text style={[typography.body, { color: colors.textSecondary }]}>
            {t('diagnostic.noItems')}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const areaLabel = AREA_LABELS[currentItem.area]?.[uiLanguage] ?? currentItem.area;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        {fromOnboarding !== 'true' && (
          <TouchableOpacity onPress={() => setShowExitModal(true)} style={styles.closeBtn}>
            <Ionicons name="close" size={24} color={colors.textSecondary} />
          </TouchableOpacity>
        )}
        <View style={styles.areaDotsContainer}>
          {areaProgress.map((ap) => {
            const dotColor = ap.locked
              ? colors.success
              : ap.active
                ? colors.primary
                : ap.asked > 0
                  ? colors.primary + '40'
                  : colors.border;
            const label = AREA_LABELS[ap.area]?.[uiLanguage] ?? ap.area;
            return (
              <View key={ap.area} style={styles.areaDotCol}>
                <View style={[
                  styles.areaDot,
                  { backgroundColor: dotColor },
                  ap.active && styles.areaDotActive,
                ]}>
                  {ap.locked && (
                    <Ionicons name="checkmark" size={10} color="#fff" />
                  )}
                </View>
                <Text style={[
                  styles.areaDotLabel,
                  { color: ap.active ? colors.primary : ap.locked ? colors.success : colors.textMuted },
                  ap.active && { fontWeight: '700' },
                ]} numberOfLines={1}>
                  {label}
                </Text>
              </View>
            );
          })}
        </View>
      </View>

      <View style={[styles.currentAreaRow, { borderBottomColor: colors.border }]}>
        <View style={[styles.areaBadge, { backgroundColor: colors.primaryLight }]}>
          <Text style={[typography.caption, { color: colors.primary, fontWeight: '600' }]}>
            {areaLabel}
          </Text>
        </View>
      </View>

      <View style={styles.body}>
        {currentItem.type === 'fill_blank' && (
          <View style={styles.exerciseContent}>
            <Text style={[typography.body, { color: colors.textSecondary, marginBottom: 8 }]}>
              {t('exercise.fillBlank')}
            </Text>
            <TappableText
              text={currentItem.sentence}
              sentence={currentItem.sentence}
              practiceLanguage={practiceLanguage}
              uiLanguage={uiLanguage}
              style={[typography.h3, { color: colors.text, lineHeight: 30, marginBottom: 20 }]}
            />
            {currentItem.hint && (
              <Text style={[typography.caption, { color: colors.textMuted, marginBottom: 12 }]}>
                {typeof currentItem.hint === 'string' ? currentItem.hint : (currentItem.hint[uiLanguage] ?? currentItem.hint.en ?? Object.values(currentItem.hint)[0])}
              </Text>
            )}
            <TextInput
              style={[styles.textInput, { color: colors.text, borderColor: colors.border, backgroundColor: colors.card }]}
              value={userInput}
              onChangeText={setUserInput}
              placeholder={t('exercise.typeAnswer')}
              placeholderTextColor={colors.textMuted}
              autoCapitalize="none"
              autoCorrect={false}
              editable={!showFeedback}
              onSubmitEditing={handleSubmitFillBlank}
            />
            {showFeedback && (
              <View style={[styles.feedbackBanner, { backgroundColor: feedbackCorrect ? colors.success + '15' : colors.error + '15' }]}>
                <Ionicons name={feedbackCorrect ? 'checkmark-circle' : 'close-circle'} size={20} color={feedbackCorrect ? colors.success : colors.error} />
                <Text style={[typography.bodyBold, { color: feedbackCorrect ? colors.success : colors.error, marginLeft: 8 }]}>
                  {feedbackCorrect ? t('common.correct') : currentItem.correctAnswer}
                </Text>
              </View>
            )}
            {!showFeedback && (
              <Button
                title={t('exercise.check')}
                onPress={handleSubmitFillBlank}
                style={{ marginTop: 16, width: '100%' }}
                disabled={!userInput.trim()}
              />
            )}
          </View>
        )}

        {currentItem.type === 'transformation' && (
          <View style={styles.exerciseContent}>
            <Text style={[typography.body, { color: colors.textSecondary, marginBottom: 8 }]}>
              {currentItem.instruction[uiLanguage]}
            </Text>
            <View style={[styles.sourceCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <TappableText
                text={currentItem.sourceSentence}
                sentence={currentItem.sourceSentence}
                practiceLanguage={practiceLanguage}
                uiLanguage={uiLanguage}
                style={[typography.h3, { color: colors.text }]}
              />
            </View>
            <TextInput
              style={[styles.textInput, { color: colors.text, borderColor: colors.border, backgroundColor: colors.card }]}
              value={userInput}
              onChangeText={setUserInput}
              placeholder={t('exercise.typeAnswer')}
              placeholderTextColor={colors.textMuted}
              autoCapitalize="none"
              autoCorrect={false}
              editable={!showFeedback}
              onSubmitEditing={handleSubmitTransformation}
            />
            {showFeedback && (
              <View style={[styles.feedbackBanner, { backgroundColor: feedbackCorrect ? colors.success + '15' : colors.error + '15' }]}>
                <Ionicons name={feedbackCorrect ? 'checkmark-circle' : 'close-circle'} size={20} color={feedbackCorrect ? colors.success : colors.error} />
                <Text style={[typography.bodyBold, { color: feedbackCorrect ? colors.success : colors.error, marginLeft: 8 }]}>
                  {feedbackCorrect ? t('common.correct') : currentItem.correctAnswer}
                </Text>
              </View>
            )}
            {!showFeedback && (
              <Button
                title={t('exercise.check')}
                onPress={handleSubmitTransformation}
                style={{ marginTop: 16, width: '100%' }}
                disabled={!userInput.trim()}
              />
            )}
          </View>
        )}

        {(currentItem.type === 'multiple_choice' || currentItem.type === 'error_finding') && (
          <View style={styles.exerciseContent}>
            <Text style={[typography.body, { color: colors.textSecondary, marginBottom: 8 }]}>
              {currentItem.type === 'error_finding'
                ? t('diagnostic.findError')
                : t('exercise.chooseCorrect')}
            </Text>
            <TappableText
              text={currentItem.sentence}
              sentence={currentItem.sentence}
              practiceLanguage={practiceLanguage}
              uiLanguage={uiLanguage}
              style={[typography.h3, { color: colors.text, lineHeight: 30, marginBottom: 20 }]}
            />
            <View style={styles.optionsContainer}>
              {currentItem.options.map((option, i) => {
                const isSelected = selectedIndex === i;
                const isCorrect = i === currentItem.correctIndex;
                let optionBg = colors.card;
                let optionBorder = colors.border;
                let optionTextColor = colors.text;

                if (showFeedback) {
                  if (isCorrect) {
                    optionBg = colors.success + '15';
                    optionBorder = colors.success;
                    optionTextColor = colors.success;
                  } else if (isSelected && !isCorrect) {
                    optionBg = colors.error + '15';
                    optionBorder = colors.error;
                    optionTextColor = colors.error;
                  }
                }

                return (
                  <TouchableOpacity
                    key={i}
                    style={[styles.optionButton, { backgroundColor: optionBg, borderColor: optionBorder }]}
                    onPress={() => handleSelectOption(i)}
                    disabled={showFeedback}
                    activeOpacity={0.7}
                  >
                    <Text style={[typography.body, { color: optionTextColor, fontWeight: isSelected ? '700' : '400' }]}>
                      {option}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        )}
      </View>

      <ExitSessionModal
        visible={showExitModal}
        onStay={() => setShowExitModal(false)}
        onLeave={() => {
          setShowExitModal(false);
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
  header: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  closeBtn: {
    padding: 4,
    marginTop: 2,
  },
  areaDotsContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 4,
  },
  areaDotCol: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  areaDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  areaDotActive: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },
  areaDotLabel: {
    fontSize: 9,
    textAlign: 'center',
  },
  currentAreaRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingBottom: 8,
    marginHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    marginBottom: 4,
  },
  areaBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  body: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    maxWidth: 560,
    alignSelf: 'center',
    width: '100%',
  },
  exerciseContent: {
    width: '100%',
  },
  textInput: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    marginTop: 8,
  },
  sourceCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 16,
  },
  optionsContainer: {
    gap: 10,
  },
  optionButton: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1.5,
  },
  feedbackBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 10,
    marginTop: 12,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
