import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { FillBlankExercise as FillBlankExerciseType } from '../../types';
import { useTheme } from '../../theme';
import { typography } from '../../theme/typography';
import { TextInput } from '../ui/TextInput';
import { Button } from '../ui/Button';
import { useTranslation } from 'react-i18next';
import { useSettingsStore } from '../../stores/settings-store';
import { TappableText } from './TappableText';

interface Props {
  exercise: FillBlankExerciseType;
  onSubmit: (answer: string) => void;
}

export function FillBlankExerciseView({ exercise, onSubmit }: Props) {
  const [answer, setAnswer] = useState('');
  const { colors } = useTheme();
  const { t } = useTranslation();
  const practiceLanguage = useSettingsStore((s) => s.practiceLanguage);
  const uiLanguage = useSettingsStore((s) => s.uiLanguage);

  const parts = exercise.sentence.split('______');
  const sentenceStyle = [typography.h3, { color: colors.text, marginBottom: 24, textAlign: 'center' as const }];

  return (
    <View style={styles.container}>
      <View style={styles.sentenceRow}>
        <TappableText
          text={parts[0]}
          sentence={exercise.sentence}
          practiceLanguage={practiceLanguage}
          uiLanguage={uiLanguage}
          style={sentenceStyle}
        />
        <Text style={[typography.h3, { color: colors.primary }]}>___</Text>
        <TappableText
          text={parts[1] || ''}
          sentence={exercise.sentence}
          practiceLanguage={practiceLanguage}
          uiLanguage={uiLanguage}
          style={sentenceStyle}
        />
      </View>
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
  sentenceRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'baseline',
    marginBottom: 0,
  },
});
