import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Modal } from 'react-native';
import { hapticSuccess, hapticError } from '../../utils/haptics';
import { ContextAnswerResult, UILanguage } from '../../types';
import { useTheme } from '../../theme';
import { typography } from '../../theme/typography';
import { Button } from '../ui/Button';
import { useTranslation } from 'react-i18next';
import { useSettingsStore } from '../../stores/settings-store';
import { tensesByLanguage } from '../../data/tenses';

interface Props {
  result: ContextAnswerResult | null;
  visible: boolean;
  onNext: () => void;
  explanation: Partial<Record<UILanguage, string>> | null;
}

export function ContextFeedbackOverlay({ result, visible, onNext, explanation }: Props) {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const uiLanguage = useSettingsStore((s) => s.uiLanguage);
  const practiceLanguage = useSettingsStore((s) => s.practiceLanguage);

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

  const tenseDef = tensesByLanguage[practiceLanguage].find((td) => td.id === result.correctTense);
  const tenseName = tenseDef?.label[practiceLanguage] ?? result.correctTense;
  const explanationText = explanation?.[uiLanguage] ?? result.explanation;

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

          {result.accentWarning && (
            <View style={[styles.warningBanner, { backgroundColor: colors.warningLight }]}>
              <Text style={[typography.caption, { color: colors.warning }]}>
                {t('exercise.accentWarning', { correct: result.correctAnswer })}
              </Text>
            </View>
          )}

          {!result.correct && (
            <>
              {/* Show what went wrong */}
              {result.tenseCorrect && !result.conjugationCorrect && (
                <View style={[styles.infoBanner, { backgroundColor: colors.warningLight }]}>
                  <Text style={[typography.caption, { color: colors.warning }]}>
                    {t('modeB.tenseCorrectConjugationWrong')}
                  </Text>
                </View>
              )}
              {!result.tenseCorrect && result.conjugationCorrect && (
                <View style={[styles.infoBanner, { backgroundColor: colors.errorLight }]}>
                  <Text style={[typography.caption, { color: colors.error }]}>
                    {t('modeB.tenseWrong')}
                  </Text>
                </View>
              )}
              {!result.tenseCorrect && !result.conjugationCorrect && (
                <View style={[styles.infoBanner, { backgroundColor: colors.errorLight }]}>
                  <Text style={[typography.caption, { color: colors.error }]}>
                    {t('modeB.bothWrong')}
                  </Text>
                </View>
              )}

              <Text style={[typography.body, { color: colors.textSecondary, marginBottom: 4, marginTop: 8 }]}>
                {t('modeB.correctTense')}:
              </Text>
              <Text style={[typography.bodyBold, { color: colors.primary, marginBottom: 8 }]}>
                {tenseName}
              </Text>

              <Text style={[typography.body, { color: colors.textSecondary, marginBottom: 4 }]}>
                {t('modeB.why')}:
              </Text>
              <Text style={[typography.bodyBold, { color: colors.text, marginBottom: 8 }]}>
                {explanationText}
              </Text>

              <Text style={[typography.caption, { color: colors.textMuted }]}>
                {result.userAnswer} → {result.correctAnswer}
              </Text>
            </>
          )}

          {result.correct && (
            <View style={[styles.tenseBadge, { backgroundColor: colors.primaryLight }]}>
              <Text style={[typography.caption, { color: colors.primary }]}>
                {tenseName}
              </Text>
            </View>
          )}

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
  warningBanner: {
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    width: '100%',
  },
  infoBanner: {
    padding: 12,
    borderRadius: 8,
    width: '100%',
  },
  tenseBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 8,
  },
});
