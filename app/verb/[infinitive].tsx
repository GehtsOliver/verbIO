import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../src/theme';
import { typography } from '../../src/theme/typography';
import { useSettingsStore } from '../../src/stores/settings-store';
import { useProblemVerbsStore } from '../../src/stores/problem-verbs-store';
import { getVerbsForLanguage } from '../../src/data/verbs';
import { tensesByLanguage } from '../../src/data/tenses';
import { ConjugationTable } from '../../src/components/verb/ConjugationTable';
import { Tense } from '../../src/types';

export default function VerbDetailScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  const { infinitive } = useLocalSearchParams<{ infinitive: string }>();
  const practiceLanguage = useSettingsStore((s) => s.practiceLanguage);
  const uiLanguage = useSettingsStore((s) => s.uiLanguage);
  const toggleVerb = useProblemVerbsStore((s) => s.toggleVerb);
  const isMarked = useProblemVerbsStore((s) => s.isMarked);

  const verb = useMemo(() => {
    const verbs = getVerbsForLanguage(practiceLanguage);
    return verbs.find((v) => v.infinitive === infinitive);
  }, [practiceLanguage, infinitive]);

  const tenseDefinitions = useMemo(
    () => tensesByLanguage[practiceLanguage],
    [practiceLanguage]
  );

  const availableTenses = useMemo(() => {
    if (!verb) return [];
    return tenseDefinitions.filter((td) => verb.conjugations[td.id]);
  }, [verb, tenseDefinitions]);

  const [expandedTenses, setExpandedTenses] = useState<Record<string, boolean>>({});

  if (!verb) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>
        <View style={styles.empty}>
          <Text style={[typography.body, { color: colors.textSecondary }]}>
            {t('common.verbNotFound')}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const marked = isMarked(practiceLanguage, verb.infinitive);

  const toggleTense = (tenseId: string) => {
    setExpandedTenses((prev) => ({ ...prev, [tenseId]: !prev[tenseId] }));
  };

  const handleDrill = () => {
    router.push({
      pathname: '/verb/drill',
      params: { infinitives: verb.infinitive },
    } as any);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <View style={styles.titleRow}>
            <Text style={[styles.title, { color: colors.text }]}>{verb.infinitive}</Text>
            {verb.isIrregular && (
              <View style={[styles.badge, { backgroundColor: colors.warning + '20' }]}>
                <Text style={[styles.badgeText, { color: colors.warning }]}>
                  {t('verb.irregular')}
                </Text>
              </View>
            )}
          </View>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            {verb.translation[uiLanguage]}
          </Text>
        </View>
        <TouchableOpacity
          onPress={() => toggleVerb(practiceLanguage, verb.infinitive)}
          style={styles.bookmarkButton}
        >
          <Ionicons
            name={marked ? 'bookmark' : 'bookmark-outline'}
            size={24}
            color={marked ? colors.primary : colors.textSecondary}
          />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.contentWrapper}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
            {t('verb.conjugationTable')} ({availableTenses.length})
          </Text>
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
            {availableTenses.map((td) => (
              <ConjugationTable
                key={td.id}
                verb={verb}
                tenseDefinition={td}
                expanded={expandedTenses[td.id] ?? false}
                onToggle={() => toggleTense(td.id)}
              />
            ))}
          </View>
          <View style={styles.bottomPadding} />
        </View>
      </ScrollView>

      <View style={[styles.fab, { backgroundColor: colors.primary }]}>
        <TouchableOpacity
          style={styles.fabContent}
          onPress={handleDrill}
          activeOpacity={0.8}
        >
          <Ionicons name="play" size={20} color="#fff" />
          <Text style={styles.fabText}>{t('verb.startDrill')}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  backButton: {
    padding: 4,
  },
  headerCenter: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 14,
    marginTop: 2,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  bookmarkButton: {
    padding: 4,
  },
  scroll: {
    flex: 1,
  },
  contentWrapper: {
    maxWidth: 640,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  card: {
    borderRadius: 14,
    borderWidth: 1,
    overflow: 'hidden',
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomPadding: {
    height: 100,
  },
  fab: {
    position: 'absolute',
    bottom: 32,
    alignSelf: 'center',
    borderRadius: 28,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  fabContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 14,
    gap: 8,
  },
  fabText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
