import React, { useState, useCallback, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, BackHandler, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../src/theme';
import { typography } from '../../src/theme/typography';
import { Button } from '../../src/components/ui/Button';
import { useSettingsStore } from '../../src/stores/settings-store';
import { useSM2Store } from '../../src/stores/sm2-store';
import { useErrorLogStore } from '../../src/stores/error-log-store';
import { gradeFromAnswer } from '../../src/engine/sm2';
import { generateSpeedDrillChallenges } from '../../src/engine/speed-drill-generator';
import { SpeedDrillView } from '../../src/components/speed-drill/SpeedDrillView';
import { TimerBar } from '../../src/components/speed-drill/TimerBar';
import { CorrectFlash } from '../../src/components/animations/CorrectFlash';
import { ShakeView } from '../../src/components/animations/ShakeView';
import { hapticSuccess, hapticError } from '../../src/utils/haptics';
import { playSound } from '../../src/utils/sounds';
import { compareAnswers } from '../../src/utils/normalize-accent';
import { SpeedDrillChallenge, Tense, LessonDefinition } from '../../src/types';
import { getCurriculumForLanguage } from '../../src/data/curriculum';
import { Ionicons } from '@expo/vector-icons';
import { ExitSessionModal } from '../../src/components/exercise/ExitSessionModal';
import { useSessionHistoryStore } from '../../src/stores/session-history-store';

const INITIAL_TIME = 60000;
const TIME_BONUS = 3000;
const TIME_PENALTY = 2000;

export default function SprintScreen() {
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
  const accentMode = useSettingsStore((s) => s.accentMode);
  const pronounFilter = useSettingsStore((s) => s.pronounFilter)[practiceLanguage];
  const recordSM2Answer = useSM2Store((s) => s.recordAnswer);
  const logError = useErrorLogStore((s) => s.logError);

  const [challenges, setChallenges] = useState<SpeedDrillChallenge[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(INITIAL_TIME);
  const [isActive, setIsActive] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [totalAnswered, setTotalAnswered] = useState(0);
  const [correctFlashTrigger, setCorrectFlashTrigger] = useState(false);
  const [shakeTrigger, setShakeTrigger] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);
  const recordSession = useSessionHistoryStore((s) => s.recordSession);

  useEffect(() => {
    const handler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (isActive && !isGameOver) {
        setShowExitModal(true);
        return true;
      }
      return false;
    });
    return () => handler.remove();
  }, [isActive, isGameOver]);

  const timeRef = useRef(timeRemaining);
  timeRef.current = timeRemaining;
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!lessonIdsParam) return;
    const ids = lessonIdsParam.split(',');
    const curriculum = getCurriculumForLanguage(practiceLanguage);
    const allLessons = curriculum.flatMap((lv) => lv.lessons);
    const matchedLessons = ids
      .map((id) => allLessons.find((l) => l.id === id))
      .filter((l): l is LessonDefinition => !!l);

    const tenses = matchedLessons.flatMap((l) => l.tenses ?? []);
    const uniqueTenses = [...new Set(tenses)] as Tense[];

    if (uniqueTenses.length > 0) {
      const generated = generateSpeedDrillChallenges(practiceLanguage, uiLanguage, uniqueTenses, 50, pronounFilter);
      setChallenges(generated);
      setIsActive(true);
    }
  }, []);

  useEffect(() => {
    if (isActive && !isGameOver) {
      timerRef.current = setInterval(() => {
        setTimeRemaining((prev) => {
          const next = prev - 100;
          if (next <= 0) {
            setIsGameOver(true);
            return 0;
          }
          return next;
        });
      }, 100);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, isGameOver]);

  const currentChallenge = challenges[currentIndex] ?? null;

  const handleSubmit = useCallback(
    (userAnswer: string) => {
      if (!currentChallenge || isGameOver) return;

      const { correct, accentWarning, nearMiss } = compareAnswers(userAnswer, currentChallenge.correctAnswer, accentMode === 'strict');

      setTotalAnswered((v) => v + 1);

      if (correct) {
        setScore((v) => v + 1);
        setTimeRemaining((v) => v + TIME_BONUS);
        setCorrectFlashTrigger((v) => !v);
        hapticSuccess();
        playSound('correct');
      } else {
        setTimeRemaining((v) => Math.max(0, v - TIME_PENALTY));
        setShakeTrigger((v) => !v);
        hapticError();
        playSound('wrong');
      }

      if (currentChallenge.tense) {
        const grade = gradeFromAnswer(correct, accentWarning, nearMiss);
        recordSM2Answer(practiceLanguage, currentChallenge.tense, grade, currentChallenge.verb || undefined);
      }

      if (!correct) {
        logError(practiceLanguage, userAnswer.trim(), currentChallenge.correctAnswer, 'speed_drill', undefined, currentChallenge.tense, currentChallenge.verb || undefined);
      }

      if (currentIndex + 1 >= challenges.length) {
        setIsGameOver(true);
      } else {
        setCurrentIndex((v) => v + 1);
      }
    },
    [currentChallenge, isGameOver, currentIndex, challenges.length, practiceLanguage, recordSM2Answer, logError]
  );

  const handleFinish = useCallback(() => {
    recordSession({
      lang: practiceLanguage,
      type: 'sprint',
      totalExercises: totalAnswered,
      correctAnswers: score,
      accuracy: totalAnswered > 0 ? Math.round((score / totalAnswered) * 100) : 0,
      label: label ?? topicId,
    });
    router.replace('/(tabs)');
  }, [router, recordSession, practiceLanguage, totalAnswered, score, label, topicId]);

  if (!isActive || challenges.length === 0) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.center}>
          <Text style={[typography.body, { color: colors.textSecondary }]}>Loading...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (isGameOver) {
    const accuracy = totalAnswered > 0 ? Math.round((score / totalAnswered) * 100) : 0;
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.center}>
          <Ionicons name="flash" size={64} color={colors.primary} />
          <Text style={[typography.h1, { color: colors.text, marginTop: 16 }]}>
            {t('sprint.gameOver', { defaultValue: 'Sprint Complete!' })}
          </Text>
          <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 8 }]}>
            {label ?? topicId}
          </Text>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={[typography.h2, { color: colors.success }]}>{score}</Text>
              <Text style={[typography.caption, { color: colors.textSecondary }]}>
                {t('sprint.correct', { defaultValue: 'Correct' })}
              </Text>
            </View>
            <View style={styles.statBox}>
              <Text style={[typography.h2, { color: colors.text }]}>{totalAnswered}</Text>
              <Text style={[typography.caption, { color: colors.textSecondary }]}>
                {t('sprint.total', { defaultValue: 'Total' })}
              </Text>
            </View>
            <View style={styles.statBox}>
              <Text style={[typography.h2, { color: accuracy >= 70 ? colors.success : colors.warning }]}>
                {accuracy}%
              </Text>
              <Text style={[typography.caption, { color: colors.textSecondary }]}>
                {t('diagnostics.accuracy', { defaultValue: 'Accuracy' })}
              </Text>
            </View>
          </View>

          <Button
            title={t('common.done')}
            onPress={handleFinish}
            style={{ marginTop: 32, width: '80%' }}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <CorrectFlash trigger={correctFlashTrigger} color={colors.success + '20'} />

      <View style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity onPress={() => setShowExitModal(true)} style={styles.closeBtn} hitSlop={8}>
            <Ionicons name="close" size={24} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>
        <TimerBar timeRemaining={timeRemaining} maxTime={INITIAL_TIME} />
        <View style={styles.scoreRow}>
          <Text style={[typography.captionBold, { color: colors.primary }]}>
            {t('sprint.score', { defaultValue: 'Score' })}: {score}
          </Text>
          <Text style={[typography.caption, { color: colors.textSecondary }]}>
            {currentIndex + 1} / {challenges.length}
          </Text>
        </View>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
      <ShakeView trigger={shakeTrigger} style={styles.exerciseContainer}>
        <SpeedDrillView
          key={currentChallenge.id}
          challenge={currentChallenge}
          onSubmit={handleSubmit}
        />
      </ShakeView>
      </KeyboardAvoidingView>

      <ExitSessionModal
        visible={showExitModal}
        onStay={() => setShowExitModal(false)}
        onLeave={() => {
          setShowExitModal(false);
          if (timerRef.current) clearInterval(timerRef.current);
          router.replace('/(tabs)');
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 24, paddingTop: 8 },
  headerTop: { flexDirection: 'row', marginBottom: 8 },
  closeBtn: { padding: 4 },
  scoreRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  exerciseContainer: { flex: 1, justifyContent: 'center', paddingBottom: 40 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  statsRow: { flexDirection: 'row', gap: 24, marginTop: 24 },
  statBox: { alignItems: 'center' },
});
