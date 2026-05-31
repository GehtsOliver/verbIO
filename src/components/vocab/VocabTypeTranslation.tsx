import React, { useState, useCallback } from 'react';
import { View, Text, TextInput, StyleSheet, Platform } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../theme';
import { typography } from '../../theme/typography';
import { TappableText } from '../exercise/TappableText';
import { Button } from '../ui/Button';
import type { VocabTypeTranslationExercise } from '../../types/vocab';

interface Props {
  exercise: VocabTypeTranslationExercise;
  practiceLanguage: string;
  uiLanguage: string;
  onSubmit: (userAnswer: string) => void;
}

export function VocabTypeTranslation({ exercise, practiceLanguage, uiLanguage, onSubmit }: Props) {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const [answer, setAnswer] = useState('');

  const handleSubmit = useCallback(() => {
    if (!answer.trim()) return;
    onSubmit(answer.trim());
  }, [answer, onSubmit]);

  return (
    <View style={styles.container}>
      <Text style={[typography.caption, { color: colors.textMuted, textAlign: 'center', marginBottom: 8 }]}>
        {t('vocab.translateWord', { defaultValue: 'Translate this word' })}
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

      <TextInput
        style={[
          styles.input,
          { fontFamily: typography.body.fontFamily },
          {
            color: colors.text,
            backgroundColor: colors.card,
            borderColor: colors.border,
          },
        ]}
        value={answer}
        onChangeText={setAnswer}
        placeholder={t('exercise.typeAnswer', { defaultValue: 'Type your answer...' })}
        placeholderTextColor={colors.textMuted}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="done"
        onSubmitEditing={handleSubmit}
        blurOnSubmit={Platform.OS !== 'web'}
      />

      <Button
        title={t('exercise.check', { defaultValue: 'Check' })}
        onPress={handleSubmit}
        disabled={!answer.trim()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 18,
    minHeight: 54,
    marginBottom: 16,
  },
});
