import React, { useMemo, useState, useEffect, useCallback, useRef } from 'react';

import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Modal, FlatList, Animated, Easing } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../src/theme';
import { typography } from '../../src/theme/typography';
import { Card } from '../../src/components/ui/Card';
import { useSettingsStore } from '../../src/stores/settings-store';
import { useLevelStore } from '../../src/stores/level-store';
import { useDiagnosticStore } from '../../src/stores/diagnostic-store';
import { useLessonProgressStore } from '../../src/stores/lesson-progress-store';
import { useSM2Store } from '../../src/stores/sm2-store';
import { useErrorLogStore } from '../../src/stores/error-log-store';
import { getCurriculumForLanguage } from '../../src/data/curriculum';
import { analyzeErrorPatterns } from '../../src/engine/error-pattern-engine';
import { tensesByLanguage } from '../../src/data/tenses';
import { Ionicons } from '@expo/vector-icons';
import { FlagIcon } from '../../src/components/ui/FlagIcon';
import { DiagnosticArea, DiagnosticResult, DIAGNOSTIC_AREAS } from '../../src/types/diagnostic';
import { useSessionHistoryStore, SessionRecord, SessionType } from '../../src/stores/session-history-store';

const AREA_LABELS: Record<DiagnosticArea, Record<string, string>> = {
  indicative_tenses: { en: 'Indicative', es: 'Indicativo', fr: 'Indicatif', de: 'Indikativ' },
  subjuntivo: { en: 'Subjunctive', es: 'Subjuntivo', fr: 'Subjonctif', de: 'Konjunktiv' },
  conditional_hypotheses: { en: 'Conditionals', es: 'Condicionales', fr: 'Conditionnels', de: 'Konditional' },
  mood_distinction: { en: 'Mood', es: 'Modo', fr: 'Mode', de: 'Modus' },
  structural_grammar: { en: 'Structure', es: 'Estructura', fr: 'Structure', de: 'Struktur' },
};

const LANG_LABELS: Record<string, string> = {
  es: 'Español', fr: 'Français', de: 'Deutsch', en: 'English',
};

const BAR_ANIM_DURATION = 600;

