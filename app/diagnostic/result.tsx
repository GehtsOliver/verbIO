import React, { useMemo } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../src/theme';
import { typography } from '../../src/theme/typography';
import { useTranslation } from 'react-i18next';
import { useSettingsStore } from '../../src/stores/settings-store';
import { useDiagnosticStore } from '../../src/stores/diagnostic-store';
import { useLevelStore } from '../../src/stores/level-store';
import { Button } from '../../src/components/ui/Button';
import { DiagnosticArea, DIAGNOSTIC_AREAS, AreaResult } from '../../src/types/diagnostic';
import { CEFRLevel, GrammarTopicType } from '../../src/types';
import { getCurriculumForLanguage } from '../../src/data/curriculum';
import { AREA_TOPIC_MAP } from '../../src/engine/recommended-topics';

const AREA_LABELS: Record<DiagnosticArea, Record<string, string>> = {
  indicative_tenses: { en: 'Indicative Tenses', es: 'Tiempos Indicativos', fr: 'Temps Indicatifs', de: 'Indikativ-Zeiten' },
  subjuntivo: { en: 'Subjunctive', es: 'Subjuntivo', fr: 'Subjonctif', de: 'Subjuntivo' },
  conditional_hypotheses: { en: 'Conditionals', es: 'Condicionales', fr: 'Conditionnels', de: 'Konditional' },
  mood_distinction: { en: 'Mood Choice', es: 'Elección de Modo', fr: 'Choix de Mode', de: 'Moduswahl' },
  structural_grammar: { en: 'Structure', es: 'Estructura', fr: 'Structure', de: 'Struktur' },
};

const AREA_ICONS: Record<DiagnosticArea, string> = {
  indicative_tenses: 'time-outline',
  subjuntivo: 'layers-outline',
  conditional_hypotheses: 'git-branch-outline',
  mood_distinction: 'swap-horizontal-outline',
  structural_grammar: 'construct-outline',
};

function getBarColor(percentage: number, colors: any): string {
  if (percentage >= 70) return colors.success;
  if (percentage >= 40) return colors.warning;
  return colors.error;
}

