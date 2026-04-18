import React, { useState, useCallback, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme, typography } from '../../src/theme';
import { useSettingsStore } from '../../src/stores/settings-store';
import { useLevelStore } from '../../src/stores/level-store';
import { UILanguage } from '../../src/types';
import { ProgressDots } from '../../src/components/onboarding/ProgressDots';
import { getPlacementQuestions } from '../../src/data/placement';
import {
  createPlacementState,
  getNextQuestion,
  recordAnswer,
  determineFinalLevel,
  isTestComplete,
  PlacementState,
} from '../../src/engine/placement-engine';

const SCREEN_TEXTS: Record<UILanguage, {
  title: string;
  subtitle: string;
  question: string;
  of: string;
}> = {
  en: { title: 'Placement Test', subtitle: 'Answer the following questions so we can determine your level.', question: 'Question', of: 'of' },
  es: { title: 'Test de Nivel', subtitle: 'Responde las siguientes preguntas para determinar tu nivel.', question: 'Pregunta', of: 'de' },
  fr: { title: 'Test de Placement', subtitle: 'Répondez aux questions suivantes pour déterminer votre niveau.', question: 'Question', of: 'de' },
  de: { title: 'Einstufungstest', subtitle: 'Beantworte die folgenden Fragen, damit wir dein Niveau bestimmen können.', question: 'Frage', of: 'von' },
};

export default function PlacementTestScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const uiLang = useSettingsStore((s) => s.uiLanguage);
  const practiceLanguage = useSettingsStore((s) => s.practiceLanguage);
  const setOnboardingStep = useSettingsStore((s) => s.setOnboardingStep);
  const selfAssessedLevel = useLevelStore((s) => s.selfAssessedLevel);
  const completePlacementTest = useLevelStore((s) => s.completePlacementTest);
  const texts = SCREEN_TEXTS[uiLang];

  const [state, setState] = useState<PlacementState>(() =>
    createPlacementState(getPlacementQuestions(practiceLanguage), selfAssessedLevel ?? 'A1')
  );
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const currentQuestion = useMemo(() => getNextQuestion(state), [state]);
  const questionNumber = state.asked.length + 1;

  const handleSelect = useCallback((index: number) => {
    if (showFeedback || !currentQuestion) return;
    setSelectedIndex(index);
    setShowFeedback(true);

    const correct = index === currentQuestion.correctIndex;

    setTimeout(() => {
      const newState = recordAnswer(state, currentQuestion, correct);
      setState(newState);
      setSelectedIndex(null);
      setShowFeedback(false);

      if (isTestComplete(newState) || getNextQuestion(newState) === null) {
        const level = determineFinalLevel(newState);
        completePlacementTest(newState.results, level);
        setOnboardingStep('result');
        router.replace('/onboarding/result');
      }
    }, 1200);
  }, [state, currentQuestion, showFeedback]);

  if (!currentQuestion) return null;

  const progress = questionNumber / state.totalTarget;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ProgressDots total={4} current={3} />
      <View style={styles.header}>
        <Text style={[typography.h3, { color: colors.text }]}>{texts.title}</Text>
        <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 4 }]}>
          {texts.question} {questionNumber} {texts.of} {state.totalTarget}
        </Text>
        <View style={[styles.progressBar, { backgroundColor: colors.surface }]}>
          <View style={[styles.progressFill, { backgroundColor: colors.primary, width: `${progress * 100}%` }]} />
        </View>
      </View>

      <View style={styles.levelIndicator}>
        <View style={[styles.levelBadge, { backgroundColor: colors.primaryLight }]}>
          <Text style={[typography.captionBold, { color: colors.primary }]}>
            {state.currentDifficulty}
          </Text>
        </View>
      </View>

      <View style={styles.questionContainer}>
        <Text style={[typography.h3, { color: colors.text, textAlign: 'center' }]}>
          {currentQuestion.sentence}
        </Text>
      </View>

      <View style={styles.options}>
        {currentQuestion.options.map((option, index) => {
          let optionBg = colors.card;
          let optionBorder = colors.border;

          if (showFeedback && selectedIndex !== null) {
            if (index === currentQuestion.correctIndex) {
              optionBg = colors.successLight;
              optionBorder = colors.success;
            } else if (index === selectedIndex) {
              optionBg = colors.errorLight;
              optionBorder = colors.error;
            }
          }

          return (
            <TouchableOpacity
              key={index}
              style={[styles.optionCard, { backgroundColor: optionBg, borderColor: optionBorder }]}
              onPress={() => handleSelect(index)}
              activeOpacity={0.7}
              disabled={showFeedback}
            >
              <Text style={[typography.body, { color: colors.text, textAlign: 'center' }]}>
                {option}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {showFeedback && currentQuestion && (
        <View style={[styles.explanation, { backgroundColor: colors.surface }]}>
          <Text style={[typography.caption, { color: colors.textSecondary }]}>
            {currentQuestion.explanation[uiLang]}
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
  },
  header: {
    marginBottom: 16,
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
    marginTop: 12,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  levelIndicator: {
    alignItems: 'center',
    marginBottom: 16,
  },
  levelBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
  },
  questionContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 8,
    marginBottom: 16,
  },
  options: {
    gap: 12,
    paddingBottom: 16,
  },
  optionCard: {
    borderRadius: 12,
    padding: 16,
    borderWidth: 1.5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  explanation: {
    padding: 12,
    borderRadius: 10,
    marginBottom: 32,
  },
});
