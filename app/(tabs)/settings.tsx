import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Modal, Alert } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'expo-router';
import { useTheme } from '../../src/theme';
import { typography } from '../../src/theme/typography';
import { useSettingsStore } from '../../src/stores/settings-store';
import { useLevelStore } from '../../src/stores/level-store';
import { useLessonProgressStore } from '../../src/stores/lesson-progress-store';
import { useProgressStore } from '../../src/stores/progress-store';
import { useSM2Store } from '../../src/stores/sm2-store';
import { useErrorLogStore } from '../../src/stores/error-log-store';
import { Ionicons } from '@expo/vector-icons';
import { UILanguage, PracticeLanguage } from '../../src/types';
import { spanishPronouns, frenchPronouns, germanPronouns, englishPronouns } from '../../src/data/tenses';
import { exportDataAsCsv } from '../../src/utils/export-csv';
import { useDiagnosticStore } from '../../src/stores/diagnostic-store';
import { useProblemVerbsStore } from '../../src/stores/problem-verbs-store';
import { FlagIcon } from '../../src/components/ui/FlagIcon';

const UI_LANGUAGES: { id: UILanguage; label: string }[] = [
  { id: 'en', label: 'English' },
  { id: 'es', label: 'Español' },
  { id: 'fr', label: 'Français' },
  { id: 'de', label: 'Deutsch' },
];

const PRACTICE_LANGUAGES: { id: PracticeLanguage; label: string }[] = [
  { id: 'es', label: 'Español' },
  { id: 'fr', label: 'Français' },
  { id: 'de', label: 'Deutsch' },
  { id: 'en', label: 'English' },
];

