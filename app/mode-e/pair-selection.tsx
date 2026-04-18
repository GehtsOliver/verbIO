import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../src/theme';
import { typography } from '../../src/theme/typography';
import { useSettingsStore } from '../../src/stores/settings-store';
import { useMinimalPairsStore } from '../../src/stores/minimal-pairs-store';
import { tensePairsByLanguage, generateMinimalPairExercises } from '../../src/engine/minimal-pairs-generator';
import { Ionicons } from '@expo/vector-icons';

export default function PairSelectionScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  const practiceLanguage = useSettingsStore((s) => s.practiceLanguage);
  const uiLanguage = useSettingsStore((s) => s.uiLanguage);
  const startSession = useMinimalPairsStore((s) => s.startSession);

  const pairs = tensePairsByLanguage[practiceLanguage];

  function handleSelectPair(pairIndex: number) {
    const pair = pairs[pairIndex];
    const exercises = generateMinimalPairExercises(practiceLanguage, uiLanguage, pair, 10);
    startSession(exercises, pair.id);
    router.push('/mode-e/exercise');
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>

        <Text style={[typography.h2, { color: colors.text, marginBottom: 4 }]}>
          {t('modeE.title')}
        </Text>
        <Text style={[typography.caption, { color: colors.textSecondary, marginBottom: 20 }]}>
          {t('modeE.selectPair')}
        </Text>

        <View style={styles.pairList}>
          {pairs.map((pair, index) => (
            <TouchableOpacity
              key={pair.id}
              style={[
                styles.pairItem,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                },
              ]}
              onPress={() => handleSelectPair(index)}
              activeOpacity={0.7}
            >
              <View style={[styles.vsContainer, { backgroundColor: colors.primaryLight }]}>
                <Text style={[typography.captionBold, { color: colors.primary }]}>VS</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[typography.bodyBold, { color: colors.text }]}>
                  {pair.label[uiLanguage]}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingHorizontal: 24, paddingTop: 12, paddingBottom: 16 },
  backButton: { marginBottom: 16, width: 40 },
  pairList: { gap: 10 },
  pairItem: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1.5,
    padding: 16,
    gap: 12,
  },
  vsContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
