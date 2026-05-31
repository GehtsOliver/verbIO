import React, { useState, useMemo, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, SafeAreaView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../src/theme';
import { typography } from '../../src/theme/typography';
import { useSettingsStore } from '../../src/stores/settings-store';
import { useVocabStore } from '../../src/stores/vocab-store';
import { VocabRow } from '../../src/components/vocab/VocabRow';
import { Button } from '../../src/components/ui/Button';
import { isVocabDue } from '../../src/engine/vocab-sm2';
import type { VocabItem } from '../../src/types/vocab';

type SortMode = 'alpha' | 'newest' | 'weakest';

export default function VocabTab() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  const practiceLanguage = useSettingsStore((s) => s.practiceLanguage);
  const langItems = useVocabStore((s) => s.items[practiceLanguage]);
  const deleteWord = useVocabStore((s) => s.deleteWord);

  const [search, setSearch] = useState('');
  const [sortMode, setSortMode] = useState<SortMode>('newest');

  const vocab = useMemo(() => Object.values(langItems), [langItems]);
  const due = useMemo(() => vocab.filter(isVocabDue).length, [vocab]);

  const filtered = useMemo(() => {
    let items = [...vocab];
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      items = items.filter(
        (v) => v.word.toLowerCase().includes(q) || v.translation.toLowerCase().includes(q),
      );
    }
    switch (sortMode) {
      case 'alpha':
        items.sort((a, b) => a.word.localeCompare(b.word));
        break;
      case 'newest':
        items.sort((a, b) => b.collectedAt.localeCompare(a.collectedAt));
        break;
      case 'weakest':
        items.sort((a, b) => a.easeFactor - b.easeFactor || a.interval - b.interval);
        break;
    }
    return items;
  }, [vocab, search, sortMode]);

  const handleDelete = useCallback((key: string) => {
    deleteWord(practiceLanguage, key);
  }, [deleteWord, practiceLanguage]);

  const renderItem = useCallback(({ item }: { item: VocabItem }) => (
    <VocabRow item={item} onDelete={handleDelete} />
  ), [handleDelete]);

  const sortOptions: { mode: SortMode; label: string }[] = [
    { mode: 'newest', label: t('vocab.sortNewest', { defaultValue: 'Newest' }) },
    { mode: 'alpha', label: t('vocab.sortAlpha', { defaultValue: 'A-Z' }) },
    { mode: 'weakest', label: t('vocab.sortWeakest', { defaultValue: 'Weakest' }) },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {due > 0 && (
        <View style={[styles.reviewCard, { backgroundColor: colors.primaryLight }]}>
          <View style={styles.reviewInfo}>
            <Text style={[typography.bodyBold, { color: colors.primary }]}>
              {t('vocab.dueCount', { count: due, defaultValue: '{{count}} due' })}
            </Text>
          </View>
          <Button
            title={t('vocab.startReview', { defaultValue: 'Review Now' })}
            onPress={() => router.push('/vocab-review')}
          />
        </View>
      )}

      <View style={styles.searchRow}>
        <View style={[styles.searchContainer, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Ionicons name="search" size={18} color={colors.textMuted} />
          <TextInput
            style={[styles.searchInput, typography.body, { color: colors.text }]}
            value={search}
            onChangeText={setSearch}
            placeholder={t('vocab.searchPlaceholder', { defaultValue: 'Search words...' })}
            placeholderTextColor={colors.textMuted}
            autoCapitalize="none"
            autoCorrect={false}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons name="close-circle" size={18} color={colors.textMuted} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <View style={styles.sortRow}>
        {sortOptions.map(({ mode, label }) => (
          <TouchableOpacity
            key={mode}
            style={[
              styles.sortChip,
              { borderColor: sortMode === mode ? colors.primary : colors.border },
              sortMode === mode && { backgroundColor: colors.primaryLight },
            ]}
            onPress={() => setSortMode(mode)}
          >
            <Text style={[
              typography.caption,
              { color: sortMode === mode ? colors.primary : colors.textMuted },
            ]}>
              {label}
            </Text>
          </TouchableOpacity>
        ))}
        <Text style={[typography.small, { color: colors.textMuted, marginLeft: 'auto' }]}>
          {filtered.length} {filtered.length === 1 ? 'word' : 'words'}
        </Text>
      </View>

      {filtered.length === 0 ? (
        <View style={styles.emptyState}>
          <Ionicons name="book-outline" size={48} color={colors.textMuted} style={{ marginBottom: 12 }} />
          <Text style={[typography.body, { color: colors.textMuted, textAlign: 'center', paddingHorizontal: 32 }]}>
            {t('vocab.emptyState', { defaultValue: 'Words you look up or get wrong will appear here.' })}
          </Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.key}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  reviewCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 12,
    padding: 16,
    borderRadius: 14,
  },
  reviewInfo: {
    flex: 1,
  },
  searchRow: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 4,
    paddingHorizontal: 0,
  },
  sortRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 8,
  },
  sortChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
});