function SectionDivider({ label, colors }: { label: string; colors: any }) {
  return (
    <View style={styles.divider}>
      <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
      <View style={[styles.dividerPill, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={[typography.captionBold, styles.dividerText, { color: colors.textMuted }]}>
          {label}
        </Text>
      </View>
      <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
    </View>
  );
}

function AnimatedAreaBar({
  area,
  percentage,
  previousPercentage,
  level,
  uiLanguage,
  colors,
}: {
  area: DiagnosticArea;
  percentage: number;
  previousPercentage: number | null;
  level: string;
  uiLanguage: string;
  colors: any;
}) {
  const width = useRef(new Animated.Value(0)).current;
  const barColor = percentage >= 70 ? colors.success : percentage >= 40 ? colors.warning : colors.error;

  useEffect(() => {
    width.setValue(0);
    Animated.timing(width, {
      toValue: percentage,
      duration: BAR_ANIM_DURATION,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [percentage]);

  const animatedBarStyle = {
    width: width.interpolate({ inputRange: [0, 100], outputRange: ['0%', '100%'] }),
  };

  const diff = previousPercentage !== null ? percentage - previousPercentage : null;

  return (
    <View style={styles.areaRow}>
      <Text style={[typography.caption, { color: colors.textSecondary, width: 80 }]} numberOfLines={1}>
        {AREA_LABELS[area][uiLanguage]}
      </Text>
      <View style={[styles.areaBar, { backgroundColor: colors.border }]}>
        <Animated.View style={[styles.areaBarFill, { backgroundColor: barColor }, animatedBarStyle]} />
      </View>
      <Text style={[typography.captionBold, { color: barColor, width: 36, textAlign: 'right' }]}>
        {percentage}%
      </Text>
      {diff !== null && diff !== 0 ? (
        <View style={[styles.diffBadge, { backgroundColor: diff > 0 ? colors.success + '18' : colors.error + '18' }]}>
          <Ionicons
            name={diff > 0 ? 'arrow-up' : 'arrow-down'}
            size={10}
            color={diff > 0 ? colors.success : colors.error}
          />
          <Text style={[styles.diffText, { color: diff > 0 ? colors.success : colors.error }]}>
            {Math.abs(diff)}
          </Text>
        </View>
      ) : (
        <Text style={[typography.caption, { color: colors.textMuted, width: 38, textAlign: 'right' }]}>
          {level}
        </Text>
      )}
    </View>
  );
}

function formatDate(iso: string, uiLanguage: string): string {
  const d = new Date(iso);
  const day = d.getDate().toString().padStart(2, '0');
  const month = (d.getMonth() + 1).toString().padStart(2, '0');
  const year = d.getFullYear();
  const hours = d.getHours().toString().padStart(2, '0');
  const minutes = d.getMinutes().toString().padStart(2, '0');
  if (uiLanguage === 'en') return `${month}/${day}/${year} ${hours}:${minutes}`;
  return `${day}.${month}.${year} ${hours}:${minutes}`;
}

export default function DiagnosticsScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  const practiceLanguage = useSettingsStore((s) => s.practiceLanguage);
  const uiLanguage = useSettingsStore((s) => s.uiLanguage);
  const currentLevel = useLevelStore((s) => s.currentLevel);
  const diagnosticResults = useDiagnosticStore((s) => s.results);

  const [retestDismissed, setRetestDismissed] = useState(false);
  const latestResult = useMemo(
    () => [...diagnosticResults].filter((r) => r.lang === practiceLanguage).pop() ?? null,
    [diagnosticResults, practiceLanguage]
  );
  const daysSinceDiagnostic = useMemo(() => {
    if (!latestResult) return null;
    const diff = Date.now() - new Date(latestResult.completedAt).getTime();
    return Math.floor(diff / (1000 * 60 * 60 * 24));
  }, [latestResult]);
  const showRetestPrompt = !retestDismissed && daysSinceDiagnostic !== null && daysSinceDiagnostic >= 28;
  const getLessonProgress = useLessonProgressStore((s) => s.getLessonProgress);
  const isLessonCompleted = useLessonProgressStore((s) => s.isLessonCompleted);
  const getDueCount = useSM2Store((s) => s.getDueCount);
  const getRecentErrors = useErrorLogStore((s) => s.getRecentErrors);

  const allResults = useMemo(
    () => diagnosticResults.filter((r) => r.lang === practiceLanguage),
    [practiceLanguage, diagnosticResults]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    setSelectedIndex(0);
  }, [practiceLanguage]);

  const reversedResults = useMemo(() => [...allResults].reverse(), [allResults]);
  const selectedResult: DiagnosticResult | null = reversedResults[selectedIndex] ?? null;
  const previousResult: DiagnosticResult | null =
    selectedIndex < reversedResults.length - 1 ? reversedResults[selectedIndex + 1] : null;

  const handleSelectResult = useCallback((index: number) => {
    setSelectedIndex(index);
    setDropdownOpen(false);
  }, []);

  const curriculum = useMemo(
    () => getCurriculumForLanguage(practiceLanguage),
    [practiceLanguage]
  );

  const stats = useMemo(() => {
    let completedLessons = 0;
    let totalExercises = 0;
    let totalCorrect = 0;

    for (const level of curriculum) {
      for (const lesson of level.lessons) {
        const progress = getLessonProgress(practiceLanguage, lesson.id);
        if (progress) {
          totalExercises += progress.totalExercises;
          totalCorrect += progress.correctAnswers;
          if (isLessonCompleted(practiceLanguage, lesson.id)) {
            completedLessons++;
          }
        }
      }
    }

    return { completedLessons, totalExercises, totalCorrect };
  }, [curriculum, practiceLanguage, getLessonProgress, isLessonCompleted]);

  const overallAccuracy = stats.totalExercises > 0
    ? Math.round((stats.totalCorrect / stats.totalExercises) * 100)
    : 0;

  const recentErrors = getRecentErrors(practiceLanguage, 30);
  const errorPatterns = useMemo(() => analyzeErrorPatterns(recentErrors), [recentErrors]);
  const dueCount = getDueCount(practiceLanguage);
  const getRecentSessions = useSessionHistoryStore((s) => s.getRecentSessions);
  const getWeeklyAccuracy = useSessionHistoryStore((s) => s.getWeeklyAccuracy);
  const recentSessions = useMemo(() => getRecentSessions(practiceLanguage, 30), [practiceLanguage, getRecentSessions]);
  const weeklyData = useMemo(() => getWeeklyAccuracy(practiceLanguage, 8), [practiceLanguage, getWeeklyAccuracy]);

  const tenseLabelMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const td of tensesByLanguage[practiceLanguage]) {
      map[td.id] = td.label[uiLanguage] + (td.literary ? ' [Lit.]' : '');
    }
    return map;
  }, [practiceLanguage, uiLanguage]);

  const displayLevel = selectedResult ? selectedResult.overallLevel : currentLevel;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>

        {showRetestPrompt && (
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

        {/* DIAGNOSE */}
        <View style={styles.sectionGroup}>
          <SectionDivider label={t('diagnostics.sectionDiagnosis')} colors={colors} />

          <View style={[styles.levelCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.levelBadgeColumn}>
              <View style={[styles.levelBadge, { backgroundColor: colors.primaryLight }]}>
                <Text style={[styles.levelBadgeText, { color: colors.primary }]}>{displayLevel}</Text>
              </View>
              {previousResult && selectedResult && previousResult.overallLevel !== selectedResult.overallLevel && (
                <View style={[
                  styles.levelDiffBadge,
                  { backgroundColor: colors.success + '18' },
                ]}>
                  <Text style={[styles.levelDiffText, { color: colors.textMuted }]}>
                    {previousResult.overallLevel}
                  </Text>
                  <Ionicons name="arrow-forward" size={10} color={colors.success} style={{ marginHorizontal: 2 }} />
                  <Text style={[styles.levelDiffText, { color: colors.success, fontWeight: '700' }]}>
                    {selectedResult.overallLevel}
                  </Text>
                </View>
              )}
            </View>
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <FlagIcon code={practiceLanguage} size={18} />
                <Text style={[typography.bodyBold, { color: colors.text }]}>
                  {LANG_LABELS[practiceLanguage]}
                </Text>
              </View>
            </View>
            <TouchableOpacity
              style={[styles.testBtn, { backgroundColor: colors.primaryLight }]}
              onPress={() => router.push('/diagnostic/intro' as any)}
              activeOpacity={0.7}
            >
              <Ionicons name="pulse" size={14} color={colors.primary} />
              <Text style={[typography.captionBold, { color: colors.primary, marginLeft: 4 }]}>
                {allResults.length > 0 ? t('diagnostic.retakeTest') : t('diagnostic.startTest')}
              </Text>
            </TouchableOpacity>
          </View>

          {selectedResult ? (
            <View style={[styles.areasCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Text style={[typography.captionBold, { color: colors.textMuted, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }]}>
                {t('diagnostic.grammarProfile')}
              </Text>

              {/* Date selector dropdown */}
              {reversedResults.length > 1 ? (
                <TouchableOpacity
                  style={[styles.dateSelector, { backgroundColor: colors.surface, borderColor: colors.border }]}
                  onPress={() => setDropdownOpen(true)}
                  activeOpacity={0.7}
                >
                  <Ionicons name="calendar-outline" size={14} color={colors.textSecondary} />
                  <Text style={[typography.caption, { color: colors.text, flex: 1, marginLeft: 6 }]}>
                    {formatDate(selectedResult.completedAt, uiLanguage)}
                  </Text>
                  <Text style={[typography.captionBold, { color: colors.primary, marginRight: 4 }]}>
                    {selectedResult.overallLevel}
                  </Text>
                  <Ionicons name="chevron-down" size={14} color={colors.textSecondary} />
                </TouchableOpacity>
              ) : (
                <View style={styles.singleDate}>
                  <Ionicons name="calendar-outline" size={13} color={colors.textMuted} />
                  <Text style={[typography.caption, { color: colors.textMuted, marginLeft: 4 }]}>
                    {formatDate(selectedResult.completedAt, uiLanguage)}
                  </Text>
                </View>
              )}

              {DIAGNOSTIC_AREAS.map((area) => {
                const areaResult = selectedResult.areaResults[area];
                const prevPct = previousResult
                  ? previousResult.areaResults[area]?.percentage ?? null
                  : null;
                return (
                  <AnimatedAreaBar
                    key={`${selectedResult.id}-${area}`}
                    area={area}
                    percentage={areaResult.percentage}
                    previousPercentage={prevPct}
                    level={areaResult.level}
                    uiLanguage={uiLanguage}
                    colors={colors}
                  />
                );
              })}

              {previousResult && (
                <View style={[styles.comparisonHint, { borderTopColor: colors.border }]}>
                  <Ionicons name="swap-horizontal" size={13} color={colors.textMuted} />
                  <Text style={[typography.caption, { color: colors.textMuted, marginLeft: 4 }]}>
                    {uiLanguage === 'de' ? 'Vergleich mit vorherigem Test' :
                     uiLanguage === 'fr' ? 'Comparaison avec le test précédent' :
                     uiLanguage === 'es' ? 'Comparación con el test anterior' :
                     'Compared to previous test'}
                  </Text>
                </View>
              )}
            </View>
          ) : (
            <View style={[styles.emptyDiagnostic, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Ionicons name="analytics-outline" size={28} color={colors.textMuted} />
              <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 8, textAlign: 'center' }]}>
                {t('diagnostic.grammarTestDesc')}
              </Text>
            </View>
          )}
        </View>

        {/* ÜBUNG */}
        <View style={styles.sectionGroup}>
          <SectionDivider label={t('diagnostics.sectionPractice')} colors={colors} />

          <View style={styles.statsRow}>
            <Card style={styles.statCard}>
              <Text style={[typography.h2, { color: colors.text }]}>{overallAccuracy}%</Text>
              <Text style={[typography.caption, { color: colors.textSecondary }]}>
                {t('diagnostics.accuracy')}
              </Text>
            </Card>
            <Card style={styles.statCard}>
              <Text style={[typography.h2, { color: colors.text }]}>{stats.completedLessons}</Text>
              <Text style={[typography.caption, { color: colors.textSecondary }]}>
                {t('diagnostics.lessonsCompleted')}
              </Text>
            </Card>
            <Card style={styles.statCard}>
              <Text style={[typography.h2, { color: colors.text }]}>{stats.totalExercises}</Text>
              <Text style={[typography.caption, { color: colors.textSecondary }]}>
                {t('diagnostics.exercisesDone')}
              </Text>
            </Card>
          </View>

          {errorPatterns.length > 0 && (
            <View style={{ marginTop: 4 }}>
              <Text style={[typography.captionBold, { color: colors.textMuted, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 }]}>
                {t('diagnostics.errorPatterns')}
              </Text>
              {errorPatterns.map((pattern, idx) => {
                const typeLabel =
                  pattern.type === 'frequent_topic'
                    ? t('diagnostics.frequentTopic')
                    : pattern.type === 'frequent_tense'
                      ? t('diagnostics.frequentTense')
                      : t('diagnostics.confusionPair');

                const displayLabel =
                  pattern.type === 'frequent_tense' && tenseLabelMap[pattern.label]
                    ? tenseLabelMap[pattern.label]
                    : pattern.label;

                const tagColor =
                  pattern.type === 'frequent_topic' ? colors.error
                    : pattern.type === 'frequent_tense' ? colors.warning
                      : colors.primary;

                return (
                  <Card key={idx} style={styles.patternCard}>
                    <View style={styles.patternRow}>
                      <View style={[styles.patternTag, { backgroundColor: tagColor + '20' }]}>
                        <Text style={[typography.caption, { color: tagColor, fontWeight: '700' }]}>
                          {typeLabel}
                        </Text>
                      </View>
                      <Text style={[typography.captionBold, { color: colors.textSecondary }]}>
                        {pattern.count} {t('diagnostics.errors')} ({pattern.percentage}%)
                      </Text>
                    </View>
                    <Text style={[typography.bodyBold, { color: colors.text, marginTop: 6 }]}>
                      {displayLabel}
                    </Text>
                  </Card>
                );
              })}
            </View>
          )}

          {/* Session History */}
          {recentSessions.length > 0 && (
            <View style={{ marginTop: 4 }}>
              {/* Weekly accuracy chart */}
              {weeklyData.some((w) => w.count > 0) && (
                <View style={{ marginBottom: 12 }}>
                  <Text style={[typography.captionBold, { color: colors.textMuted, marginBottom: 10, textTransform: 'uppercase', letterSpacing: 1 }]}>
                    {t('sessionHistory.weeklyAccuracy')}
                  </Text>
                  <View style={[styles.weeklyChart, { backgroundColor: colors.card, borderColor: colors.border }]}>
                    <View style={styles.weeklyBars}>
                      {weeklyData.map((week, i) => {
                        const barHeight = week.count > 0 ? Math.max(4, (week.accuracy / 100) * 60) : 0;
                        const barColor = week.accuracy >= 70 ? colors.success : week.accuracy >= 40 ? colors.warning : week.count > 0 ? colors.error : colors.border;
                        return (
                          <View key={i} style={styles.weeklyBarCol}>
                            <View style={styles.weeklyBarContainer}>
                              <View style={[styles.weeklyBar, { height: barHeight, backgroundColor: barColor }]} />
                            </View>
                            <Text style={[styles.weeklyLabel, { color: colors.textMuted }]}>
                              {week.weekLabel}
                            </Text>
                            {week.count > 0 && (
                              <Text style={[styles.weeklyValue, { color: barColor }]}>
                                {week.accuracy}%
                              </Text>
                            )}
                          </View>
                        );
                      })}
                    </View>
                  </View>
                </View>
              )}

              <Text style={[typography.captionBold, { color: colors.textMuted, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 }]}>
                {t('sessionHistory.title')}
              </Text>
              {recentSessions.slice(0, 10).map((session) => {
                const sessionDate = new Date(session.completedAt);
                const now = new Date();
                const diffDays = Math.floor((now.getTime() - sessionDate.getTime()) / (1000 * 60 * 60 * 24));
                const dateLabel = diffDays === 0
                  ? t('sessionHistory.today')
                  : diffDays === 1
                    ? t('sessionHistory.yesterday')
                    : t('sessionHistory.daysAgo', { count: diffDays });

                const typeLabel = t(`sessionHistory.${session.type}` as any, { defaultValue: session.type });
                const accColor = session.accuracy >= 70 ? colors.success : session.accuracy >= 40 ? colors.warning : colors.error;

                return (
                  <View
                    key={session.id}
                    style={[styles.sessionRow, { backgroundColor: colors.card, borderColor: colors.border }]}
                  >
                    <View style={{ flex: 1 }}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                        <View style={[styles.sessionTypeBadge, { backgroundColor: colors.primaryLight }]}>
                          <Text style={[styles.sessionTypeText, { color: colors.primary }]}>{typeLabel}</Text>
                        </View>
                        {session.label && (
                          <Text style={[typography.caption, { color: colors.textSecondary }]} numberOfLines={1}>
                            {session.label}
                          </Text>
                        )}
                      </View>
                      <Text style={[typography.caption, { color: colors.textMuted, marginTop: 3 }]}>
                        {dateLabel} — {t('sessionHistory.exercises', { count: session.totalExercises })}
                      </Text>
                    </View>
                    <Text style={[typography.bodyBold, { color: accColor }]}>
                      {session.accuracy}%
                    </Text>
                  </View>
                );
              })}
            </View>
          )}

          {stats.totalExercises === 0 && errorPatterns.length === 0 && dueCount === 0 && recentSessions.length === 0 && (
            <View style={styles.emptyPractice}>
              <Text style={[typography.caption, { color: colors.textMuted, textAlign: 'center' }]}>
                {t('diagnostics.noDataYet')}
              </Text>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Date picker modal */}
      <Modal visible={dropdownOpen} transparent animationType="fade">
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setDropdownOpen(false)}
        >
          <View style={[styles.dropdownCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[typography.captionBold, { color: colors.textMuted, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }]}>
              {uiLanguage === 'de' ? 'Testergebnis wählen' :
               uiLanguage === 'fr' ? 'Choisir un résultat' :
               uiLanguage === 'es' ? 'Elegir resultado' :
               'Select test result'}
            </Text>
            <FlatList
              data={reversedResults}
              keyExtractor={(item) => item.id}
              renderItem={({ item, index }) => {
                const isSelected = index === selectedIndex;
                return (
                  <TouchableOpacity
                    style={[
                      styles.dropdownItem,
                      isSelected && { backgroundColor: colors.primaryLight },
                      index < reversedResults.length - 1 && { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border },
                    ]}
                    onPress={() => handleSelectResult(index)}
                    activeOpacity={0.7}
                  >
                    <View style={{ flex: 1 }}>
                      <Text style={[typography.body, { color: isSelected ? colors.primary : colors.text }]}>
                        {formatDate(item.completedAt, uiLanguage)}
                      </Text>
                      <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 2 }]}>
                        {item.totalCorrect}/{item.totalItems} — {item.overallLevel}
                      </Text>
                    </View>
                    {isSelected && (
                      <Ionicons name="checkmark-circle" size={20} color={colors.primary} />
                    )}
                  </TouchableOpacity>
                );
              }}
              style={{ maxHeight: 300 }}
              showsVerticalScrollIndicator={false}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingBottom: 32 },

  sectionGroup: {
    paddingHorizontal: 24,
  },

  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 16,
    gap: 10,
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  dividerPill: {
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 10,
    borderWidth: 1,
  },
  dividerText: {
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    fontSize: 11,
  },

  levelCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
  },
  levelBadgeColumn: {
    alignItems: 'center',
    marginRight: 12,
    gap: 4,
  },
  levelBadge: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  levelDiffBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  levelDiffText: {
    fontSize: 10,
    fontWeight: '600' as const,
  },
  levelBadgeText: {
    fontSize: 18,
    fontWeight: '800' as const,
  },
  testBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },

  areasCard: {
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    marginTop: 8,
    gap: 6,
  },
  dateSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 8,
  },
  singleDate: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  areaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  areaBar: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  areaBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  diffBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 6,
    width: 38,
    justifyContent: 'center',
  },
  diffText: {
    fontSize: 10,
    fontWeight: '700' as const,
    marginLeft: 1,
  },
  comparisonHint: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    marginTop: 8,
    paddingTop: 8,
  },

  emptyDiagnostic: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 20,
    marginTop: 8,
    alignItems: 'center',
  },

  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  statCard: { flex: 1, alignItems: 'center', paddingVertical: 14 },

  patternCard: { marginBottom: 8 },
  patternRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  patternTag: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 8 },

  emptyPractice: {
    padding: 24,
    alignItems: 'center',
  },

  weeklyChart: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
  },
  weeklyBars: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    gap: 4,
  },
  weeklyBarCol: {
    flex: 1,
    alignItems: 'center',
  },
  weeklyBarContainer: {
    height: 60,
    justifyContent: 'flex-end',
  },
  weeklyBar: {
    width: 16,
    borderRadius: 4,
    minHeight: 0,
  },
  weeklyLabel: {
    fontSize: 9,
    marginTop: 4,
  },
  weeklyValue: {
    fontSize: 9,
    fontWeight: '700' as const,
    marginTop: 1,
  },

  sessionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    marginBottom: 6,
  },
  sessionTypeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  sessionTypeText: {
    fontSize: 11,
    fontWeight: '700' as const,
  },

  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
    padding: 32,
  },
  dropdownCard: {
    width: '100%',
    maxWidth: 400,
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 10,
  },

  retestWrapper: {
    paddingHorizontal: 24,
    paddingTop: 12,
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
    fontWeight: '700' as const,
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
    fontWeight: '700' as const,
  },
  retestDismiss: {
    fontSize: 11,
    fontWeight: '500' as const,
  },
});
