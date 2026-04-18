import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { ChoiceExercise as ChoiceExerciseType } from '../../types';
import { useTheme } from '../../theme';
import { typography } from '../../theme/typography';
import { useTranslation } from 'react-i18next';

interface Props {
  exercise: ChoiceExerciseType;
  onSubmit: (answer: string) => void;
}

export function ChoiceExerciseView({ exercise, onSubmit }: Props) {
  const [selected, setSelected] = useState<number | null>(null);
  const { colors } = useTheme();
  const { t } = useTranslation();

  const handleSelect = (index: number) => {
    setSelected(index);
  };

  const handleSubmit = () => {
    if (selected !== null) {
      onSubmit(exercise.options[selected]);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={[typography.caption, { color: colors.textSecondary, marginBottom: 8 }]}>
        {t('exercise.chooseCorrect')}
      </Text>
      <Text style={[typography.h3, { color: colors.text, marginBottom: 24, textAlign: 'center' }]}>
        {exercise.sentence}
      </Text>
      <View style={styles.options}>
        {exercise.options.map((option, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.option,
              {
                backgroundColor: selected === index ? colors.primaryLight : colors.card,
                borderColor: selected === index ? colors.primary : colors.border,
              },
            ]}
            onPress={() => handleSelect(index)}
            activeOpacity={0.7}
          >
            <Text
              style={[
                typography.body,
                {
                  color: selected === index ? colors.primary : colors.text,
                  fontWeight: selected === index ? '600' : '400',
                  textAlign: 'center',
                },
              ]}
            >
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity
        style={[
          styles.submitButton,
          {
            backgroundColor: selected !== null ? colors.primary : colors.surface,
            opacity: selected !== null ? 1 : 0.5,
          },
        ]}
        onPress={handleSubmit}
        disabled={selected === null}
        activeOpacity={0.8}
      >
        <Text style={[typography.button, { color: selected !== null ? '#FFFFFF' : colors.textMuted }]}>
          {t('exercise.check')}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    width: '100%',
  },
  options: {
    gap: 12,
    marginBottom: 20,
  },
  option: {
    borderRadius: 12,
    padding: 16,
    borderWidth: 1.5,
  },
  submitButton: {
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
});
