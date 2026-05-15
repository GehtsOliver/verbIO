import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme';
import { typography } from '../../theme/typography';
import { CEFRLevel } from '../../types';
import { LEVEL_COLORS } from '../../theme/colors';
import { useTranslation } from 'react-i18next';

export type FilterValue = CEFRLevel | 'recommended' | null;

const LEVELS: (CEFRLevel | null)[] = [null, 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

interface Props {
  selected: FilterValue;
  onSelect: (level: FilterValue) => void;
  searchActive?: boolean;
  onSearchToggle?: () => void;
  showRecommended?: boolean;
}

export function CEFRFilterBar({ selected, onSelect, searchActive, onSearchToggle, showRecommended }: Props) {
  const { colors } = useTheme();
  const { t } = useTranslation();

  return (
    <View style={styles.wrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.container}
        style={styles.scroll}
      >
        {LEVELS.map((level) => {
          const isActive = selected === level;
          const chipColor = level ? LEVEL_COLORS[level] : colors.primary;
          const label = level ?? t('common.all', { defaultValue: 'All' });

          return (
            <TouchableOpacity
              key={label}
              style={[
                styles.chip,
                {
                  backgroundColor: isActive ? chipColor : colors.surface,
                  borderColor: isActive ? chipColor : colors.border,
                },
              ]}
              onPress={() => onSelect(level)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  typography.captionBold,
                  { color: isActive ? '#fff' : colors.textSecondary },
                ]}
              >
                {label}
              </Text>
            </TouchableOpacity>
          );
        })}

        {showRecommended && (
          <TouchableOpacity
            style={[
              styles.chip,
              {
                backgroundColor: selected === 'recommended' ? colors.error : colors.surface,
                borderColor: selected === 'recommended' ? colors.error : colors.border,
              },
            ]}
            onPress={() => onSelect('recommended')}
            activeOpacity={0.7}
          >
            <View style={styles.recommendedChip}>
              <Ionicons
                name="fitness"
                size={13}
                color={selected === 'recommended' ? '#fff' : colors.error}
                style={{ marginRight: 4 }}
              />
              <Text
                style={[
                  typography.captionBold,
                  { color: selected === 'recommended' ? '#fff' : colors.error },
                ]}
              >
                {t('home.recommended', { defaultValue: 'Recommended' })}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      </ScrollView>

      {onSearchToggle && (
        <TouchableOpacity
          onPress={onSearchToggle}
          hitSlop={8}
          style={[
            styles.searchButton,
            { backgroundColor: searchActive ? colors.primary + '18' : colors.surface },
          ]}
        >
          <Ionicons
            name={searchActive ? 'close' : 'search'}
            size={18}
            color={searchActive ? colors.primary : colors.textSecondary}
          />
        </TouchableOpacity>
      )}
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
  },
  scroll: {
    flex: 1,
  },
  container: {
    paddingLeft: 16,
    paddingRight: 8,
    paddingVertical: 10,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
  },
  recommendedChip: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
});
