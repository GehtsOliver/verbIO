import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme';
import { typography } from '../../theme/typography';
import type { VocabItem } from '../../types/vocab';

interface Props {
  item: VocabItem;
  onDelete?: (key: string) => void;
}

export function VocabRow({ item, onDelete }: Props) {
  const { colors } = useTheme();

  const easeColor = item.easeFactor < 2.0 ? colors.error
    : item.easeFactor < 2.5 ? '#F59E0B'
    : colors.success;

  return (
    <View style={[styles.row, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={[styles.easeDot, { backgroundColor: easeColor }]} />
      <View style={styles.content}>
        <Text style={[typography.bodyBold, { color: colors.text }]} numberOfLines={1}>
          {item.word}
        </Text>
        <Text style={[typography.caption, { color: colors.textMuted }]} numberOfLines={1}>
          {item.translation || '—'}
        </Text>
      </View>
      <Ionicons
        name={item.source === 'lookup' ? 'eye-outline' : 'close-circle-outline'}
        size={16}
        color={colors.textMuted}
        style={styles.sourceIcon}
      />
      {onDelete && (
        <TouchableOpacity onPress={() => onDelete(item.key)} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Ionicons name="trash-outline" size={18} color={colors.textMuted} />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 8,
  },
  easeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  sourceIcon: {
    marginRight: 12,
  },
});
