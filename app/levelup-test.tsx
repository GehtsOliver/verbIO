import React, { useState, useCallback, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, SafeAreaView, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../src/theme';
import { typography } from '../src/theme/typography';
import { Button } from '../src/components/ui/Button';
import { useSettingsStore } from '../src/stores/settings-store';
import { useLevelStore } from '../src/stores/level-store';
import { checkAnswer } from '../src/engine/answer-checker';
import { ConjugationExerciseView } from '../src/components/exercise/ConjugationExercise';
import { FillBlankExerciseView } from '../src/components/exercise/FillBlankExercise';
import { TranslationExerciseView } from '../src/components/exercise/TranslationExercise';
import { TenseRecognitionExerciseView } from '../src/components/exercise/TenseRecognitionExercise';
import { ChoiceExerciseView } from '../src/components/exercise/ChoiceExercise';
import { FeedbackOverlay } from '../src/components/exercise/FeedbackOverlay';
import { AnswerResult, Exercise, CEFRLevel } from '../src/types';
import { getCurriculumForLanguage } from '../src/data/curriculum';
import { generateLevelUpTest, LEVELUP_PASS_PERCENT } from '../src/engine/levelup-test-generator';
import { tensesByLanguage } from '../src/data/tenses';
import { LEVEL_COLORS } from '../src/theme/colors';
import { Loro } from '../src/components/mascot/Lingo';
const cap = (s: string) => s.replace(/(^|[/])(\p{L})/gu, (_, sep, ch) => sep + ch.toUpperCase());

const LEVELS_ORDER: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

function LevelUpResult({
  passed,
  nextLevel,
  accuracy,
  correctCount,
  totalCount,
  onFinish,
}: {
  passed: boolean;
  nextLevel: CEFRLevel | null;
  accuracy: number;
  correctCount: number;
  totalCount: number;
  onFinish: () => void;
}) {
  const { colors } = useTheme();
  const { t } = useTranslation();

  const mascotScale = useRef(new Animated.Value(0)).current;
  const badgeScale = useRef(new Animated.Value(0)).current;
  const contentOpacity = useRef(new Animated.Value(0)).current;
  const confettiItems = useRef(
    Array.from({ length: 12 }).map(() => ({
      x: new Animated.Value(0),
      y: new Animated.Value(0),
      opacity: new Animated.Value(1),
      rotation: new Animated.Value(0),
    }))
  ).current;

  useEffect(() => {
    // Mascot entrance
    Animated.spring(mascotScale, {
      toValue: 1,
      tension: 50,
      friction: 6,
      useNativeDriver: true,
    }).start();

    // Badge entrance (delayed)
    Animated.sequence([
      Animated.delay(300),
      Animated.spring(badgeScale, {
        toValue: 1,
        tension: 80,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();

    // Content fade in
    Animated.timing(contentOpacity, {
      toValue: 1,
      duration: 600,
      delay: 500,
      useNativeDriver: true,
    }).start();

    // Confetti burst if passed
    if (passed) {
      confettiItems.forEach((item, i) => {
        const angle = (i / 12) * Math.PI * 2;
        const distance = 80 + Math.random() * 60;
        Animated.parallel([
          Animated.timing(item.x, {
            toValue: Math.cos(angle) * distance,
            duration: 800,
            delay: 200,
            useNativeDriver: true,
          }),
          Animated.timing(item.y, {
            toValue: Math.sin(angle) * distance - 40,
            duration: 800,
            delay: 200,
            useNativeDriver: true,
          }),
          Animated.timing(item.opacity, {
            toValue: 0,
            duration: 800,
            delay: 500,
            useNativeDriver: true,
          }),
          Animated.timing(item.rotation, {
            toValue: Math.random() * 4 - 2,
            duration: 800,
            delay: 200,
            useNativeDriver: true,
          }),
        ]).start();
      });
    }
  }, []);

  const CONFETTI_COLORS = [colors.xp, colors.celebration, colors.success, colors.primary, colors.accent, colors.combo];
  const levelColor = nextLevel ? LEVEL_COLORS[nextLevel] : colors.primary;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.center}>
        {/* Confetti particles */}
        {passed && confettiItems.map((item, i) => (
          <Animated.View
            key={i}
            style={{
              position: 'absolute',
              top: '35%',
              alignSelf: 'center',
              width: 10,
              height: 10,
              borderRadius: i % 2 === 0 ? 5 : 2,
              backgroundColor: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
              opacity: item.opacity,
              transform: [
                { translateX: item.x },
                { translateY: item.y },
                { rotate: item.rotation.interpolate({ inputRange: [-2, 2], outputRange: ['-180deg', '180deg'] }) },
              ],
            }}
          />
        ))}

        <Animated.View style={{ transform: [{ scale: mascotScale }] }}>
          <Loro size={100} emotion={passed ? 'celebrating' : 'motivating'} />
        </Animated.View>

        <Animated.View style={{ opacity: contentOpacity }}>
          <Text style={[typography.h1, { color: colors.text, marginTop: 16, marginBottom: 8, textAlign: 'center' }]}>
            {t('exercise.sessionComplete')}
          </Text>
        </Animated.View>

        {passed && nextLevel && (
          <Animated.View
            style={[
              styles.levelUpBadge,
              {
                backgroundColor: levelColor + '15',
                borderColor: levelColor + '40',
                transform: [{ scale: badgeScale }],
              },
            ]}
          >
            <Text style={[styles.levelUpText, { color: levelColor }]}>{nextLevel}</Text>
          </Animated.View>
        )}

        <Animated.View style={{ opacity: contentOpacity, alignItems: 'center' }}>
          <Text style={[typography.h2, { color: colors.primary, marginBottom: 8 }]}>
            {t('exercise.yourScore', { score: correctCount, total: totalCount })}
          </Text>
          <Text style={[typography.body, { color: colors.textSecondary, marginBottom: 24 }]}>
            {t('exercise.accuracy', { percent: accuracy })}
          </Text>
          <Text
            style={[
              typography.body,
              {
                color: passed ? colors.success : colors.error,
                textAlign: 'center',
                marginBottom: 32,
                paddingHorizontal: 24,
              },
            ]}
          >
            {passed
              ? t('home.levelUpPassed', { level: nextLevel })
              : t('home.levelUpFailed', { percent: LEVELUP_PASS_PERCENT, score: accuracy })}
          </Text>
          <Button
            title={passed ? t('home.levelUpContinue') : t('home.levelUpRetry')}
            onPress={onFinish}
          />
        </Animated.View>
      </View>
    </SafeAreaView>
  );
}

export default function LevelUpTestScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  const practiceLanguage = useSettingsStore((s) => s.practiceLanguage);
  const uiLanguage = useSettingsStore((s) => s.uiLanguage);
  const currentLevel = useLevelStore((s) => s.currentLevel);
  const setCurrentLevel = useLevelStore((s) => s.setCurrentLevel);

  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerResult[]>([]);
  const [feedbackResult, setFeedbackResult] = useState<AnswerResult | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [testStarted, setTestStarted] = useState(false);

  const currentLevelIdx = LEVELS_ORDER.indexOf(currentLevel);
  const nextLevel = currentLevelIdx < LEVELS_ORDER.length - 1 ? LEVELS_ORDER[currentLevelIdx + 1] : null;

  useEffect(() => {
    const curriculum = getCurriculumForLanguage(practiceLanguage);
    const levelDef = curriculum.find((l) => l.level === currentLevel);
    if (levelDef) {
      const generated = generateLevelUpTest(levelDef, practiceLanguage, uiLanguage);
      setExercises(generated);
      setTestStarted(true);
    }
  }, []);

  const currentExercise = exercises[currentIndex] ?? null;
  const isComplete = testStarted && exercises.length > 0 && currentIndex >= exercises.length;

  const handleSubmit = useCallback(
    (userAnswer: string) => {
      if (!currentExercise) return;
      const result = checkAnswer(
        userAnswer,
        currentExercise.correctAnswer,
        currentExercise.explanation
      );
      setAnswers((prev) => [...prev, result]);
      setFeedbackResult(result);
      setShowFeedback(true);
    },
    [currentExercise]
  );

  const handleNext = useCallback(() => {
    setShowFeedback(false);
    setFeedbackResult(null);
    setCurrentIndex((prev) => prev + 1);
  }, []);

  const correctCount = answers.filter((a) => a.correct).length;
  const accuracy = exercises.length > 0 ? Math.round((correctCount / exercises.length) * 100) : 0;
  const passed = accuracy >= LEVELUP_PASS_PERCENT;

  const handleFinish = useCallback(() => {
    if (passed && nextLevel) {
      setCurrentLevel(nextLevel);
    }
    router.replace('/(tabs)');
  }, [passed, nextLevel, setCurrentLevel, router]);

  if (!testStarted || exercises.length === 0) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.center}>
          <Text style={[typography.body, { color: colors.textSecondary }]}>Loading...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (isComplete) {
    return (
      <LevelUpResult
        passed={passed}
        nextLevel={nextLevel}
        accuracy={accuracy}
        correctCount={correctCount}
        totalCount={exercises.length}
        onFinish={passed ? handleFinish : () => router.replace('/(tabs)')}
      />
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[typography.h3, { color: colors.text, textAlign: 'center' }]}>
          {t('home.levelUpTitle', { level: currentLevel })}
        </Text>
        <Text style={[typography.caption, { color: colors.textSecondary, textAlign: 'center', marginTop: 4 }]}>
          {t('home.levelUpSubtitle', { level: currentLevel, percent: LEVELUP_PASS_PERCENT })}
        </Text>
      </View>

      <View style={styles.progressBar}>
        <View style={[styles.progressTrack, { backgroundColor: colors.surface }]}>
          <View
            style={[
              styles.progressFill,
              {
                backgroundColor: colors.primary,
                width: `${(currentIndex / exercises.length) * 100}%`,
              },
            ]}
          />
        </View>
        <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 4 }]}>
          {currentIndex + 1} {t('exercise.of')} {exercises.length}
        </Text>
      </View>

      <View style={styles.exerciseContainer} key={currentExercise.id}>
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
        {currentExercise.type === 'choice' && (
          <ChoiceExerciseView exercise={currentExercise} onSubmit={handleSubmit} />
        )}
      </View>

      <FeedbackOverlay result={feedbackResult} visible={showFeedback} onNext={handleNext} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 24, paddingTop: 16 },
  progressBar: { paddingHorizontal: 24, paddingTop: 12, alignItems: 'center' },
  progressTrack: { width: '100%', height: 6, borderRadius: 3, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 3 },
  exerciseContainer: { flex: 1, justifyContent: 'center', paddingBottom: 40 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  exerciseHeader: { alignItems: 'center', marginBottom: 16 },
  badgeRow: { flexDirection: 'row', justifyContent: 'center', gap: 8 },
  badge: { paddingHorizontal: 14, paddingVertical: 5, borderRadius: 12 },
  levelUpBadge: {
    marginVertical: 16,
    paddingHorizontal: 36,
    paddingVertical: 20,
    borderRadius: 20,
    borderWidth: 2,
    alignItems: 'center',
  },
  levelUpText: {
    fontSize: 48,
    fontWeight: '800',
    lineHeight: 56,
  },
});
