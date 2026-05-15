import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { TransformationExercise as TransformationExerciseType } from '../../types';
import { useTheme } from '../../theme';
import { typography } from '../../theme/typography';
import { TextInput } from '../ui/TextInput';
import { Button } from '../ui/Button';
import { useTranslation } from 'react-i18next';
import { useSettingsStore } from '../../stores/settings-store';
import { TappableText } from './TappableText';

interface Props {
  exercise: TransformationExerciseType;
  onSubmit: (answer: string) => void;
}

export function TransformationExerciseView({ exercise, onSubmit }: Props) {
  const [answer, setAnswer] = useState('');
  const { colors } = useTheme();
  const { t } = useTranslation();
  const practiceLanguage = useSettingsStore((s) => s.practiceLanguage);
  const uiLanguage = useSettingsStore((s) => s.uiLanguage);

  return (
    <View style={styles.container}>
      <View style={[styles.instructionCard, { backgroundColor: colors.surface }]}>
        <Text style={[typography.caption, { color: colors.textSecondary, marginBottom: 6 }]}>
          {exercise.instruction}
        </Text>
      </View>
      <TappableText
        text={exercise.sourceSentence}
        sentence={exercise.sourceSentence}
        practiceLanguage={practiceLanguage}
        uiLanguage={uiLanguage}
        style={[typography.h3, { color: colors.text, marginBottom: 24, textAlign: 'center' }]}
      />
      <TextInput
        value={answer}
        onChangeText={setAnswer}
        placeholder={t('exercise.typeAnswer')}
        onSubmitEditing={() => answer.trim() && onSubmit(answer)}
        autoFocus
      />
      <Button
        title={t('exercise.check')}
        onPress={() => onSubmit(answer)}
        disabled={!answer.trim()}
        style={{ marginTop: 16 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  instructionCard: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    marginBottom: 16,
    alignSelf: 'stretch',
    alignItems: 'center',
  },
});
