import React, { useState, useMemo, useRef, useCallback } from 'react';
import { View, Text, TextInput, FlatList, StyleSheet, SafeAreaView, TouchableOpacity, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../src/theme';
import { typography } from '../../src/theme/typography';
import { useSettingsStore } from '../../src/stores/settings-store';
import { useSM2Store } from '../../src/stores/sm2-store';
import { useProblemVerbsStore } from '../../src/stores/problem-verbs-store';
import { getVerbsForLanguage } from '../../src/data/verbs';
import { getVerbOfTheDay } from '../../src/engine/verb-of-the-day';
import { tensesByLanguage } from '../../src/data/tenses';
import { VerbCard } from '../../src/components/verb/VerbCard';
import { Verb, UILanguage } from '../../src/types';
import { SM2Item } from '../../src/types/sm2';

type ViewMode = 'all' | 'favorites';

function searchVerbs(verbs: Verb[], query: string): Verb[] {
  const q = query.trim().toLowerCase();
  if (!q) return verbs;
  return verbs.filter((v) => v.infinitive.toLowerCase().includes(q));
}

function easeColor(ease: number): string {
  if (ease < 1.8) return '#EF4444';
  if (ease < 2.3) return '#F59E0B';
  return '#22C55E';
}

export default function VerbsScreen() {
  const { colors, isDark } = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  const practiceLanguage = useSettingsStore((s) => s.practiceLanguage);
  const uiLanguage = useSettingsStore((s) => s.uiLanguage);
  const getMarkedVerbs = useProblemVerbsStore((s) => s.getMarkedVerbs);
  const isMarked = useProblemVerbsStore((s) => s.isMarked);
  const getWeakTenses = useSM2Store((s) => s.getWeakTenses);
  const getRepeatVerbs = useSM2Store((s) => s.getRepeatVerbs);
  const getVerbItems = useSM2Store((s) => s.getVerbItems);

  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('all');
  const searchRef = useRef<TextInput>(null);

  const verbOfDay = useMemo(() => {
    const weakTenses = getWeakTenses(practiceLanguage, 5);
    const weakVerbs = weakTenses.flatMap((wt) => getRepeatVerbs(practiceLanguage, wt.tense));
    const unique = [...new Set(weakVerbs)];
    return getVerbOfTheDay(practiceLanguage, [], unique);
  }, [practiceLanguage, getWeakTenses, getRepeatVerbs]);

  const allVerbs = useMemo(() => {
    const verbs = getVerbsForLanguage(practiceLanguage);
    return [...verbs].sort((a, b) => a.infinitive.localeCompare(b.infinitive));
  }, [practiceLanguage]);

  const markedVerbs = getMarkedVerbs(practiceLanguage);
  const markedSet = useMemo(() => new Set(markedVerbs), [markedVerbs]);

  const favoriteVerbs = useMemo(
    () => allVerbs.filter((v) => markedSet.has(v.infinitive)),
    [allVerbs, markedSet]
  );

  const sourceVerbs = viewMode === 'favorites' ? favoriteVerbs : allVerbs;
  const filteredVerbs = useMemo(
    () => searchVerbs(sourceVerbs, searchQuery),
    [sourceVerbs, searchQuery]
  );

  const tenseLabels = useMemo(() => {
    const defs = tensesByLanguage[practiceLanguage] ?? [];
    const map: Record<string, string> = {};
    for (const d of defs) {
      map[d.id] = d.label[uiLanguage] ?? d.label.en;
    }
    return map;
  }, [practiceLanguage, uiLanguage]);

  const handleVerbPress = (verb: Verb) => {
    router.push({
      pathname: '/verb/[infinitive]',
      params: { infinitive: verb.infinitive },
    } as any);
  };

  const handleDrillVerb = useCallback((infinitive: string) => {
    router.push({
      pathname: '/verb/drill',
      params: { infinitives: infinitive, mode: 'problem' },
    } as any);
  }, [router]);

  const handleDrillMarked = () => {
    router.push({
      pathname: '/verb/drill',
      params: { infinitives: markedVerbs.join(','), mode: 'problem' },
    } as any);
  };

  const renderFavoriteVerbCard = useCallback(({ item }: { item: Verb }) => {
    const sm2Items = getVerbItems(practiceLanguage, item.infinitive);
    return (
      <TouchableOpacity
        style={[styles.favVerbRow, { borderBottomColor: colors.border }]}
        onPress={() => handleVerbPress(item)}
        activeOpacity={0.7}
      >
        <View style={styles.favVerbTop}>
          <View style={styles.left}>
            <View style={styles.nameRow}>
              <Text style={[styles.infinitive, { color: colors.text }]}>{item.infinitive}</Text>
              {item.isIrregular && (
                <View style={[styles.irrBadge, { backgroundColor: colors.warning + '20' }]}>
                  <Text style={[styles.irrBadgeText, { color: colors.warning }]}>irr.</Text>
                </View>
              )}
            </View>
            <Text style={[styles.translation, { color: colors.textSecondary }]} numberOfLines={1}>
              {item.translation[uiLanguage]}
            </Text>
          </View>
          <TouchableOpacity
            style={[styles.drillIconBtn, { backgroundColor: colors.primary + '15' }]}
            onPress={() => handleDrillVerb(item.infinitive)}
            hitSlop={8}
          >
            <Ionicons name="play" size={14} color={colors.primary} />
          </TouchableOpacity>
        </View>
        {sm2Items.length > 0 && (
          <View style={styles.tenseChipsRow}>
            {sm2Items.map((si) => (
              <View
                key={si.key}
                style={[styles.tenseChip, { backgroundColor: easeColor(si.easeFactor) + '18', borderColor: easeColor(si.easeFactor) + '40' }]}
              >
                <View style={[styles.tenseChipDot, { backgroundColor: easeColor(si.easeFactor) }]} />
                <Text style={[styles.tenseChipText, { color: colors.text }]} numberOfLines={1}>
                  {tenseLabels[si.tense] ?? si.tense}
                </Text>
              </View>
            ))}
          </View>
        )}
        {sm2Items.length === 0 && (
          <Text style={[styles.noProgressText, { color: colors.textMuted }]}>
            {t('verb.notPracticed', { defaultValue: 'Not practiced yet' })}
          </Text>
        )}
      </TouchableOpacity>
    );
  }, [practiceLanguage, uiLanguage, colors, tenseLabels, getVerbItems, handleDrillVerb, t]);

  const renderAllVerbCard = useCallback(({ item }: { item: Verb }) => (
    <VerbCard
      verb={item}
      uiLanguage={uiLanguage}
      isMarked={isMarked(practiceLanguage, item.infinitive)}
      onPress={() => handleVerbPress(item)}
    />
  ), [uiLanguage, practiceLanguage, isMarked]);

  const isFav = viewMode === 'favorites';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.contentWrapper}>
        {verbOfDay && !searchQuery && viewMode === 'all' && (
          <TouchableOpacity
            style={[styles.verbOfDayCard, isDark ? styles.cardShadowDark : styles.cardShadowLight]}
            onPress={() => router.push({
              pathname: '/verb/drill',
              params: { infinitives: verbOfDay.infinitive, mode: 'problem' },
            } as any)}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={isDark ? ['#1E3A5F', '#172554'] : ['#DBEAFE', '#BFDBFE']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.verbOfDayGradient}
            >
              <View style={styles.verbOfDayLeft}>
                <View style={styles.verbOfDayIcon}>
                  <Ionicons name="today-outline" size={18} color="#3B82F6" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.verbOfDayLabel, { color: isDark ? '#93C5FD' : '#1E40AF' }]}>
                    {t('home.verbOfDay')}
                  </Text>
                  <Text style={[styles.verbOfDayVerb, { color: isDark ? '#DBEAFE' : '#1E3A5F' }]}>
                    {verbOfDay.infinitive}
                  </Text>
                  <Text style={[styles.verbOfDayTranslation, { color: isDark ? '#93C5FD' : '#3B82F6' }]}>
                    {verbOfDay.translation[uiLanguage] ?? verbOfDay.translation.en}
                  </Text>
                </View>
              </View>
              <View style={styles.verbOfDayBtn}>
                <Text style={styles.verbOfDayBtnText}>{t('home.drill')}</Text>
                <Ionicons name="chevron-forward" size={14} color="#fff" />
              </View>
            </LinearGradient>
          </TouchableOpacity>
        )}

        <View style={styles.topBar}>
          <View style={[styles.searchBar, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Ionicons name="search" size={18} color={colors.textMuted} />
            <TextInput
              ref={searchRef}
              style={[styles.searchInput, { color: colors.text }]}
              placeholder={isFav
                ? t('verb.searchFavorites', { defaultValue: 'Search favorites...' })
                : t('verb.search')
              }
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
          <TouchableOpacity
            style={[
              styles.favToggle,
              {
                backgroundColor: isFav ? colors.warning + '20' : colors.card,
                borderColor: isFav ? colors.warning : colors.border,
              },
            ]}
            onPress={() => {
              setViewMode(isFav ? 'all' : 'favorites');
              setSearchQuery('');
            }}
            activeOpacity={0.7}
          >
            <Ionicons
              name={isFav ? 'bookmark' : 'bookmark-outline'}
              size={18}
              color={isFav ? colors.warning : colors.textSecondary}
            />
          </TouchableOpacity>
        </View>

        {isFav && markedVerbs.length > 1 && !searchQuery && (
          <TouchableOpacity
            style={[styles.drillAllBar, { backgroundColor: colors.primary + '12', borderColor: colors.primary + '30' }]}
            onPress={handleDrillMarked}
            activeOpacity={0.8}
          >
            <Ionicons name="play-circle" size={18} color={colors.primary} />
            <Text style={[styles.drillAllText, { color: colors.primary }]}>
              {t('verb.drillAll')} ({markedVerbs.length})
            </Text>
          </TouchableOpacity>
        )}

        <FlatList
          data={filteredVerbs}
          keyExtractor={(item) => item.infinitive}
          renderItem={isFav ? renderFavoriteVerbCard : renderAllVerbCard}
          style={[styles.list, { backgroundColor: colors.card, borderColor: colors.border }]}
          ListHeaderComponent={!isFav && !searchQuery ? (
            <Text style={[styles.sectionTitle, { color: colors.textSecondary, paddingHorizontal: 16, paddingTop: 12 }]}>
              {allVerbs.length} {t('common.verbs')}
            </Text>
          ) : null}
          ListEmptyComponent={
            <View style={styles.empty}>
              {isFav && !searchQuery ? (
                <>
                  <Ionicons name="bookmark-outline" size={36} color={colors.textMuted} style={{ marginBottom: 12 }} />
                  <Text style={[typography.body, { color: colors.textSecondary, textAlign: 'center' }]}>
                    {t('verb.noFavorites', { defaultValue: 'No favorite verbs yet' })}
                  </Text>
                  <Text style={[typography.caption, { color: colors.textMuted, textAlign: 'center', marginTop: 4 }]}>
                    {t('verb.noFavoritesHint', { defaultValue: 'Bookmark verbs from the verb detail page' })}
                  </Text>
                </>
              ) : (
                <Text style={[typography.body, { color: colors.textSecondary }]}>
                  {t('verb.noVerbs')}
                </Text>
              )}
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
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 4,
  },
  favToggle: {
    width: 40,
    height: 40,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  drillAllBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 10,
  },
  drillAllText: {
    fontSize: 14,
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
    paddingHorizontal: 20,
  },
  // Favorite verb card
  favVerbRow: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  favVerbTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  left: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  infinitive: {
    fontSize: 16,
    fontWeight: '600',
  },
  irrBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  irrBadgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  translation: {
    fontSize: 13,
    marginTop: 2,
  },
  drillIconBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  tenseChipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 8,
  },
  tenseChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
  },
  tenseChipDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  tenseChipText: {
    fontSize: 11,
    fontWeight: '500',
  },
  noProgressText: {
    fontSize: 12,
    fontStyle: 'italic',
    marginTop: 6,
  },
  // Verb of the day
  verbOfDayCard: {
    marginBottom: 12,
    borderRadius: 16,
    overflow: 'hidden',
  },
  verbOfDayGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 16,
  },
  verbOfDayLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  verbOfDayIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#3B82F6' + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  verbOfDayLabel: {
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  verbOfDayVerb: {
    fontSize: 18,
    fontWeight: '800',
    marginTop: 1,
  },
  verbOfDayTranslation: {
    fontSize: 13,
    fontWeight: '500',
    marginTop: 1,
  },
  verbOfDayBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: '#3B82F6',
  },
  verbOfDayBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  cardShadowLight: {
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
      },
      android: { elevation: 6 },
    }),
  },
  cardShadowDark: {
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.35,
        shadowRadius: 12,
      },
      android: { elevation: 8 },
    }),
  },
});
