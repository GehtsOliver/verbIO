import React, { useState, useCallback, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { hapticLight, hapticWarning, hapticError } from '../../src/utils/haptics';
import { useTheme } from '../../src/theme';
import { typography } from '../../src/theme/typography';
import { Button } from '../../src/components/ui/Button';
import { useSpeedDrillStore, INITIAL_TIME } from '../../src/stores/speed-drill-store';
import { useProgressStore } from '../../src/stores/progress-store';
import { useSettingsStore } from '../../src/stores/settings-store';
import { SpeedDrillView } from '../../src/components/speed-drill/SpeedDrillView';
import { TimerBar } from '../../src/components/speed-drill/TimerBar';
import { compareAnswers } from '../../src/utils/normalize-accent';
import { Ionicons } from '@expo/vector-icons';

const TICK_INTERVAL = 50; // ms

export default function SpeedDrillExerciseScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  const practiceLanguage = useSettingsStore((s) => s.practiceLanguage);

  const {
    challenges,
    currentIndex,
    score,
    timeRemaining,
    isSessionActive,
    isGameOver,
    recordAnswer,
    nextChallenge,
    tickTime,
    endSession,
  } = useSpeedDrillStore();

  const { recordSpeedDrillAnswer, completeSpeedDrillSession } = useProgressStore();

  const [lastCorrect, setLastCorrect] = useState<boolean | null>(null);
  const lastTickRef = useRef<number>(Date.now());

  const currentChallenge = challenges[currentIndex] ?? null;
  const outOfChallenges = currentIndex >= challenges.length;

  // Timer tick
  useEffect(() => {
    if (!isSessionActive || isGameOver || outOfChallenges) return;

    lastTickRef.current = Date.now();

    const interval = setInterval(() => {
      const now = Date.now();
      const elapsed = now - lastTickRef.current;
      lastTickRef.current = now;
      tickTime(elapsed);
    }, TICK_INTERVAL);

    return () => clearInterval(interval);
  }, [isSessionActive, isGameOver, outOfChallenges, tickTime]);

  // Game over haptics
  useEffect(() => {
    if (isGameOver) {
      hapticError();
    }
  }, [isGameOver]);

  const handleSubmit = useCallback(
    (userAnswer: string) => {
      if (!currentChallenge) return;

      const { correct, accentWarning } = compareAnswers(userAnswer, currentChallenge.correctAnswer);

      recordAnswer({
        correct: correct || accentWarning,
        accentWarning,
        userAnswer: userAnswer.trim(),
        correctAnswer: currentChallenge.correctAnswer,
        timeBonus: correct || accentWarning ? 2000 : -3000,
      });

      recordSpeedDrillAnswer(practiceLanguage, correct || accentWarning);
      setLastCorrect(correct || accentWarning);

      if (correct || accentWarning) {
        hapticLight();
      } else {
        hapticWarning();
      }

      // Brief flash then next
      setTimeout(() => {
        setLastCorrect(null);
        nextChallenge();
      }, 300);
    },
    [currentChallenge, recordAnswer, recordSpeedDrillAnswer, practiceLanguage, nextChallenge]
  );

  const handleFinish = useCallback(() => {
    completeSpeedDrillSession(practiceLanguage, score);
    endSession();
    router.replace('/(tabs)');
  }, [completeSpeedDrillSession, score, endSession, router, practiceLanguage]);

  if (!isSessionActive || challenges.length === 0) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.center}>
          <Text style={[typography.body, { color: colors.textSecondary }]}>No active session</Text>
          <Button title={t('exercise.backToHome')} onPress={() => router.replace('/(tabs)')} style={{ marginTop: 16 }} />
        </View>
      </SafeAreaView>
    );
  }

  // Game Over or out of challenges
  if (isGameOver || outOfChallenges) {
    const highScore = useProgressStore.getState().byLanguage[practiceLanguage]?.modeC?.highScore ?? 0;
    const isNewHigh = score > highScore;

    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.center}>
          <Ionicons
            name={isGameOver ? 'timer-outline' : 'trophy'}
            size={64}
            color={isGameOver ? colors.error : colors.warning}
          />
          <Text style={[typography.h1, { color: colors.text, marginTop: 16, marginBottom: 12 }]}>
            {isGameOver ? t('modeC.timeUp') : t('exercise.sessionComplete')}
          </Text>
          <Text style={[typography.h2, { color: colors.primary, marginBottom: 8 }]}>
            {t('modeC.finalScore', { score })}
          </Text>
          {isNewHigh && (
            <Text style={[typography.bodyBold, { color: colors.warning, marginBottom: 8 }]}>
              {t('modeC.newHighScore')}
            </Text>
          )}
          <Text style={[typography.body, { color: colors.textSecondary, marginBottom: 4 }]}>
            {t('modeC.highScore', { score: Math.max(score, highScore) })}
          </Text>
          <Button title={t('exercise.backToHome')} onPress={handleFinish} style={{ marginTop: 24 }} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header: timer + score */}
      <View style={styles.header}>
        <TimerBar timeRemaining={timeRemaining} maxTime={INITIAL_TIME} />
        <View style={styles.headerRow}>
          <Text style={[typography.caption, { color: colors.textSecondary }]}>
            {Math.ceil(timeRemaining / 1000)}s
          </Text>
          <View style={styles.scoreContainer}>
            <Ionicons name="flash" size={18} color={colors.warning} />
            <Text style={[typography.h3, { color: colors.text, marginLeft: 4 }]}>
              {score}
            </Text>
          </View>
        </View>
      </View>

      {/* Flash feedback */}
      {lastCorrect !== null && (
        <View
          style={[
            styles.flashFeedback,
            { backgroundColor: lastCorrect ? colors.successLight : colors.errorLight },
          ]}
        >
          <Ionicons
            name={lastCorrect ? 'checkmark-circle' : 'close-circle'}
            size={20}
            color={lastCorrect ? colors.success : colors.error}
          />
        </View>
      )}

      {/* Challenge */}
      <View style={styles.exerciseContainer} key={currentChallenge.id}>
        <SpeedDrillView challenge={currentChallenge} onSubmit={handleSubmit} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 24, paddingTop: 16 },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  scoreContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flashFeedback: {
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 16,
    marginTop: 8,
  },
  exerciseContainer: { flex: 1, justifyContent: 'center', paddingBottom: 40 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
});
