import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { ChoiceExercise as ChoiceExerciseType } from '../../types';
import { useTheme } from '../../theme';
import { typography } from '../../theme/typography';
import { useTranslation } from 'react-i18next';
import { useSettingsStore } from '../../stores/settings-store';
import { TappableText } from './TappableText';

interface Props {
  exercise: ChoiceExerciseType;
  onSubmit: (answer: string) => void;
}

export function ChoiceExerciseView({ exercise, onSubmit }: Props) {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const practiceLanguage = useSettingsStore((s) => s.practiceLanguage);
  const uiLanguage = useSettingsStore((s) => s.uiLanguage);

  return (
    <View style={styles.container}>
      <Text style={[typography.caption, { color: colors.textSecondary, marginBottom: 8 }]}>
        {t('exercise.chooseCorrect')}
      </Text>
      <TappableText
        text={exercise.sentence}
        sentence={exercise.sentence}
        practiceLanguage={practiceLanguage}
        uiLanguage={uiLanguage}
        style={[typography.h3, { color: colors.text, marginBottom: 24, textAlign: 'center' }]}
      />
      <View style={styles.options}>
        {exercise.options.map((option, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.option,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
              },
            ]}
            onPress={() => onSubmit(option)}
            activeOpacity={0.7}
          >
            <Text
              style={[
                typography.body,
                { color: colors.text, textAlign: 'center' },
              ]}
            >
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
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
  },
  option: {
    borderRadius: 12,
    padding: 16,
    borderWidth: 1.5,
  },
});
