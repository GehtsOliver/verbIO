import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../src/theme';
import { typography } from '../../src/theme/typography';
import { Button } from '../../src/components/ui/Button';
import { useSettingsStore } from '../../src/stores/settings-store';
import { useExerciseStore } from '../../src/stores/exercise-store';
import { getTenseGroupsForLanguage, TenseGroup } from '../../src/data/tenses';
import { generateExercises } from '../../src/engine/exercise-generator';
import { Tense } from '../../src/types';
import { Ionicons } from '@expo/vector-icons';

export default function TenseSelectionScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  const practiceLanguage = useSettingsStore((s) => s.practiceLanguage);
  const uiLanguage = useSettingsStore((s) => s.uiLanguage);
  const startSession = useExerciseStore((s) => s.startSession);

  const [selectedGroup, setSelectedGroup] = useState<TenseGroup | null>(null);
  const [selectedTenses, setSelectedTenses] = useState<Set<Tense>>(new Set());

  const groups = getTenseGroupsForLanguage(practiceLanguage);

  function toggleTense(tense: Tense) {
    setSelectedTenses((prev) => {
      const next = new Set(prev);
      if (next.has(tense)) {
        next.delete(tense);
      } else {
        next.add(tense);
      }
      return next;
    });
  }

  function handleStart() {
    const tenseArray = Array.from(selectedTenses);
    const exercises = generateExercises(practiceLanguage, uiLanguage, tenseArray, 10);
    startSession(exercises, tenseArray);
    router.push('/mode-a/exercise');
  }

  function handleBack() {
    if (selectedGroup) {
      setSelectedGroup(null);
    } else {
      router.back();
    }
  }

  // Tense detail view inside a category
  if (selectedGroup) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </TouchableOpacity>

          <Text style={[typography.h2, { color: colors.text, marginBottom: 4 }]}>
            {selectedGroup.label[practiceLanguage]}
          </Text>
          <Text style={[typography.caption, { color: colors.textSecondary, marginBottom: 20 }]}>
            {t('tenseSelection.subtitle')}
          </Text>

          <View style={[styles.listCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            {selectedGroup.tenses.map((tense, i) => {
              const isSelected = selectedTenses.has(tense.id);
              return (
                <TouchableOpacity
                  key={tense.id}
                  style={[
                    styles.tenseItem,
                    isSelected && { backgroundColor: colors.primaryLight },
                    i < selectedGroup.tenses.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.border },
                  ]}
                  onPress={() => toggleTense(tense.id)}
                  activeOpacity={0.7}
                >
                  <Text style={[typography.body, { color: colors.text, flex: 1 }]}>
                    {tense.label[practiceLanguage]}
                  </Text>
                  <Ionicons
                    name={isSelected ? 'checkmark-circle' : 'ellipse-outline'}
                    size={22}
                    color={isSelected ? colors.primary : colors.textMuted}
                  />
                </TouchableOpacity>
              );
            })}
          </View>
        </ScrollView>

        <View style={styles.footer}>
          {selectedTenses.size === 0 ? (
            <Text style={[typography.caption, { color: colors.textMuted, textAlign: 'center', marginBottom: 8 }]}>
              {t('tenseSelection.selectAtLeastOne')}
            </Text>
          ) : null}
          <Button
            title={`${t('tenseSelection.startDrill')} (${selectedTenses.size})`}
            onPress={handleStart}
            disabled={selectedTenses.size === 0}
          />
        </View>
      </SafeAreaView>
    );
  }

  // Category overview
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>

        <Text style={[typography.h2, { color: colors.text, marginBottom: 4 }]}>
          {t('tenseSelection.title')}
        </Text>
        <Text style={[typography.caption, { color: colors.textSecondary, marginBottom: 20 }]}>
          {t('tenseSelection.subtitle')}
        </Text>

        <View style={styles.categoryList}>
          {groups.map((group) => {
            const groupTenseIds = group.tenses.map((td) => td.id);
            const selectedCount = groupTenseIds.filter((id) => selectedTenses.has(id)).length;

            return (
              <View key={group.label.en} style={[styles.categoryItem, { backgroundColor: colors.surface, borderColor: selectedCount > 0 ? colors.primary : colors.border }]}>
                <TouchableOpacity
                  style={styles.categoryContent}
                  onPress={() => setSelectedGroup(group)}
                  activeOpacity={0.7}
                >
                  <View style={{ flex: 1 }}>
                    <Text style={[typography.bodyBold, { color: colors.text }]}>
                      {group.label[practiceLanguage]}
                    </Text>
                    <Text style={[typography.small, { color: colors.textMuted, marginTop: 2 }]}>
                      {group.tenses.length === 1
                        ? group.tenses[0].label[practiceLanguage]
                        : `${group.tenses.length} ${t('common.tensesForms').toLowerCase()}`}
                    </Text>
                  </View>
                  {selectedCount > 0 && (
                    <View style={[styles.countBadge, { backgroundColor: colors.primary }]}>
                      <Text style={styles.countBadgeText}>{selectedCount}</Text>
                    </View>
                  )}
                  <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.selectAllButton, { borderLeftWidth: 1, borderLeftColor: colors.border }]}
                  onPress={() => {
                    setSelectedTenses((prev) => {
                      const next = new Set(prev);
                      const allSelected = groupTenseIds.every((id) => prev.has(id));
                      groupTenseIds.forEach((id) => {
                        if (allSelected) {
                          next.delete(id);
                        } else {
                          next.add(id);
                        }
                      });
                      return next;
                    });
                  }}
                  activeOpacity={0.7}
                >
                  <Ionicons
                    name={groupTenseIds.every((id) => selectedTenses.has(id)) ? 'checkmark-done' : 'shuffle'}
                    size={20}
                    color={groupTenseIds.every((id) => selectedTenses.has(id)) ? colors.primary : colors.textMuted}
                  />
                </TouchableOpacity>
              </View>
            );
          })}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        {selectedTenses.size === 0 ? (
          <Text style={[typography.caption, { color: colors.textMuted, textAlign: 'center', marginBottom: 8 }]}>
            {t('tenseSelection.selectAtLeastOne')}
          </Text>
        ) : null}
        <Button
          title={`${t('tenseSelection.startDrill')} (${selectedTenses.size})`}
          onPress={handleStart}
          disabled={selectedTenses.size === 0}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingHorizontal: 24, paddingTop: 12, paddingBottom: 16 },
  backButton: { marginBottom: 16, width: 40 },
  categoryList: { gap: 10 },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1.5,
    overflow: 'hidden',
  },
  categoryContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  selectAllButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
    alignSelf: 'stretch',
  },
  countBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  countBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
  listCard: {
    borderRadius: 12,
    borderWidth: 1,
    overflow: 'hidden',
  },
  tenseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  footer: { paddingHorizontal: 24, paddingBottom: 32 },
});
