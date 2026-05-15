import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme';
import { typography } from '../../theme/typography';
import { Verb, UILanguage } from '../../types';

interface Props {
  verb: Verb;
  uiLanguage: UILanguage;
  isMarked?: boolean;
  onPress: () => void;
}

export function VerbCard({ verb, uiLanguage, isMarked, onPress }: Props) {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      style={[styles.row, { borderBottomColor: colors.border }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.left}>
        <View style={styles.nameRow}>
          <Text style={[styles.infinitive, { color: colors.text }]}>
            {verb.infinitive}
          </Text>
          {verb.isIrregular && (
            <View style={[styles.badge, { backgroundColor: colors.warning + '20' }]}>
              <Text style={[styles.badgeText, { color: colors.warning }]}>irr.</Text>
            </View>
          )}
        </View>
        <Text style={[styles.translation, { color: colors.textSecondary }]} numberOfLines={1}>
          {verb.translation[uiLanguage]}
        </Text>
      </View>
      <View style={styles.right}>
        {isMarked && (
          <Ionicons name="bookmark" size={16} color={colors.primary} style={styles.bookmark} />
        )}
        <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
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
  badge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  translation: {
    fontSize: 13,
    marginTop: 2,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  bookmark: {
    marginRight: 4,
  },
});
