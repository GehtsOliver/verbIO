import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SpeedDrillChallenge } from '../../types';
import { useTheme } from '../../theme';
import { typography } from '../../theme/typography';
import { TextInput } from '../ui/TextInput';
import { useTranslation } from 'react-i18next';

interface Props {
  challenge: SpeedDrillChallenge;
  onSubmit: (answer: string) => void;
}

export function SpeedDrillView({ challenge, onSubmit }: Props) {
  const [answer, setAnswer] = useState('');
  const { colors } = useTheme();
  const { t } = useTranslation();

  const handleSubmit = () => {
    if (answer.trim()) {
      onSubmit(answer);
      setAnswer('');
    }
  };

  return (
    <View style={styles.container}>
      <View style={[styles.tenseBadge, { backgroundColor: colors.primaryLight }]}>
        <Text style={[typography.caption, { color: colors.primary, fontWeight: '700' }]}>
          {challenge.tenseName}
        </Text>
      </View>
      <Text style={[typography.h2, { color: colors.text, marginBottom: 4 }]}>
        {challenge.infinitive}
      </Text>
      <Text style={[typography.h3, { color: colors.primary, marginBottom: 24 }]}>
        {challenge.pronoun}
      </Text>
      <TextInput
        value={answer}
        onChangeText={setAnswer}
        placeholder={t('exercise.typeAnswer')}
        onSubmitEditing={handleSubmit}
        autoFocus
        returnKeyType="go"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  tenseBadge: {
    alignSelf: 'center',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 16,
  },
});
