import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Modal, Alert, Platform } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'expo-router';
import { useTheme } from '../../src/theme';
import { typography } from '../../src/theme/typography';
import { useSettingsStore } from '../../src/stores/settings-store';
import { useLevelStore } from '../../src/stores/level-store';
import { useLessonProgressStore } from '../../src/stores/lesson-progress-store';
import { useProgressStore } from '../../src/stores/progress-store';
import { useTenseMasteryStore } from '../../src/stores/tense-mastery-store';
import { useVerbRepeatStore } from '../../src/stores/verb-repeat-store';
import { useXPStore } from '../../src/stores/xp-store';
import { Ionicons } from '@expo/vector-icons';
import { UILanguage, PracticeLanguage, CEFRLevel } from '../../src/types';

const UI_LANGUAGES: { id: UILanguage; label: string }[] = [
  { id: 'en', label: 'English' },
  { id: 'es', label: 'Español' },
  { id: 'fr', label: 'Français' },
  { id: 'de', label: 'Deutsch' },
];

const PRACTICE_LANGUAGES: { id: PracticeLanguage; flag: string; label: string }[] = [
  { id: 'es', flag: '🇪🇸', label: 'Español' },
  { id: 'fr', flag: '🇫🇷', label: 'Français' },
  { id: 'de', flag: '🇩🇪', label: 'Deutsch' },
  { id: 'en', flag: '🇬🇧', label: 'English' },
];

const LEVEL_NAMES: Record<CEFRLevel, string> = {
  A1: 'Beginner',
  A2: 'Elementary',
  B1: 'Intermediate',
  B2: 'Upper Intermediate',
  C1: 'Advanced',
  C2: 'Mastery',
};

export default function SettingsScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const uiLanguage = useSettingsStore((s) => s.uiLanguage);
  const practiceLanguage = useSettingsStore((s) => s.practiceLanguage);
  const setUILanguage = useSettingsStore((s) => s.setUILanguage);
  const currentLevel = useLevelStore((s) => s.currentLevel);
  const router = useRouter();
  const resetLessonProgress = useLessonProgressStore((s) => s.resetLanguageProgress);
  const resetLegacyProgress = useProgressStore((s) => s.resetProgress);
  const resetTenseMastery = useTenseMasteryStore((s) => s.resetLanguage);
  const resetVerbRepeat = useVerbRepeatStore((s) => s.resetLanguage);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [resetConfirmVisible, setResetConfirmVisible] = useState(false);

  const exerciseCount = useSettingsStore((s) => s.exerciseCount);
  const setExerciseCount = useSettingsStore((s) => s.setExerciseCount);
  const soundEnabled = useSettingsStore((s) => s.soundEnabled);
  const setSoundEnabled = useSettingsStore((s) => s.setSoundEnabled);
  const dailyGoal = useXPStore((s) => s.dailyGoal);
  const setDailyGoal = useXPStore((s) => s.setDailyGoal);
  const selectedLang = UI_LANGUAGES.find((l) => l.id === uiLanguage);

  const handleSelect = (id: UILanguage) => {
    setUILanguage(id);
    setDropdownOpen(false);
  };

  const handleReset = () => {
    // Reset all stores
    resetLessonProgress(practiceLanguage);
    resetLegacyProgress(practiceLanguage);
    resetTenseMastery(practiceLanguage);
    resetVerbRepeat(practiceLanguage);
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
        {/* Level Info */}
        <View style={styles.section}>
          <Text style={[typography.captionBold, { color: colors.textMuted, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 }]}>
            {t('settings.level')}
          </Text>
          <View style={[styles.infoCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.levelBadge, { backgroundColor: colors.primaryLight }]}>
              <Text style={[styles.levelText, { color: colors.primary }]}>{currentLevel}</Text>
            </View>
            <View style={styles.infoText}>
              <Text style={[typography.bodyBold, { color: colors.text }]}>{LEVEL_NAMES[currentLevel]}</Text>
              <Text style={[typography.caption, { color: colors.textSecondary }]}>
                {PRACTICE_LANGUAGES.find((l) => l.id === practiceLanguage)?.flag}{' '}
                {PRACTICE_LANGUAGES.find((l) => l.id === practiceLanguage)?.label}
              </Text>
            </View>
          </View>
        </View>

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
            <Text style={[typography.body, { color: colors.text }]}>{selectedLang?.label}</Text>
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

        {/* Daily Goal */}
        <View style={styles.section}>
          <Text style={[typography.captionBold, { color: colors.textMuted, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 }]}>
            {t('settings.dailyGoal', { defaultValue: 'Daily Goal (XP)' })}
          </Text>
          <View style={styles.toggleRow}>
            {([50, 100, 150, 200] as const).map((goal) => (
              <TouchableOpacity
                key={goal}
                style={[
                  styles.toggleOption,
                  {
                    backgroundColor: dailyGoal === goal ? colors.xp : colors.card,
                    borderColor: dailyGoal === goal ? colors.xp : colors.border,
                  },
                ]}
                onPress={() => setDailyGoal(goal)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    typography.bodyBold,
                    { color: dailyGoal === goal ? '#000' : colors.text },
                  ]}
                >
                  {goal}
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

      {/* Dropdown Modal */}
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
                <Text style={[typography.body, { color: colors.text }]}>{lang.label}</Text>
                {uiLanguage === lang.id && (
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
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
  },
  levelBadge: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  levelText: {
    fontSize: 20,
    fontWeight: '800',
  },
  infoText: {
    flex: 1,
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
