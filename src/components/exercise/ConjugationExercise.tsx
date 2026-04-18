import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ConjugationExercise as ConjugationExerciseType } from '../../types';
import { useTheme } from '../../theme';
import { typography } from '../../theme/typography';
import { TextInput } from '../ui/TextInput';
import { Button } from '../ui/Button';
import { useTranslation } from 'react-i18next';

interface Props {
  exercise: ConjugationExerciseType;
  onSubmit: (answer: string) => void;
}

export function ConjugationExerciseView({ exercise, onSubmit }: Props) {
  const [answer, setAnswer] = useState('');
  const { colors } = useTheme();
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <Text style={[typography.h2, { color: colors.text, marginBottom: 24 }]}>
        {exercise.infinitive}
      </Text>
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
});
