import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme';
import { GrammarNode } from '../../types/grammar-tree';
import { LEVEL_COLORS } from '../../theme/colors';

interface Props {
  node: GrammarNode;
  depth: number;
  expanded: boolean;
  hasChildren: boolean;
  uiLanguage: 'en' | 'es' | 'fr' | 'de';
  onToggle: () => void;
  onDrill: () => void;
  onSprint?: () => void;
  onInfo?: () => void;
  onFavoriteToggle?: () => void;
  isFavorited?: boolean;
  topicCount?: number;
  isLast?: boolean;
}

export function GrammarNodeRow({
  node,
  depth,
  expanded,
  hasChildren,
  uiLanguage,
  onToggle,
  onDrill,
  onSprint,
  onInfo,
  onFavoriteToggle,
  isFavorited,
  topicCount,
  isLast,
}: Props) {
  const { colors } = useTheme();
  const isCategory = depth === 0;
  const levelColor = node.cefrLevel ? LEVEL_COLORS[node.cefrLevel] : undefined;

  if (isCategory) {
    return (
      <TouchableOpacity
        style={[styles.categoryRow, { backgroundColor: colors.surface }]}
        onPress={onToggle}
        activeOpacity={0.7}
      >
        <View style={styles.categoryLeft}>
          <Text style={[styles.categoryLabel, { color: colors.text }]} numberOfLines={2}>
            {node.label[uiLanguage]}
          </Text>
          {topicCount !== undefined && (
            <Text style={[styles.topicCount, { color: colors.textSecondary }]}>
              {topicCount}
            </Text>
          )}
        </View>
        <Ionicons
          name={expanded ? 'chevron-up' : 'chevron-down'}
          size={20}
          color={colors.textSecondary}
        />
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={[
        styles.topicRow,
        !isLast && { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border },
      ]}
      onPress={onDrill}
      activeOpacity={0.7}
    >
      <Text style={[styles.topicLabel, { color: colors.text }]} numberOfLines={1}>
        {node.label[uiLanguage]}
      </Text>

      {node.cefrLevel && (
        <View style={[styles.cefrBadge, { backgroundColor: (levelColor ?? colors.primary) + '18' }]}>
          <Text style={[styles.cefrText, { color: levelColor ?? colors.primary }]}>
            {node.cefrLevel}
          </Text>
        </View>
      )}

      {onFavoriteToggle && (
        <TouchableOpacity
          onPress={(e) => { e.stopPropagation(); onFavoriteToggle(); }}
          hitSlop={8}
          style={styles.actionButton}
        >
          <Ionicons
            name={isFavorited ? 'bookmark' : 'bookmark-outline'}
            size={17}
            color={isFavorited ? colors.warning : colors.textSecondary}
          />
        </TouchableOpacity>
      )}

      {onInfo && (
        <TouchableOpacity
          onPress={(e) => { e.stopPropagation(); onInfo(); }}
          hitSlop={8}
          style={styles.actionButton}
        >
          <Ionicons name="document-text-outline" size={17} color={colors.textSecondary} />
        </TouchableOpacity>
      )}

      {onSprint && node.drillModes.includes('conjugation') && (
        <TouchableOpacity
          onPress={(e) => { e.stopPropagation(); onSprint(); }}
          hitSlop={8}
          style={styles.actionButton}
        >
          <Ionicons name="flash" size={18} color={colors.warning} />
        </TouchableOpacity>
      )}

      <Ionicons name="play-circle" size={20} color={colors.primary} style={styles.playIcon} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  categoryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 10,
  },
  categoryLabel: {
    fontSize: 16,
    fontWeight: '700',
    flexShrink: 1,
  },
  topicCount: {
    fontSize: 13,
    fontWeight: '500',
  },
  topicRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 13,
  },
  topicLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
  },
  cefrBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    marginLeft: 8,
  },
  cefrText: {
    fontSize: 11,
    fontWeight: '700',
  },
  actionButton: {
    marginLeft: 10,
    padding: 2,
  },
  playIcon: {
    marginLeft: 10,
  },
});
