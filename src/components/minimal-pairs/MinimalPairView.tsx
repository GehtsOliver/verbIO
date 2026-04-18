import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MinimalPairExercise, Tense } from '../../types';
import { useTheme } from '../../theme';
import { typography } from '../../theme/typography';
import { Button } from '../ui/Button';
import { useTranslation } from 'react-i18next';
import { useSettingsStore } from '../../stores/settings-store';
import { tensesByLanguage } from '../../data/tenses';

interface Props {
  exercise: MinimalPairExercise;
  onSubmit: (selectedTense: Tense) => void;
}

export function MinimalPairView({ exercise, onSubmit }: Props) {
  const [selected, setSelected] = useState<Tense | null>(null);
  const { colors } = useTheme();
  const { t } = useTranslation();
  const practiceLanguage = useSettingsStore((s) => s.practiceLanguage);
  const uiLanguage = useSettingsStore((s) => s.uiLanguage);

  const getTenseLabel = (tense: Tense) => {
    const def = tensesByLanguage[practiceLanguage].find((td) => td.id === tense);
    return def?.label[uiLanguage] ?? tense;
  };

  return (
    <View style={styles.container}>
      <Text style={[typography.caption, { color: colors.textSecondary, marginBottom: 8, textAlign: 'center' }]}>
        {t('modeE.identifyTense')}
      </Text>

      <View style={[styles.contextBadge, { backgroundColor: colors.warningLight }]}>
        <Text style={[typography.caption, { color: colors.warning, textAlign: 'center' }]}>
          {exercise.contextHint[uiLanguage]}
        </Text>
      </View>

      <Text style={[typography.h3, { color: colors.primary, marginBottom: 4 }]}>
        {exercise.pronoun}
      </Text>
      <Text style={[typography.h1, { color: colors.text, marginBottom: 8 }]}>
        {exercise.conjugatedForm}
      </Text>
      <Text style={[typography.caption, { color: colors.textMuted, marginBottom: 24 }]}>
        ({exercise.infinitive})
      </Text>

      <View style={styles.options}>
        {exercise.options.map((tense) => {
          const isSelected = selected === tense;
          return (
            <TouchableOpacity
              key={tense}
              style={[
                styles.option,
                {
                  backgroundColor: isSelected ? colors.primaryLight : colors.surface,
                  borderColor: isSelected ? colors.primary : colors.border,
                },
              ]}
              onPress={() => setSelected(tense)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  typography.bodyBold,
                  { color: isSelected ? colors.primary : colors.text, textAlign: 'center' },
                ]}
              >
                {getTenseLabel(tense)}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <Button
        title={t('exercise.check')}
        onPress={() => selected && onSubmit(selected)}
        disabled={!selected}
        style={{ marginTop: 16, width: '100%' }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  contextBadge: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    marginBottom: 24,
    width: '100%',
  },
  options: {
    width: '100%',
    gap: 12,
  },
  option: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    borderWidth: 2,
  },
});