export default function DiagnosticResultScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  const { fromOnboarding } = useLocalSearchParams<{ fromOnboarding?: string }>();
  const isOnboarding = fromOnboarding === 'true';
  const practiceLanguage = useSettingsStore((s) => s.practiceLanguage);
  const uiLanguage = useSettingsStore((s) => s.uiLanguage);
  const setOnboarded = useSettingsStore((s) => s.setOnboarded);
  const setOnboardingStep = useSettingsStore((s) => s.setOnboardingStep);
  const setCefrFilter = useSettingsStore((s) => s.setCefrFilter);
  const setCurrentLevel = useLevelStore((s) => s.setCurrentLevel);
  const latestResult = useDiagnosticStore((s) => s.getLatestResult(practiceLanguage));
  const previousResult = useDiagnosticStore((s) => s.getPreviousResult(practiceLanguage));

  const strengths = useMemo(() => {
    if (!latestResult) return [];
    return DIAGNOSTIC_AREAS.filter((a) => latestResult.areaResults[a].percentage >= 70);
  }, [latestResult]);

  const weaknesses = useMemo(() => {
    if (!latestResult) return [];
    return DIAGNOSTIC_AREAS
      .filter((a) => latestResult.areaResults[a].percentage < 50)
      .sort((a, b) => latestResult.areaResults[a].percentage - latestResult.areaResults[b].percentage);
  }, [latestResult]);

  if (!latestResult) {
    router.replace('/diagnostic/intro');
    return null;
  }

  const handleDrill = (area: DiagnosticArea) => {
    const areaResult = latestResult.areaResults[area];
    const candidateTopics: GrammarTopicType[] =
      areaResult.weakTopicTypes.length > 0
        ? areaResult.weakTopicTypes
        : AREA_TOPIC_MAP[practiceLanguage]?.[area] ?? [];

    if (candidateTopics.length === 0) return;

    const curriculum = getCurriculumForLanguage(practiceLanguage);
    const allLessons = curriculum.flatMap((lv) => lv.lessons);
    const topicSet = new Set<string>(candidateTopics);
    const matchedLessonIds = allLessons
      .filter((l) => topicSet.has(l.topicType) && l.topicType !== 'conjugation')
      .map((l) => l.id);

    if (matchedLessonIds.length === 0) return;

    const primaryTopic = candidateTopics[0];
    router.push({
      pathname: '/drill/[topicId]',
      params: {
        topicId: primaryTopic,
        lessonIds: matchedLessonIds.join(','),
        label: AREA_LABELS[area][uiLanguage],
      },
    } as any);
  };

  const totalAccuracy = latestResult.totalItems > 0
    ? Math.round((latestResult.totalCorrect / latestResult.totalItems) * 100)
    : 0;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={[styles.levelCard, { backgroundColor: colors.primaryLight }]}>
            <Text style={[typography.caption, { color: colors.primary, textTransform: 'uppercase', letterSpacing: 1 }]}>
              {t('diagnostic.grammarProfile')}
            </Text>
            <Text style={[styles.levelText, { color: colors.primary }]}>
              {latestResult.overallLevel}
            </Text>
            <Text style={[typography.body, { color: colors.textSecondary }]}>
              {latestResult.totalCorrect}/{latestResult.totalItems} ({totalAccuracy}%)
            </Text>
          </View>

          {strengths.length > 0 && (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Ionicons name="checkmark-circle" size={18} color={colors.success} />
                <Text style={[typography.bodyBold, { color: colors.success, marginLeft: 6 }]}>
                  {t('diagnostic.strengths')}
                </Text>
              </View>
              {strengths.map((area) => (
                <AreaRow
                  key={area}
                  area={area}
                  result={latestResult.areaResults[area]}
                  previousResult={previousResult?.areaResults[area]}
                  uiLanguage={uiLanguage}
                  colors={colors}
                />
              ))}
            </View>
          )}

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="bar-chart" size={18} color={colors.text} />
              <Text style={[typography.bodyBold, { color: colors.text, marginLeft: 6 }]}>
                {t('diagnostic.allAreas')}
              </Text>
            </View>
            {DIAGNOSTIC_AREAS.map((area) => (
              <AreaRow
                key={area}
                area={area}
                result={latestResult.areaResults[area]}
                previousResult={previousResult?.areaResults[area]}
                uiLanguage={uiLanguage}
                colors={colors}
              />
            ))}
          </View>

          {weaknesses.length > 0 && (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Ionicons name="alert-circle" size={18} color={colors.error} />
                <Text style={[typography.bodyBold, { color: colors.error, marginLeft: 6 }]}>
                  {t('diagnostic.weaknesses')}
                </Text>
              </View>
              {weaknesses.map((area) => (
                <TouchableOpacity
                  key={area}
                  style={[styles.drillCard, { backgroundColor: colors.error + '10', borderColor: colors.error + '30' }]}
                  onPress={() => handleDrill(area)}
                  activeOpacity={0.7}
                >
                  <View style={styles.drillCardContent}>
                    <Text style={[typography.bodyBold, { color: colors.error }]}>
                      {AREA_LABELS[area][uiLanguage]}
                    </Text>
                    <Text style={[typography.caption, { color: colors.textSecondary }]}>
                      {latestResult.areaResults[area].percentage}% — {latestResult.areaResults[area].level}
                    </Text>
                  </View>
                  <View style={[styles.drillBtn, { backgroundColor: colors.error }]}>
                    <Text style={styles.drillBtnText}>{t('diagnostic.drill')}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}

          <View style={{ height: 40 }} />
        </View>
      </ScrollView>

      <View style={styles.bottom}>
        <Button
          title={isOnboarding ? t('diagnostic.startLearning') : t('common.done')}
          onPress={() => {
            if (isOnboarding) {
              const level = latestResult!.overallLevel.replace('+', '') as CEFRLevel;
              setCurrentLevel(level);
              setCefrFilter(level);
              setOnboardingStep('done');
              setOnboarded(true);
            }
            router.replace('/(tabs)');
          }}
          style={{ width: '100%' }}
        />
      </View>
    </SafeAreaView>
  );
}

function AreaRow({
  area,
  result,
  previousResult,
  uiLanguage,
  colors,
}: {
  area: DiagnosticArea;
  result: AreaResult;
  previousResult?: AreaResult;
  uiLanguage: string;
  colors: any;
}) {
  const barColor = getBarColor(result.percentage, colors);
  const delta = previousResult ? result.percentage - previousResult.percentage : null;

  return (
    <View style={[styles.areaRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={styles.areaRowHeader}>
        <Ionicons name={AREA_ICONS[area] as any} size={16} color={colors.textSecondary} />
        <Text style={[typography.body, { color: colors.text, marginLeft: 8, flex: 1 }]}>
          {AREA_LABELS[area][uiLanguage]}
        </Text>
        <Text style={[typography.bodyBold, { color: barColor }]}>
          {result.percentage}%
        </Text>
        {delta !== null && delta !== 0 && (
          <Text style={[typography.caption, { color: delta > 0 ? colors.success : colors.error, marginLeft: 6 }]}>
            {delta > 0 ? '+' : ''}{delta}%
          </Text>
        )}
        <Text style={[typography.caption, { color: colors.textMuted, marginLeft: 8 }]}>
          {result.level}
        </Text>
      </View>
      <View style={[styles.areaBar, { backgroundColor: colors.border }]}>
        <View style={[styles.areaBarFill, { backgroundColor: barColor, width: `${result.percentage}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 24,
    maxWidth: 560,
    alignSelf: 'center',
    width: '100%',
  },
  levelCard: {
    alignItems: 'center',
    padding: 28,
    borderRadius: 20,
    marginBottom: 24,
  },
  levelText: {
    fontSize: 48,
    fontWeight: '800',
    marginVertical: 8,
  },
  section: {
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  areaRow: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 8,
  },
  areaRowHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  areaBar: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  areaBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  drillCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 8,
  },
  drillCardContent: {
    flex: 1,
    gap: 2,
  },
  drillBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  drillBtnText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
  },
  bottom: {
    padding: 20,
    maxWidth: 560,
    alignSelf: 'center',
    width: '100%',
  },
});
