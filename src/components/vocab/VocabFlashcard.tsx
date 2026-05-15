import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../theme';
import { typography } from '../../theme/typography';
import { TappableText } from '../exercise/TappableText';
import { hapticLight, hapticSuccess, hapticError } from '../../utils/haptics';
import type { VocabFlashcardExercise } from '../../types/vocab';

interface Props {
  exercise: VocabFlashcardExercise;
  practiceLanguage: string;
  uiLanguage: string;
  onGrade: (grade: 1 | 4) => void;
}

export function VocabFlashcard({ exercise, practiceLanguage, uiLanguage, onGrade }: Props) {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const [revealed, setRevealed] = useState(false);

  const handleReveal = () => {
    setRevealed(true);
    hapticLight();
  };

  const handleKnow = () => {
    hapticSuccess();
    onGrade(4);
  };

  const handleDontKnow = () => {
    hapticError();
    onGrade(1);
  };

  return (
    <View style={styles.container}>
      <Text style={[typography.h2, { color: colors.text, textAlign: 'center', marginBottom: 12 }]}>
        {exercise.word}
      </Text>

      {exercise.contextSentence ? (
        <TappableText
          text={exercise.contextSentence}
          sentence={exercise.contextSentence}
          practiceLanguage={practiceLanguage}
          uiLanguage={uiLanguage}
          style={[typography.body, { color: colors.textMuted, textAlign: 'center', marginBottom: 24 }]}
        />
      ) : null}

      {!revealed ? (
        <TouchableOpacity
          style={[styles.revealButton, { backgroundColor: colors.primary }]}
          onPress={handleReveal}
          activeOpacity={0.7}
        >
          <Text style={[typography.button, { color: '#fff' }]}>
            {t('vocab.showTranslation', { defaultValue: 'Show' })}
          </Text>
        </TouchableOpacity>
      ) : (
        <>
          <View style={[styles.translationCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[typography.h3, { color: colors.primary, textAlign: 'center' }]}>
              {exercise.translation}
            </Text>
          </View>

          <View style={styles.gradeRow}>
            <TouchableOpacity
              style={[styles.gradeButton, { backgroundColor: colors.error + '18', borderColor: colors.error }]}
              onPress={handleDontKnow}
              activeOpacity={0.7}
            >
              <Text style={[typography.button, { color: colors.error }]}>
                {t('vocab.dontKnow', { defaultValue: "Don't Know" })}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.gradeButton, { backgroundColor: colors.success + '18', borderColor: colors.success }]}
              onPress={handleKnow}
              activeOpacity={0.7}
            >
              <Text style={[typography.button, { color: colors.success }]}>
                {t('vocab.know', { defaultValue: 'Know' })}
              </Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  revealButton: {
    paddingVertical: 14,
    paddingHorizontal: 48,
    borderRadius: 12,
  },
  translationCard: {
    paddingVertical: 20,
    paddingHorizontal: 32,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 32,
    minWidth: 200,
  },
  gradeRow: {
    flexDirection: 'row',
    gap: 16,
  },
  gradeButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1.5,
    alignItems: 'center',
  },
});
