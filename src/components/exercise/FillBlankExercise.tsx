import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { FillBlankExercise as FillBlankExerciseType } from '../../types';
import { useTheme } from '../../theme';
import { typography } from '../../theme/typography';
import { TextInput } from '../ui/TextInput';
import { Button } from '../ui/Button';
import { useTranslation } from 'react-i18next';

interface Props {
  exercise: FillBlankExerciseType;
  onSubmit: (answer: string) => void;
}

export function FillBlankExerciseView({ exercise, onSubmit }: Props) {
  const [answer, setAnswer] = useState('');
  const { colors } = useTheme();
  const { t } = useTranslation();

  const parts = exercise.sentence.split('______');

  return (
    <View style={styles.container}>
      <Text style={[typography.h3, { color: colors.text, marginBottom: 24, textAlign: 'center' }]}>
        {parts[0]}
        <Text style={{ color: colors.primary }}>___</Text>
        {parts[1]}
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
