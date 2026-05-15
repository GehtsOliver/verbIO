import React, { useState, useMemo, useRef } from 'react';
import { View, Text, TextInput, FlatList, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../src/theme';
import { typography } from '../../src/theme/typography';
import { useSettingsStore } from '../../src/stores/settings-store';
import { useProblemVerbsStore } from '../../src/stores/problem-verbs-store';
import { getVerbsForLanguage } from '../../src/data/verbs';
import { VerbCard } from '../../src/components/verb/VerbCard';
import { Verb, UILanguage } from '../../src/types';

function searchVerbs(verbs: Verb[], query: string): Verb[] {
  const q = query.trim().toLowerCase();
  if (!q) return verbs;
  return verbs.filter((v) => v.infinitive.toLowerCase().includes(q));
}

export default function VerbsScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  const practiceLanguage = useSettingsStore((s) => s.practiceLanguage);
  const uiLanguage = useSettingsStore((s) => s.uiLanguage);
  const getMarkedVerbs = useProblemVerbsStore((s) => s.getMarkedVerbs);
  const isMarked = useProblemVerbsStore((s) => s.isMarked);

  const [searchQuery, setSearchQuery] = useState('');
  const searchRef = useRef<TextInput>(null);

  const allVerbs = useMemo(() => {
    const verbs = getVerbsForLanguage(practiceLanguage);
    return [...verbs].sort((a, b) => a.infinitive.localeCompare(b.infinitive));
  }, [practiceLanguage]);

  const filteredVerbs = useMemo(
    () => searchVerbs(allVerbs, searchQuery),
    [allVerbs, searchQuery]
  );

  const markedVerbs = getMarkedVerbs(practiceLanguage);
  const hasMarked = markedVerbs.length > 0;

  const handleVerbPress = (verb: Verb) => {
    router.push({
      pathname: '/verb/[infinitive]',
      params: { infinitive: verb.infinitive },
    } as any);
  };

  const handleDrillMarked = () => {
    router.push({
      pathname: '/verb/drill',
      params: { infinitives: markedVerbs.join(','), mode: 'problem' },
    } as any);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.contentWrapper}>
        <View style={[styles.searchBar, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Ionicons name="search" size={18} color={colors.textMuted} />
          <TextInput
            ref={searchRef}
            style={[styles.searchInput, { color: colors.text }]}
            placeholder={t('verb.search')}
            placeholderTextColor={colors.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCapitalize="none"
            autoCorrect={false}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={18} color={colors.textMuted} />
            </TouchableOpacity>
          )}
        </View>

        <FlatList
          data={filteredVerbs}
          keyExtractor={(item) => item.infinitive}
          renderItem={({ item }) => (
            <VerbCard
              verb={item}
              uiLanguage={uiLanguage}
              isMarked={isMarked(practiceLanguage, item.infinitive)}
              onPress={() => handleVerbPress(item)}
            />
          )}
          style={[styles.list, { backgroundColor: colors.card, borderColor: colors.border }]}
          ListHeaderComponent={!searchQuery ? (
            <View>
              {hasMarked && (
                <TouchableOpacity
                  style={[styles.problemCard, { backgroundColor: colors.primaryLight, borderColor: colors.primary + '30' }]}
                  onPress={handleDrillMarked}
                  activeOpacity={0.8}
                >
                  <View style={styles.problemContent}>
                    <Ionicons name="bookmark" size={18} color={colors.primary} />
                    <View style={styles.problemText}>
                      <Text style={[typography.bodyBold, { color: colors.primary }]}>
                        {t('verb.problemVerbs')}
                      </Text>
                      <Text style={[typography.caption, { color: colors.textSecondary }]}>
                        {markedVerbs.length} {markedVerbs.length === 1 ? t('common.verb') : t('common.verbs')}
                      </Text>
                    </View>
                  </View>
                  <View style={[styles.drillBtn, { backgroundColor: colors.primary }]}>
                    <Text style={[styles.drillBtnText, { color: '#fff' }]}>{t('verb.drillAll')}</Text>
                  </View>
                </TouchableOpacity>
              )}

              <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
                {allVerbs.length} {t('common.verbs')}
              </Text>
            </View>
          ) : null}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={[typography.body, { color: colors.textSecondary }]}>
                {t('verb.noVerbs')}
              </Text>
            </View>
          }
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentWrapper: {
    flex: 1,
    maxWidth: 640,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 12,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 0,
  },
  problemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    marginBottom: 12,
  },
  problemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  problemText: {
    gap: 2,
  },
  drillBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  drillBtnText: {
    fontSize: 13,
    fontWeight: '700',
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  list: {
    borderRadius: 14,
    borderWidth: 1,
    overflow: 'hidden',
    flex: 1,
  },
  empty: {
    alignItems: 'center',
    paddingVertical: 40,
  },
});
