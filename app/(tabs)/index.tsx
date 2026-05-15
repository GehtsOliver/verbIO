import React, { useState, useMemo, useRef, useCallback, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, SafeAreaView, TouchableOpacity, Platform } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  withDelay,
  withRepeat,
  withSequence,
  Easing,
  interpolate,
} from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../src/theme';
import { typography } from '../../src/theme/typography';
import { LEVEL_COLORS } from '../../src/theme/colors';
import { useSettingsStore } from '../../src/stores/settings-store';
import { useLevelStore } from '../../src/stores/level-store';
import { useSM2Store } from '../../src/stores/sm2-store';
import { useVocabStore } from '../../src/stores/vocab-store';
import { useDiagnosticStore } from '../../src/stores/diagnostic-store';
import { buildGrammarTree } from '../../src/data/grammar-tree';
import { getCurriculumForLanguage } from '../../src/data/curriculum';
import { GrammarTreeView } from '../../src/components/grammar-tree/GrammarTreeView';
import { CEFRFilterBar } from '../../src/components/grammar-tree/CEFRFilterBar';
import { getRecommendedTopicTypes } from '../../src/engine/recommended-topics';
import { CEFRLevel } from '../../src/types';
import { LinearGradient } from 'expo-linear-gradient';

import { Ionicons } from '@expo/vector-icons';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export default function HomeScreen() {
  const { colors, isDark } = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  const practiceLanguage = useSettingsStore((s) => s.practiceLanguage);
  const uiLanguage = useSettingsStore((s) => s.uiLanguage);
  const getDueCount = useSM2Store((s) => s.getDueCount);
  const dueCount = getDueCount(practiceLanguage);
  const vocabDueCount = useVocabStore((s) => s.getDueVocabCount)(practiceLanguage);
  const diagnosticResult = useDiagnosticStore((s) => s.getLatestResult(practiceLanguage));

  const currentLevel = useLevelStore((s) => s.currentLevel);
  const cefrFilter = useSettingsStore((s) => s.cefrFilter);
  const setCefrFilter = useSettingsStore((s) => s.setCefrFilter);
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

  const [retestDismissed, setRetestDismissed] = useState(false);
  const daysSinceDiagnostic = useMemo(() => {
    if (!diagnosticResult) return null;
    const diff = Date.now() - new Date(diagnosticResult.completedAt).getTime();
    return Math.floor(diff / (1000 * 60 * 60 * 24));
  }, [diagnosticResult]);
  const showRetestPrompt = !retestDismissed && daysSinceDiagnostic !== null && daysSinceDiagnostic >= 28;

  const displayLevel = diagnosticResult?.overallLevel ?? currentLevel;
  const baseCefrLevel = displayLevel.replace('+', '') as CEFRLevel;

  // --- Animations ---
  const card1Enter = useSharedValue(0);
  const card2Enter = useSharedValue(0);
  const card3Enter = useSharedValue(0);
  const shimmer = useSharedValue(0);
  const duePulse = useSharedValue(1);
  const vocabPulse = useSharedValue(1);

  useEffect(() => {
    card1Enter.value = withSpring(1, { damping: 14, stiffness: 120 });
    card2Enter.value = withDelay(80, withSpring(1, { damping: 14, stiffness: 120 }));
    card3Enter.value = withDelay(160, withSpring(1, { damping: 14, stiffness: 120 }));

    shimmer.value = withRepeat(
      withTiming(1, { duration: 3000, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );

    if (dueCount > 0) {
      duePulse.value = withRepeat(
        withSequence(
          withTiming(1.12, { duration: 800, easing: Easing.inOut(Easing.ease) }),
          withTiming(1, { duration: 800, easing: Easing.inOut(Easing.ease) }),
        ),
        -1,
        false
      );
    }
    if (vocabDueCount > 0) {
      vocabPulse.value = withRepeat(
        withSequence(
          withTiming(1.12, { duration: 800, easing: Easing.inOut(Easing.ease) }),
          withTiming(1, { duration: 800, easing: Easing.inOut(Easing.ease) }),
        ),
        -1,
        false
      );
    }
  }, []);

  const card1Style = useAnimatedStyle(() => ({
    opacity: card1Enter.value,
    transform: [
      { translateY: interpolate(card1Enter.value, [0, 1], [20, 0]) },
      { scale: interpolate(card1Enter.value, [0, 1], [0.95, 1]) },
    ],
  }));

  const card2Style = useAnimatedStyle(() => ({
    opacity: card2Enter.value,
    transform: [
      { translateY: interpolate(card2Enter.value, [0, 1], [20, 0]) },
      { scale: interpolate(card2Enter.value, [0, 1], [0.95, 1]) },
    ],
  }));

  const card3Style = useAnimatedStyle(() => ({
    opacity: card3Enter.value,
    transform: [
      { translateY: interpolate(card3Enter.value, [0, 1], [20, 0]) },
      { scale: interpolate(card3Enter.value, [0, 1], [0.95, 1]) },
    ],
  }));

  const dueBadgeStyle = useAnimatedStyle(() => ({
    transform: [{ scale: duePulse.value }],
  }));

  const vocabBadgeStyle = useAnimatedStyle(() => ({
    transform: [{ scale: vocabPulse.value }],
  }));

  const shimmerStyle = useAnimatedStyle(() => ({
    opacity: interpolate(shimmer.value, [0, 0.5, 1], [0.6, 1, 0.6]),
  }));

  // --- Handlers ---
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

  const randomDrillLevel: CEFRLevel = useMemo(() => {
    if (cefrFilter && cefrFilter !== 'recommended') return cefrFilter;
    return baseCefrLevel;
  }, [cefrFilter, baseCefrLevel]);

  const handleRandomDrill = useCallback(() => {
    const curriculum = getCurriculumForLanguage(practiceLanguage);
    const allLessons = curriculum.flatMap((lv) => lv.lessons);
    const levelLessons = allLessons.filter((l) => l.level === randomDrillLevel);
    if (levelLessons.length === 0) return;

    const shuffled = levelLessons.sort(() => Math.random() - 0.5);
    const picked = shuffled.slice(0, 3);
    const ids = picked.map((l) => l.id);

    router.push({
      pathname: '/drill/[topicId]',
      params: {
        topicId: 'random',
        lessonIds: ids.join(','),
        label: t('home.randomDrill') + ` (${randomDrillLevel})`,
      },
    } as any);
  }, [randomDrillLevel, practiceLanguage, router, t]);

  const handleToggleSearch = () => {
    if (searchOpen) {
      setSearchQuery('');
      setSearchOpen(false);
    } else {
      setSearchOpen(true);
      setTimeout(() => searchRef.current?.focus(), 100);
    }
  };

  const cardShadow = isDark ? styles.cardShadowDark : styles.cardShadowLight;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {!searchOpen && (
        <View style={styles.heroWrapper}>
          <View style={styles.actionsRow}>
            {/* Random Drill button */}
            <AnimatedTouchable
              style={[styles.actionBtn, cardShadow, card1Style]}
              onPress={handleRandomDrill}
              activeOpacity={0.85}
            >
              <LinearGradient
                colors={isDark ? ['#166534', '#14532D'] : ['#DCFCE7', '#BBF7D0']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.actionGradient}
              >
                <Animated.View style={[
                  styles.iconCircle,
                  { backgroundColor: colors.primary + '20' },
                  shimmerStyle,
                ]}>
                  <Ionicons name="shuffle" size={20} color={colors.primary} />
                </Animated.View>
                <Text style={[styles.actionLabel, { color: isDark ? '#F0FDF4' : '#15803D' }]}>
                  {t('home.randomDrill')}
                </Text>
                <View style={[styles.levelChip, { backgroundColor: colors.primary + '18' }]}>
                  <Text style={[styles.levelChipText, { color: colors.primary }]}>
                    {randomDrillLevel}
                  </Text>
                </View>
              </LinearGradient>
            </AnimatedTouchable>

            {/* Review button */}
            <AnimatedTouchable
              style={[styles.actionBtn, cardShadow, card2Style]}
              onPress={() => router.push('/review' as any)}
              activeOpacity={0.85}
              disabled={dueCount === 0}
            >
              <LinearGradient
                colors={
                  dueCount > 0
                    ? isDark ? ['#451A03', '#422006'] : ['#FEF3C7', '#FDE68A']
                    : isDark ? ['#1F2937', '#1F2937'] : ['#F9FAFB', '#F3F4F6']
                }
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.actionGradient}
              >
                <View style={[
                  styles.iconCircle,
                  { backgroundColor: dueCount > 0 ? colors.warning + '20' : colors.textMuted + '15' },
                ]}>
                  <Ionicons
                    name="school-outline"
                    size={20}
                    color={dueCount > 0 ? colors.warning : colors.textMuted}
                  />
                  {dueCount > 0 && (
                    <Animated.View style={[
                      styles.dueBadge,
                      { backgroundColor: colors.warning },
                      dueBadgeStyle,
                    ]}>
                      <Text style={styles.dueBadgeText}>
                        {dueCount > 99 ? '99' : dueCount}
                      </Text>
                    </Animated.View>
                  )}
                </View>
                <Text style={[
                  styles.actionLabel,
                  { color: dueCount > 0 ? (isDark ? '#FEF3C7' : '#92400E') : colors.textMuted },
                ]}>
                  {t('home.review')}
                </Text>
                <Text style={[
                  styles.actionSub,
                  { color: dueCount > 0 ? (isDark ? '#FBBF24' : '#B45309') : colors.textMuted },
                ]}>
                  {dueCount > 0
                    ? t('home.dueCount', { count: dueCount })
                    : t('home.reviewSub')}
                </Text>
              </LinearGradient>
            </AnimatedTouchable>

            {/* Vocab Review button */}
            <AnimatedTouchable
              style={[styles.actionBtn, cardShadow, card3Style]}
              onPress={() => router.push('/vocab-review' as any)}
              activeOpacity={0.85}
              disabled={vocabDueCount === 0}
            >
              <LinearGradient
                colors={
                  vocabDueCount > 0
                    ? isDark ? ['#1E1B4B', '#312E81'] : ['#EDE9FE', '#DDD6FE']
                    : isDark ? ['#1F2937', '#1F2937'] : ['#F9FAFB', '#F3F4F6']
                }
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.actionGradient}
              >
                <View style={[
                  styles.iconCircle,
                  { backgroundColor: vocabDueCount > 0 ? '#8B5CF6' + '20' : colors.textMuted + '15' },
                ]}>
                  <Ionicons
                    name="book-outline"
                    size={20}
                    color={vocabDueCount > 0 ? '#8B5CF6' : colors.textMuted}
                  />
                  {vocabDueCount > 0 && (
                    <Animated.View style={[
                      styles.dueBadge,
                      { backgroundColor: '#8B5CF6' },
                      vocabBadgeStyle,
                    ]}>
                      <Text style={styles.dueBadgeText}>
                        {vocabDueCount > 99 ? '99' : vocabDueCount}
                      </Text>
                    </Animated.View>
                  )}
                </View>
                <Text style={[
                  styles.actionLabel,
                  { color: vocabDueCount > 0 ? (isDark ? '#EDE9FE' : '#5B21B6') : colors.textMuted },
                ]}>
                  {t('home.vocabReview')}
                </Text>
                <Text style={[
                  styles.actionSub,
                  { color: vocabDueCount > 0 ? (isDark ? '#A78BFA' : '#7C3AED') : colors.textMuted },
                ]}>
                  {vocabDueCount > 0
                    ? t('home.dueCount', { count: vocabDueCount })
                    : t('home.vocabReviewSub')}
                </Text>
              </LinearGradient>
            </AnimatedTouchable>
          </View>
        </View>
      )}

      {showRetestPrompt && !searchOpen && (
        <View style={styles.retestWrapper}>
          <View style={[styles.retestCard, { backgroundColor: colors.primaryLight, borderColor: colors.primary + '30' }]}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.retestTitle, { color: colors.primary }]}>
                {t('retestPrompt.title')}
              </Text>
              <Text style={[styles.retestMessage, { color: colors.textSecondary }]}>
                {t('retestPrompt.message', { days: daysSinceDiagnostic })}
              </Text>
            </View>
            <View style={styles.retestActions}>
              <TouchableOpacity
                style={[styles.retestBtn, { backgroundColor: colors.primary }]}
                onPress={() => router.push('/diagnostic/intro' as any)}
                activeOpacity={0.8}
              >
                <Ionicons name="pulse" size={14} color="#fff" />
                <Text style={styles.retestBtnText}>{t('retestPrompt.action')}</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setRetestDismissed(true)} hitSlop={8}>
                <Text style={[styles.retestDismiss, { color: colors.textMuted }]}>
                  {t('retestPrompt.dismiss')}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}

      <CEFRFilterBar
        selected={cefrFilter}
        onSelect={setCefrFilter}
        searchActive={searchOpen}
        onSearchToggle={handleToggleSearch}
        showRecommended={!!hasRecommendations}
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
        cefrFilter={searchOpen ? null : cefrFilter}
        searchQuery={searchQuery}
        onDrill={handleDrill}
        onSprint={handleSprint}
        recommendedTopics={recommendedTopics}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  heroWrapper: {
    maxWidth: 640,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 2,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  actionBtn: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  actionGradient: {
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 12,
    borderRadius: 16,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  actionLabel: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  actionSub: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 3,
  },
  levelChip: {
    marginTop: 6,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 8,
  },
  levelChipText: {
    fontSize: 12,
    fontWeight: '700',
  },
  dueBadge: {
    position: 'absolute',
    top: -2,
    right: -6,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  dueBadgeText: {
    fontSize: 10,
    fontWeight: '800',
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
      android: {
        elevation: 6,
      },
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
      android: {
        elevation: 8,
      },
    }),
  },
  retestWrapper: {
    maxWidth: 640,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingBottom: 4,
  },
  retestCard: {
    flexDirection: 'row',
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    alignItems: 'center',
    gap: 12,
  },
  retestTitle: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 2,
  },
  retestMessage: {
    fontSize: 12,
    lineHeight: 16,
  },
  retestActions: {
    alignItems: 'center',
    gap: 6,
  },
  retestBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    gap: 4,
  },
  retestBtnText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
  retestDismiss: {
    fontSize: 11,
    fontWeight: '500',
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
    fontSize: 15,
    paddingVertical: 0,
  },
});
