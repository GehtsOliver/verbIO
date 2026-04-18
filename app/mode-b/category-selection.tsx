import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../src/theme';
import { typography } from '../../src/theme/typography';
import { useSettingsStore } from '../../src/stores/settings-store';
import { useContextStore } from '../../src/stores/context-store';
import { getTenseGroupsForLanguage } from '../../src/data/tenses';
import { getContextSentences } from '../../src/data/context';
import { shuffle } from '../../src/utils/shuffle';
import { Ionicons } from '@expo/vector-icons';

const CATEGORY_MAP: Record<string, string> = {
  Present: 'present',
  Past: 'past',
  Future: 'future',
  Conditional: 'conditional',
  Subjunctive: 'subjunctive',
};

export default function CategorySelectionScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  const practiceLanguage = useSettingsStore((s) => s.practiceLanguage);
  const startSession = useContextStore((s) => s.startSession);

  const groups = getTenseGroupsForLanguage(practiceLanguage);
  // Filter to groups that have context content (exclude Imperative)
  const availableGroups = groups.filter((g) => CATEGORY_MAP[g.label.en]);

  function handleSelect(categoryKey: string) {
    const category = CATEGORY_MAP[categoryKey];
    if (!category) return;

    const allSentences = getContextSentences(practiceLanguage);
    const categorySentences = allSentences.filter((s) => s.category === category);

    if (categorySentences.length === 0) return;

    const selected = shuffle(categorySentences).slice(0, 10);
    startSession(selected);
    router.push('/mode-b/exercise');
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>

        <Text style={[typography.h2, { color: colors.text, marginBottom: 4 }]}>
          {t('modeB.categoryTitle')}
        </Text>
        <Text style={[typography.caption, { color: colors.textSecondary, marginBottom: 20 }]}>
          {t('modeB.categorySubtitle')}
        </Text>

        <View style={styles.categoryList}>
          {availableGroups.map((group) => {
            const category = CATEGORY_MAP[group.label.en];
            const allSentences = getContextSentences(practiceLanguage);
            const count = allSentences.filter((s) => s.category === category).length;

            return (
              <TouchableOpacity
                key={group.label.en}
                style={[styles.categoryItem, { backgroundColor: colors.surface, borderColor: colors.border }]}
                onPress={() => handleSelect(group.label.en)}
                activeOpacity={0.7}
                disabled={count === 0}
              >
                <View style={{ flex: 1 }}>
                  <Text style={[typography.bodyBold, { color: count > 0 ? colors.text : colors.textMuted }]}>
                    {group.label[practiceLanguage]}
                  </Text>
                  <Text style={[typography.small, { color: colors.textMuted, marginTop: 2 }]}>
                    {group.tenses.map((td) => td.label[practiceLanguage]).join(', ')}
                  </Text>
                </View>
                {count > 0 ? (
                  <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
                ) : (
                  <Text style={[typography.small, { color: colors.textMuted }]}>—</Text>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingHorizontal: 24, paddingTop: 12, paddingBottom: 16 },
  backButton: { marginBottom: 16, width: 40 },
  categoryList: { gap: 10 },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1.5,
  },
});
