import React, { useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Swipeable } from 'react-native-gesture-handler';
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
  const swipeRef = useRef<Swipeable>(null);

  const easeColor = item.easeFactor < 2.0 ? colors.error
    : item.easeFactor < 2.5 ? '#F59E0B'
    : colors.success;

  const renderRightActions = () => (
    <TouchableOpacity
      style={styles.deleteButton}
      activeOpacity={0.7}
      onPress={() => {
        swipeRef.current?.close();
        onDelete?.(item.key);
      }}
    >
      <Ionicons name="trash-outline" size={22} color="#fff" />
    </TouchableOpacity>
  );

  const row = (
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
      />
    </View>
  );

  if (!onDelete) return row;

  return (
    <Swipeable
      ref={swipeRef}
      renderRightActions={renderRightActions}
      rightThreshold={40}
      overshootRight={false}
    >
      {row}
    </Swipeable>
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
    marginRight: 8,
  },
  deleteButton: {
    width: 72,
    backgroundColor: '#EF4444',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
    marginBottom: 8,
  },
});
