import React, { useState, useMemo, useRef } from 'react';
import { View, TextInput, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';

import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../src/theme';
import { useSettingsStore } from '../../src/stores/settings-store';
import { useDiagnosticStore } from '../../src/stores/diagnostic-store';
import { buildGrammarTree } from '../../src/data/grammar-tree';
import { GrammarTreeView } from '../../src/components/grammar-tree/GrammarTreeView';
import { CEFRFilterBar } from '../../src/components/grammar-tree/CEFRFilterBar';
import { getRecommendedTopicTypes } from '../../src/engine/recommended-topics';
import { useFavoritesStore } from '../../src/stores/favorites-store';

import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  const practiceLanguage = useSettingsStore((s) => s.practiceLanguage);
  const uiLanguage = useSettingsStore((s) => s.uiLanguage);
  const diagnosticResult = useDiagnosticStore((s) => s.getLatestResult(practiceLanguage));

  const cefrFilter = useSettingsStore((s) => s.cefrFilter);
  const setCefrFilter = useSettingsStore((s) => s.setCefrFilter);
  const specialFilter = useSettingsStore((s) => s.specialFilter);
  const setSpecialFilter = useSettingsStore((s) => s.setSpecialFilter);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchRef = useRef<TextInput>(null);

  const tree = useMemo(
    () => buildGrammarTree(practiceLanguage),
    [practiceLanguage]
  );

  const recommendedTopics = useMemo(() => {
    if (!diagnosticResult) return undefined;
    return getRecommendedTopicTypes(diagnosticResult, practiceLanguage);
  }, [diagnosticResult, practiceLanguage]);

  const hasRecommendations = recommendedTopics && recommendedTopics.size > 0;
  const favoritesCount = useFavoritesStore((s) => s.getFavorites(practiceLanguage)).length;

  const handleDrill = (lessonIds: string[], topicLabel: string) => {
    router.push({
      pathname: '/drill/[topicId]',
      params: {
        topicId: lessonIds[0],
        lessonIds: lessonIds.join(','),
        label: topicLabel,
      },
    } as any);
  };

  const handleSprint = (lessonIds: string[], topicLabel: string) => {
    router.push({
      pathname: '/sprint/[topicId]',
      params: {
        topicId: lessonIds[0],
        lessonIds: lessonIds.join(','),
        label: topicLabel,
      },
    } as any);
  };

  const handleToggleSearch = () => {
    if (searchOpen) {
      setSearchQuery('');
      setSearchOpen(false);
    } else {
      setSearchOpen(true);
      setTimeout(() => searchRef.current?.focus(), 100);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <CEFRFilterBar
        selectedLevel={cefrFilter}
        onSelectLevel={setCefrFilter}
        specialFilter={specialFilter}
        onSelectSpecial={setSpecialFilter}
        searchActive={searchOpen}
        onSearchToggle={handleToggleSearch}
        showRecommended={!!hasRecommendations}
        favoritesCount={favoritesCount}
        diagnosticLevel={diagnosticResult?.overallLevel}
      />

      {searchOpen && (
        <View style={styles.searchWrapper}>
          <View style={[styles.searchBar, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Ionicons name="search" size={18} color={colors.textMuted} style={styles.searchIcon} />
            <TextInput
              ref={searchRef}
              style={[styles.searchInput, { color: colors.text }]}
              placeholder={t('home.searchPlaceholder', { defaultValue: 'Search topics...' })}
              placeholderTextColor={colors.textMuted}
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoCorrect={false}
              returnKeyType="search"
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')} hitSlop={8}>
                <Ionicons name="close-circle" size={18} color={colors.textMuted} />
              </TouchableOpacity>
            )}
          </View>
        </View>
      )}

      <GrammarTreeView
        tree={tree}
        uiLanguage={uiLanguage}
        practiceLanguage={practiceLanguage}
        cefrFilter={cefrFilter}
        specialFilter={specialFilter}
        searchQuery={searchQuery}
        onDrill={handleDrill}
        onSprint={handleSprint}
        recommendedTopics={recommendedTopics}
        diagnosticLevel={diagnosticResult?.overallLevel}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchWrapper: {
    maxWidth: 640,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingBottom: 6,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    height: 44,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 4,
  },
});
