import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Modal } from 'react-native';
import { hapticSuccess, hapticError } from '../../utils/haptics';
import { MinimalPairResult, Tense } from '../../types';
import { useTheme } from '../../theme';
import { typography } from '../../theme/typography';
import { Button } from '../ui/Button';
import { useTranslation } from 'react-i18next';
import { useSettingsStore } from '../../stores/settings-store';
import { tensesByLanguage } from '../../data/tenses';

interface Props {
  result: MinimalPairResult | null;
  visible: boolean;
  onNext: () => void;
}

export function MinimalPairFeedback({ result, visible, onNext }: Props) {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const practiceLanguage = useSettingsStore((s) => s.practiceLanguage);
  const uiLanguage = useSettingsStore((s) => s.uiLanguage);

  const getTenseLabel = (tense: Tense) => {
    const def = tensesByLanguage[practiceLanguage].find((td) => td.id === tense);
    return def?.label[uiLanguage] ?? tense;
  };

  useEffect(() => {
    if (visible && result) {
      if (result.correct) {
        hapticSuccess();
      } else {
        hapticError();
      }
    }
  }, [visible, result]);

  if (!result) return null;

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={[styles.overlay, { backgroundColor: colors.overlay }]}>
        <View
          style={[
            styles.content,
            {
              backgroundColor: colors.card,
              borderTopColor: result.correct ? colors.success : colors.error,
            },
          ]}
        >
          <Text
            style={[
              typography.h2,
              {
                color: result.correct ? colors.success : colors.error,
                marginBottom: 12,
              },
            ]}
          >
            {result.correct ? t('common.correct') : t('common.incorrect')}
          </Text>

          {!result.correct && (
            <>
              <Text style={[typography.body, { color: colors.textSecondary, marginBottom: 4 }]}>
                {t('modeE.correctAnswer')}:
              </Text>
              <Text style={[typography.bodyBold, { color: colors.text, marginBottom: 12 }]}>
                {getTenseLabel(result.correctTense)}
              </Text>
            </>
          )}

          <View style={[styles.explanationBox, { backgroundColor: colors.surface }]}>
            <Text style={[typography.caption, { color: colors.textSecondary, marginBottom: 4 }]}>
              {t('modeB.why')}:
            </Text>
            <Text style={[typography.body, { color: colors.text }]}>
              {result.explanation}
            </Text>
          </View>

          <Button
            title={t('common.next')}
            onPress={onNext}
            style={{ marginTop: 20, width: '100%' }}
          />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  content: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderTopWidth: 4,
    padding: 24,
    paddingBottom: 40,
    alignItems: 'center',
  },
  explanationBox: {
    padding: 12,
    borderRadius: 8,
    width: '100%',
  },
});
