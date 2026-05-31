import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme';
import { typography } from '../../theme/typography';
import { CEFRLevel } from '../../types';
import { LEVEL_COLORS } from '../../theme/colors';
import { useTranslation } from 'react-i18next';
import { SpecialFilter } from '../../stores/settings-store';

export type { SpecialFilter };

const LEVELS: (CEFRLevel | null)[] = [null, 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

interface Props {
  selectedLevel: CEFRLevel | null;
  onSelectLevel: (level: CEFRLevel | null) => void;
  specialFilter: SpecialFilter;
  onSelectSpecial: (filter: SpecialFilter) => void;
  searchActive?: boolean;
  onSearchToggle?: () => void;
  showRecommended?: boolean;
  favoritesCount?: number;
  diagnosticLevel?: string;
}

export function CEFRFilterBar({ selectedLevel, onSelectLevel, specialFilter, onSelectSpecial, searchActive, onSearchToggle, showRecommended, favoritesCount, diagnosticLevel }: Props) {
  const { colors, isDark } = useTheme();
  const { t } = useTranslation();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const userLevel = diagnosticLevel?.replace('+', '') as CEFRLevel | undefined;

  const displayLabel = selectedLevel ?? t('common.all', { defaultValue: 'All' });

  const handleLevelSelect = (level: CEFRLevel | null) => {
    onSelectLevel(level);
    setDropdownOpen(false);
  };

  return (
    <View style={styles.wrapper}>
      <TouchableOpacity
        style={[
          styles.dropdown,
          {
            backgroundColor: selectedLevel ? (LEVEL_COLORS[selectedLevel] ?? colors.primary) : colors.surface,
            borderColor: selectedLevel ? (LEVEL_COLORS[selectedLevel] ?? colors.primary) : colors.border,
          },
        ]}
        onPress={() => setDropdownOpen(true)}
        activeOpacity={0.7}
      >
        <Text
          style={[
            typography.captionBold,
            { color: selectedLevel ? '#fff' : colors.text },
          ]}
        >
          {displayLabel}
        </Text>
        <Ionicons
          name="chevron-down"
          size={14}
          color={selectedLevel ? '#fff' : colors.textSecondary}
          style={{ marginLeft: 4 }}
        />
      </TouchableOpacity>

      <View style={styles.spacer} />

      {showRecommended && (
        <TouchableOpacity
          style={[
            styles.iconButton,
            {
              backgroundColor: specialFilter === 'recommended' ? colors.error + '20' : colors.surface,
              borderColor: specialFilter === 'recommended' ? colors.error : colors.border,
            },
          ]}
          onPress={() => onSelectSpecial(specialFilter === 'recommended' ? null : 'recommended')}
          activeOpacity={0.7}
        >
          <Ionicons
            name="fitness"
            size={16}
            color={specialFilter === 'recommended' ? colors.error : colors.textSecondary}
          />
        </TouchableOpacity>
      )}

      <TouchableOpacity
        style={[
          styles.iconButton,
          {
            backgroundColor: specialFilter === 'favorites' ? colors.warning + '20' : colors.surface,
            borderColor: specialFilter === 'favorites' ? colors.warning : colors.border,
          },
        ]}
        onPress={() => onSelectSpecial(specialFilter === 'favorites' ? null : 'favorites')}
        activeOpacity={0.7}
      >
        <Ionicons
          name={specialFilter === 'favorites' ? 'bookmark' : 'bookmark-outline'}
          size={16}
          color={specialFilter === 'favorites' ? colors.warning : colors.textSecondary}
        />
      </TouchableOpacity>

      {onSearchToggle && (
        <TouchableOpacity
          onPress={onSearchToggle}
          hitSlop={8}
          style={[
            styles.iconButton,
            {
              backgroundColor: searchActive ? colors.primary + '20' : colors.surface,
              borderColor: searchActive ? colors.primary : colors.border,
            },
          ]}
        >
          <Ionicons
            name={searchActive ? 'close' : 'search'}
            size={16}
            color={searchActive ? colors.primary : colors.textSecondary}
          />
        </TouchableOpacity>
      )}

      <Modal
        visible={dropdownOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setDropdownOpen(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setDropdownOpen(false)}
        >
          <View style={[styles.dropdownMenu, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            {LEVELS.map((level) => {
              const isActive = selectedLevel === level;
              const isUserLevel = level != null && level === userLevel;
              const chipColor = level ? LEVEL_COLORS[level] : colors.primary;
              const label = level ?? t('common.all', { defaultValue: 'All Levels' });

              return (
                <TouchableOpacity
                  key={String(label)}
                  style={[
                    styles.dropdownItem,
                    isActive && { backgroundColor: chipColor + '30' },
                    isUserLevel && !isActive && { backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.03)' },
                  ]}
                  onPress={() => handleLevelSelect(level)}
                  activeOpacity={0.7}
                >
                  {level && (
                    <View style={[styles.levelDot, { backgroundColor: chipColor }]} />
                  )}
                  <Text
                    style={[
                      styles.dropdownItemText,
                      { color: isActive ? chipColor : colors.text },
                      isActive && { fontWeight: '700' },
                    ]}
                  >
                    {label}
                  </Text>
                  {isUserLevel && (
                    <View style={[styles.userLevelBadge, { backgroundColor: chipColor + '25', borderColor: chipColor + '50' }]}>
                      <Text style={[styles.userLevelBadgeText, { color: chipColor }]}>
                        {t('common.yourLevel', { defaultValue: 'Your level' })}
                      </Text>
                    </View>
                  )}
                  {isActive && (
                    <Ionicons name="checkmark-circle" size={18} color={chipColor} style={{ marginLeft: isUserLevel ? 6 : 'auto' }} />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    maxWidth: 640,
    width: '100%',
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 8,
  },
  spacer: {
    flex: 1,
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 16,
    borderWidth: 1,
  },
  iconButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'flex-start',
    paddingTop: 120,
    paddingHorizontal: 32,
  },
  dropdownMenu: {
    borderRadius: 14,
    borderWidth: 1,
    paddingVertical: 6,
    maxWidth: 280,
    alignSelf: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 12,
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    gap: 10,
  },
  dropdownItemText: {
    fontSize: 15,
    fontWeight: '500',
  },
  levelDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  userLevelBadge: {
    marginLeft: 'auto',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    borderWidth: 1,
  },
  userLevelBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },
});