export default function SettingsScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const uiLanguage = useSettingsStore((s) => s.uiLanguage);
  const practiceLanguage = useSettingsStore((s) => s.practiceLanguage);
  const setUILanguage = useSettingsStore((s) => s.setUILanguage);
  const setPracticeLanguage = useSettingsStore((s) => s.setPracticeLanguage);
  const router = useRouter();
  const resetLessonProgress = useLessonProgressStore((s) => s.resetLanguageProgress);
  const resetLegacyProgress = useProgressStore((s) => s.resetProgress);
  const resetSM2 = useSM2Store((s) => s.resetLanguage);
  const resetErrorLog = useErrorLogStore((s) => s.resetLanguage);
  const resetDiagnostic = useDiagnosticStore((s) => s.resetLanguage);
  const resetProblemVerbs = useProblemVerbsStore((s) => s.resetLanguage);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [practiceDropdownOpen, setPracticeDropdownOpen] = useState(false);
  const [resetConfirmVisible, setResetConfirmVisible] = useState(false);

  const exerciseCount = useSettingsStore((s) => s.exerciseCount);
  const setExerciseCount = useSettingsStore((s) => s.setExerciseCount);
  const verbExerciseCount = useSettingsStore((s) => s.verbExerciseCount);
  const setVerbExerciseCount = useSettingsStore((s) => s.setVerbExerciseCount);
  const soundEnabled = useSettingsStore((s) => s.soundEnabled);
  const setSoundEnabled = useSettingsStore((s) => s.setSoundEnabled);
  const accentMode = useSettingsStore((s) => s.accentMode);
  const setAccentMode = useSettingsStore((s) => s.setAccentMode);
  const pronounFilter = useSettingsStore((s) => s.pronounFilter)[practiceLanguage];
  const setPronounFilter = useSettingsStore((s) => s.setPronounFilter);
  const pronounsForLang: Record<PracticeLanguage, string[]> = {
    es: spanishPronouns,
    fr: frenchPronouns,
    de: germanPronouns,
    en: englishPronouns,
  };
  const allPronouns = pronounsForLang[practiceLanguage];
  const selectedLang = UI_LANGUAGES.find((l) => l.id === uiLanguage);

  const handleSelect = (id: UILanguage) => {
    setUILanguage(id);
    setDropdownOpen(false);
  };

  const handleExport = async () => {
    try {
      await exportDataAsCsv(practiceLanguage);
    } catch (e) {
      Alert.alert('Export', t('common.exportFailed'));
    }
  };

  const handleReset = () => {
    resetLessonProgress(practiceLanguage);
    resetLegacyProgress(practiceLanguage);
    resetSM2(practiceLanguage);
    resetErrorLog(practiceLanguage);
    resetDiagnostic(practiceLanguage);
    resetProblemVerbs(practiceLanguage);
    useLevelStore.setState({
      currentLevel: 'A1',
      selfAssessedLevel: null,
      placementTestCompleted: false,
      placementTestScore: {},
    });
    useSettingsStore.setState({
      onboarded: false,
      onboardingStep: 'language',
    });
    setResetConfirmVisible(false);
    router.replace('/onboarding/language');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Display Language Dropdown */}
        <View style={styles.section}>
          <Text style={[typography.captionBold, { color: colors.textMuted, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 }]}>
            {t('settings.displayLanguage')}
          </Text>
          <TouchableOpacity
            style={[styles.dropdown, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => setDropdownOpen(true)}
            activeOpacity={0.7}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              {selectedLang && <FlagIcon code={selectedLang.id} size={22} />}
              <Text style={[typography.body, { color: colors.text }]}>{selectedLang?.label}</Text>
            </View>
            <Ionicons name="chevron-down" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Practice Language Dropdown */}
        <View style={styles.section}>
          <Text style={[typography.captionBold, { color: colors.textMuted, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 }]}>
            {t('settings.practiceLanguage', { defaultValue: 'Practice Language' })}
          </Text>
          <TouchableOpacity
            style={[styles.dropdown, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => setPracticeDropdownOpen(true)}
            activeOpacity={0.7}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <FlagIcon code={practiceLanguage} size={22} />
              <Text style={[typography.body, { color: colors.text }]}>
                {PRACTICE_LANGUAGES.find((l) => l.id === practiceLanguage)?.label}
              </Text>
            </View>
            <Ionicons name="chevron-down" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Exercise Count */}
        <View style={styles.section}>
          <Text style={[typography.captionBold, { color: colors.textMuted, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 }]}>
            {t('settings.exerciseCount')}
          </Text>
          <View style={styles.toggleRow}>
            {([10, 20] as const).map((count) => (
              <TouchableOpacity
                key={count}
                style={[
                  styles.toggleOption,
                  {
                    backgroundColor: exerciseCount === count ? colors.primary : colors.card,
                    borderColor: exerciseCount === count ? colors.primary : colors.border,
                  },
                ]}
                onPress={() => setExerciseCount(count)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    typography.bodyBold,
                    { color: exerciseCount === count ? '#fff' : colors.text },
                  ]}
                >
                  {count}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Verb Exercise Count */}
        <View style={styles.section}>
          <Text style={[typography.captionBold, { color: colors.textMuted, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 }]}>
            {t('settings.verbExerciseCount')}
          </Text>
          <View style={styles.toggleRow}>
            {([10, 20, 30] as const).map((count) => (
              <TouchableOpacity
                key={count}
                style={[
                  styles.toggleOption,
                  {
                    backgroundColor: verbExerciseCount === count ? colors.primary : colors.card,
                    borderColor: verbExerciseCount === count ? colors.primary : colors.border,
                  },
                ]}
                onPress={() => setVerbExerciseCount(count)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    typography.bodyBold,
                    { color: verbExerciseCount === count ? '#fff' : colors.text },
                  ]}
                >
                  {count}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Sound Toggle */}
        <View style={styles.section}>
          <Text style={[typography.captionBold, { color: colors.textMuted, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 }]}>
            {t('settings.sounds', { defaultValue: 'Sounds' })}
          </Text>
          <TouchableOpacity
            style={[styles.soundToggle, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => setSoundEnabled(!soundEnabled)}
            activeOpacity={0.7}
          >
            <Ionicons
              name={soundEnabled ? 'volume-high-outline' : 'volume-mute-outline'}
              size={22}
              color={soundEnabled ? colors.primary : colors.textMuted}
            />
            <Text style={[typography.body, { color: colors.text, flex: 1, marginLeft: 12 }]}>
              {soundEnabled
                ? t('settings.soundOn', { defaultValue: 'On' })
                : t('settings.soundOff', { defaultValue: 'Off' })
              }
            </Text>
            <View style={[styles.toggleDot, { backgroundColor: soundEnabled ? colors.success : colors.textMuted }]} />
          </TouchableOpacity>
        </View>

        {/* Accent Strictness */}
        <View style={styles.section}>
          <Text style={[typography.captionBold, { color: colors.textMuted, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 }]}>
            {t('settings.accentMode', { defaultValue: 'Accent Strictness' })}
          </Text>
          <View style={styles.toggleRow}>
            {(['loose', 'strict'] as const).map((mode) => (
              <TouchableOpacity
                key={mode}
                style={[
                  styles.toggleOption,
                  {
                    backgroundColor: accentMode === mode ? colors.primary : colors.card,
                    borderColor: accentMode === mode ? colors.primary : colors.border,
                  },
                ]}
                onPress={() => setAccentMode(mode)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    typography.bodyBold,
                    { color: accentMode === mode ? '#fff' : colors.text },
                  ]}
                >
                  {mode === 'loose'
                    ? t('settings.accentLoose', { defaultValue: 'Tolerant' })
                    : t('settings.accentStrict', { defaultValue: 'Strict' })
                  }
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 6 }]}>
            {accentMode === 'strict'
              ? t('settings.accentStrictDesc', { defaultValue: 'Accents must be correct' })
              : t('settings.accentLooseDesc', { defaultValue: 'Accepts answers without accents (with warning)' })
            }
          </Text>
        </View>

        {/* Pronoun Filter */}
        <View style={styles.section}>
          <Text style={[typography.captionBold, { color: colors.textMuted, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 }]}>
            {t('verb.filterPersons', { defaultValue: 'Filter Persons' })}
          </Text>
          <View style={styles.toggleRow}>
            <TouchableOpacity
              style={[
                styles.toggleOption,
                {
                  backgroundColor: pronounFilter.length === 0 ? colors.primary : colors.card,
                  borderColor: pronounFilter.length === 0 ? colors.primary : colors.border,
                },
              ]}
              onPress={() => setPronounFilter(practiceLanguage, [])}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  typography.bodyBold,
                  { color: pronounFilter.length === 0 ? '#fff' : colors.textSecondary },
                ]}
              >
                {t('verb.allPersons', { defaultValue: 'All' })}
              </Text>
            </TouchableOpacity>
            {allPronouns.map((p) => {
              const active = pronounFilter.includes(p);
              return (
                <TouchableOpacity
                  key={p}
                  style={[
                    styles.toggleOption,
                    {
                      backgroundColor: active ? colors.primary : colors.card,
                      borderColor: active ? colors.primary : colors.border,
                    },
                  ]}
                  onPress={() => {
                    const next = active
                      ? pronounFilter.filter((x) => x !== p)
                      : [...pronounFilter, p];
                    setPronounFilter(practiceLanguage, next);
                  }}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      typography.bodyBold,
                      { color: active ? '#fff' : colors.text },
                    ]}
                  >
                    {p}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
          <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 6 }]}>
            {pronounFilter.length === 0
              ? t('settings.pronounFilterAllDesc', { defaultValue: 'All persons included in exercises' })
              : t('settings.pronounFilterActiveDesc', { defaultValue: 'Only selected persons appear in conjugation exercises' })
            }
          </Text>
        </View>

        {/* Export */}
        <View style={styles.section}>
          <TouchableOpacity
            style={[styles.exportButton, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={handleExport}
            activeOpacity={0.7}
          >
            <Ionicons name="download-outline" size={20} color={colors.primary} />
            <Text style={[typography.bodyBold, { color: colors.primary, marginLeft: 8 }]}>
              {t('settings.exportData', { defaultValue: 'Export Data (CSV)' })}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Reset Button */}
        <View style={styles.section}>
          <TouchableOpacity
            style={[styles.resetButton, { borderColor: colors.error }]}
            onPress={() => setResetConfirmVisible(true)}
            activeOpacity={0.7}
          >
            <Ionicons name="trash-outline" size={20} color={colors.error} />
            <Text style={[typography.bodyBold, { color: colors.error, marginLeft: 8 }]}>
              {t('settings.resetProgress')}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Reset Confirmation Modal */}
      <Modal visible={resetConfirmVisible} transparent animationType="fade" onRequestClose={() => setResetConfirmVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={[styles.confirmModal, { backgroundColor: colors.card }]}>
            <Text style={[typography.h3, { color: colors.text, textAlign: 'center', marginBottom: 8 }]}>
              {t('settings.resetConfirmTitle')}
            </Text>
            <Text style={[typography.body, { color: colors.textSecondary, textAlign: 'center', marginBottom: 24 }]}>
              {t('settings.resetConfirmMessage')}
            </Text>
            <View style={styles.confirmButtons}>
              <TouchableOpacity
                style={[styles.confirmBtn, { backgroundColor: colors.background, borderColor: colors.border, borderWidth: 1 }]}
                onPress={() => setResetConfirmVisible(false)}
                activeOpacity={0.7}
              >
                <Text style={[typography.bodyBold, { color: colors.text }]}>{t('settings.resetCancel')}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.confirmBtn, { backgroundColor: colors.error }]}
                onPress={handleReset}
                activeOpacity={0.7}
              >
                <Text style={[typography.bodyBold, { color: '#fff' }]}>{t('settings.resetConfirm')}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* UI Language Dropdown Modal */}
      <Modal visible={dropdownOpen} transparent animationType="fade" onRequestClose={() => setDropdownOpen(false)}>
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setDropdownOpen(false)}>
          <View style={[styles.modalContent, { backgroundColor: colors.card, borderColor: colors.border }]}>
            {UI_LANGUAGES.map((lang, index) => (
              <TouchableOpacity
                key={lang.id}
                style={[
                  styles.modalRow,
                  index < UI_LANGUAGES.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.border },
                ]}
                onPress={() => handleSelect(lang.id)}
                activeOpacity={0.7}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <FlagIcon code={lang.id} size={22} />
                  <Text style={[typography.body, { color: colors.text }]}>{lang.label}</Text>
                </View>
                {uiLanguage === lang.id && (
                  <Ionicons name="checkmark" size={20} color={colors.primary} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Practice Language Dropdown Modal */}
      <Modal visible={practiceDropdownOpen} transparent animationType="fade" onRequestClose={() => setPracticeDropdownOpen(false)}>
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setPracticeDropdownOpen(false)}>
          <View style={[styles.modalContent, { backgroundColor: colors.card, borderColor: colors.border }]}>
            {PRACTICE_LANGUAGES.map((lang, index) => (
              <TouchableOpacity
                key={lang.id}
                style={[
                  styles.modalRow,
                  index < PRACTICE_LANGUAGES.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.border },
                ]}
                onPress={() => {
                  setPracticeLanguage(lang.id);
                  setPracticeDropdownOpen(false);
                }}
                activeOpacity={0.7}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <FlagIcon code={lang.id as any} size={22} />
                  <Text style={[typography.body, { color: colors.text }]}>{lang.label}</Text>
                </View>
                {practiceLanguage === lang.id && (
                  <Ionicons name="checkmark" size={20} color={colors.primary} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingBottom: 32 },
  section: {
    paddingHorizontal: 24,
    marginTop: 24,
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  toggleRow: {
    flexDirection: 'row',
    gap: 12,
  },
  toggleOption: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    borderWidth: 1,
    paddingVertical: 14,
  },
  soundToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  toggleDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  exportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    borderWidth: 1,
    paddingVertical: 14,
  },
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    borderWidth: 1,
    paddingVertical: 14,
  },
  confirmModal: {
    width: '85%',
    borderRadius: 16,
    padding: 24,
  },
  confirmButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  confirmBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '80%',
    borderRadius: 14,
    borderWidth: 1,
    overflow: 'hidden',
  },
  modalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
});
