import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { TenseRecognitionExercise as TenseRecognitionExerciseType } from '../../types';
import { useTheme } from '../../theme';
import { typography } from '../../theme/typography';
import { RadioGroup } from '../ui/RadioGroup';
import { Button } from '../ui/Button';
import { useTranslation } from 'react-i18next';
import { useSettingsStore } from '../../stores/settings-store';
import { tensesByLanguage } from '../../data/tenses';
import { TappableText } from './TappableText';

interface Props {
  exercise: TenseRecognitionExerciseType;
  onSubmit: (answer: string) => void;
}

export function TenseRecognitionExerciseView({ exercise, onSubmit }: Props) {
  const [selected, setSelected] = useState<string | null>(null);
  const { colors } = useTheme();
  const { t } = useTranslation();
  const practiceLanguage = useSettingsStore((s) => s.practiceLanguage);
  const uiLanguage = useSettingsStore((s) => s.uiLanguage);
  const tenseDefs = tensesByLanguage[practiceLanguage];

  const options = exercise.options.map((tense) => {
    const def = tenseDefs.find((td) => td.id === tense);
    return {
      label: def?.label[practiceLanguage] ?? tense,
      value: tense,
    };
  });

  return (
    <View style={styles.container}>
      <Text style={[typography.caption, { color: colors.textSecondary, marginBottom: 8 }]}>
        {t('exercise.recognizeTense')}
      </Text>
      <TappableText
        text={`"${exercise.sentence}"`}
        sentence={exercise.sentence}
        practiceLanguage={practiceLanguage}
        uiLanguage={uiLanguage}
        style={[typography.h3, { color: colors.text, marginBottom: 24, textAlign: 'center' }]}
      />
      <RadioGroup options={options} selected={selected} onSelect={setSelected} />
      <Button
        title={t('exercise.check')}
        onPress={() => selected && onSubmit(selected)}
        disabled={!selected}
        style={{ marginTop: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    width: '100%',
  },
});
