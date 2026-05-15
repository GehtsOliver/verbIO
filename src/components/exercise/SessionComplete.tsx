import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../theme';
import { typography } from '../../theme/typography';
import { Button } from '../ui/Button';

interface Props {
  correctCount: number;
  totalCount: number;
  lessonTitle?: string;
  onFinish: () => void;
  onRetry?: () => void;
  onContinue?: () => void;
}

export function SessionComplete({
  correctCount,
  totalCount,
  lessonTitle,
  onFinish,
  onRetry,
  onContinue,
}: Props) {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const accuracy = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.accuracyNumber, { color: accuracy >= 70 ? colors.success : colors.warning }]}>
        {accuracy}%
      </Text>

      <Text style={[typography.h2, { color: colors.text, marginBottom: 4 }]}>
        {t('exercise.sessionComplete')}
      </Text>

      {lessonTitle && (
        <Text style={[typography.body, { color: colors.textSecondary, marginBottom: 20 }]}>
          {lessonTitle}
        </Text>
      )}

      <View style={[styles.statsCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[typography.bodyBold, { color: colors.text }]}>
          {correctCount}/{totalCount} {t('common.correct').toLowerCase()}
        </Text>
      </View>

      <View style={styles.actions}>
        {onContinue && (
          <Button
            title={t('exercise.moreExercises')}
            onPress={onContinue}
            style={{ width: '100%', marginBottom: 12 }}
          />
        )}
        <Button
          title={t('exercise.backToHome')}
          onPress={onFinish}
          style={{ width: '100%' }}
          variant={onContinue ? 'secondary' : 'primary'}
        />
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
  accuracyNumber: {
    fontSize: 64,
    fontWeight: '800',
    marginBottom: 8,
  },
  statsCard: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
  },
  actions: {
    marginTop: 32,
    width: '100%',
    alignItems: 'center',
  },
});
