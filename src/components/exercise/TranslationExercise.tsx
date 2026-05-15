import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { TranslationExercise as TranslationExerciseType } from '../../types';
import { useTheme } from '../../theme';
import { typography } from '../../theme/typography';
import { TextInput } from '../ui/TextInput';
import { Button } from '../ui/Button';
import { useTranslation } from 'react-i18next';
import { useSettingsStore } from '../../stores/settings-store';
import { TappableText } from './TappableText';

interface Props {
  exercise: TranslationExerciseType;
  onSubmit: (answer: string) => void;
}

export function TranslationExerciseView({ exercise, onSubmit }: Props) {
  const [answer, setAnswer] = useState('');
  const { colors } = useTheme();
  const { t } = useTranslation();
  const practiceLanguage = useSettingsStore((s) => s.practiceLanguage);
  const uiLanguage = useSettingsStore((s) => s.uiLanguage);

  return (
    <View style={styles.container}>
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
});
