import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ContextSentence } from '../../types';
import { useTheme } from '../../theme';
import { typography } from '../../theme/typography';
import { TextInput } from '../ui/TextInput';
import { Button } from '../ui/Button';
import { useTranslation } from 'react-i18next';

interface Props {
  sentence: ContextSentence;
  gapIndex: number;
  onSubmit: (answer: string) => void;
}

export function ContextExerciseView({ sentence, gapIndex, onSubmit }: Props) {
  const [answer, setAnswer] = useState('');
  const { colors } = useTheme();
  const { t } = useTranslation();

  const gap = sentence.gaps[gapIndex];
  if (!gap) return null;

  // Build the displayed sentence with gaps rendered
  const parts = sentence.template.split(/\{(\d+)\}/);
  const renderedParts: React.ReactNode[] = [];

  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    const gapNum = parseInt(part, 10);

    if (!isNaN(gapNum) && gapNum >= 0 && gapNum < sentence.gaps.length) {
      if (gapNum === gapIndex) {
        // Current gap — show highlighted blank
        renderedParts.push(
          <Text key={`gap-${gapNum}`} style={[styles.activeGap, { color: colors.primary, borderBottomColor: colors.primary }]}>
            {'______'}
          </Text>
        );
      } else if (gapNum < gapIndex) {
        // Already answered gap — show the correct form
        renderedParts.push(
          <Text key={`gap-${gapNum}`} style={[styles.filledGap, { color: colors.success }]}>
            {sentence.gaps[gapNum].correctForm}
          </Text>
        );
      } else {
        // Future gap — show blank
        renderedParts.push(
          <Text key={`gap-${gapNum}`} style={[styles.futureGap, { color: colors.textMuted }]}>
            {'______'}
          </Text>
        );
      }
    } else {
      renderedParts.push(
        <Text key={`text-${i}`}>{part}</Text>
      );
    }
  }

  return (
    <View style={styles.container}>
      <Text style={[typography.caption, { color: colors.textSecondary, marginBottom: 8 }]}>
        {t('modeB.fillContext')}
      </Text>

      <View style={styles.sentenceContainer}>
        <Text style={[typography.h3, { color: colors.text, textAlign: 'center', lineHeight: 32 }]}>
          {renderedParts}
        </Text>
      </View>

      <View style={[styles.hintContainer, { backgroundColor: colors.primaryLight }]}>
        <Text style={[typography.caption, { color: colors.primary }]}>
          {gap.infinitive}
        </Text>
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
  sentenceContainer: {
    marginBottom: 20,
    paddingHorizontal: 8,
  },
  activeGap: {
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
  filledGap: {
    fontWeight: '700',
    fontStyle: 'italic',
  },
  futureGap: {
    fontWeight: '400',
  },
  hintContainer: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 20,
  },
});
