import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../theme';
import { typography } from '../../theme/typography';
import { TappableText } from '../exercise/TappableText';
import type { VocabChoiceExercise } from '../../types/vocab';

interface Props {
  exercise: VocabChoiceExercise;
  practiceLanguage: string;
  uiLanguage: string;
  onAnswer: (correct: boolean) => void;
}

export function VocabChoice({ exercise, practiceLanguage, uiLanguage, onAnswer }: Props) {
  const { colors } = useTheme();
  const { t } = useTranslation();

  const handleSelect = (index: number) => {
    onAnswer(index === exercise.correctIndex);
  };

  return (
    <View style={styles.container}>
      <Text style={[typography.caption, { color: colors.textMuted, textAlign: 'center', marginBottom: 8 }]}>
        {t('vocab.whatMeans', { defaultValue: 'What does this mean?' })}
      </Text>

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

      <View style={styles.optionsContainer}>
        {exercise.options.map((option, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.option, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => handleSelect(i)}
            activeOpacity={0.7}
          >
            <Text style={[typography.body, { color: colors.text }]}>{option}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  optionsContainer: {
    gap: 10,
  },
  option: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    borderWidth: 1,
  },
});
