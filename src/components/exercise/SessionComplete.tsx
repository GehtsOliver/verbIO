import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../theme';
import { typography } from '../../theme/typography';
import { Button } from '../ui/Button';
import { ScoreCountUp } from '../animations/ScoreCountUp';
import { Loro } from '../mascot/Lingo';

type Medal = 'gold' | 'silver' | 'bronze' | null;

function getMedal(accuracy: number): Medal {
  if (accuracy >= 90) return 'gold';
  if (accuracy >= 70) return 'silver';
  if (accuracy >= 50) return 'bronze';
  return null;
}

const MEDAL_EMOJI: Record<NonNullable<Medal>, string> = {
  gold: '🥇',
  silver: '🥈',
  bronze: '🥉',
};

const MEDAL_LABEL: Record<NonNullable<Medal>, string> = {
  gold: 'Gold',
  silver: 'Silver',
  bronze: 'Bronze',
};

interface Props {
  correctCount: number;
  totalCount: number;
  sessionXP: number;
  bestCombo: number;
  lessonTitle?: string;
  onFinish: () => void;
  onRetry?: () => void;
}

export function SessionComplete({
  correctCount,
  totalCount,
  sessionXP,
  bestCombo,
  lessonTitle,
  onFinish,
  onRetry,
}: Props) {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const accuracy = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
  const medal = getMedal(accuracy);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Mascot */}
      <Loro size={80} emotion={accuracy >= 70 ? 'celebrating' : 'motivating'} />

      {/* Medal */}
      {medal && (
        <Text style={styles.medalEmoji}>{MEDAL_EMOJI[medal]}</Text>
      )}

      <Text style={[typography.h1, { color: colors.text, marginBottom: 4 }]}>
        {t('exercise.sessionComplete')}
      </Text>

      {lessonTitle && (
        <Text style={[typography.body, { color: colors.textSecondary, marginBottom: 20 }]}>
          {lessonTitle}
        </Text>
      )}

      {/* Score count-up */}
      <ScoreCountUp
        value={accuracy}
        duration={1500}
        suffix="%"
        style={{ ...typography.scoreNumber, color: medal === 'gold' ? colors.xp : colors.primary, marginBottom: 4 }}
      />
      <Text style={[typography.caption, { color: colors.textSecondary, marginBottom: 24 }]}>
        {correctCount}/{totalCount} {t('common.correct').toLowerCase()}
      </Text>

      {/* XP Summary */}
      <View style={[styles.xpCard, { backgroundColor: colors.xpLight }]}>
        <Text style={[typography.xpDisplay, { color: colors.xp }]}>
          +{sessionXP} XP
        </Text>
      </View>

      {/* Best Combo */}
      {bestCombo >= 2 && (
        <View style={[styles.statRow, { backgroundColor: colors.comboLight }]}>
          <Text style={[typography.comboText, { color: colors.combo }]}>
            Best Combo: {bestCombo}x
          </Text>
        </View>
      )}

      {/* Medal label */}
      {medal && (
        <View style={[styles.statRow, { backgroundColor: colors.surface }]}>
          <Text style={[typography.bodyBold, { color: colors.text }]}>
            {MEDAL_EMOJI[medal]} {MEDAL_LABEL[medal]}
          </Text>
        </View>
      )}

      {/* Actions */}
      <View style={styles.actions}>
        <Button title={t('exercise.backToHome')} onPress={onFinish} style={{ width: '100%' }} />
        {onRetry && (
          <Text
            style={[typography.body, { color: colors.primary, marginTop: 16, textAlign: 'center' }]}
            onPress={onRetry}
          >
            {t('common.retry', { defaultValue: 'Try Again' })}
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  medalEmoji: {
    fontSize: 64,
    marginBottom: 12,
  },
  xpCard: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 12,
    marginBottom: 12,
  },
  statRow: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 10,
    marginBottom: 8,
  },
  actions: {
    marginTop: 32,
    width: '100%',
    alignItems: 'center',
  },
});
