import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme';
import { typography } from '../../theme/typography';

type LessonStatus = 'completed' | 'active' | 'locked';

interface Props {
  order: number;
  title: string;
  description: string;
  status: LessonStatus;
  bestAccuracy?: number;
  hasExplanation?: boolean;
  isRecommended?: boolean;
  onPress: () => void;
  onNotesPress?: () => void;
}

export function LessonCard({ order, title, description, status, bestAccuracy, hasExplanation, isRecommended, onPress, onNotesPress }: Props) {
  const { colors } = useTheme();
  const isLocked = status === 'locked';
  const isCompleted = status === 'completed';
  const isActive = status === 'active';

  return (
    <TouchableOpacity
      style={[
        styles.card,
        {
          backgroundColor: isRecommended ? colors.warning + '10' : colors.card,
          borderColor: isRecommended ? colors.warning : isActive ? colors.primary : colors.border,
          borderWidth: isRecommended || isActive ? 2 : 1,
          opacity: isLocked ? 0.5 : 1,
        },
      ]}
      onPress={onPress}
      activeOpacity={isLocked ? 1 : 0.7}
      disabled={isLocked}
    >
      <View style={[
        styles.orderBadge,
        {
          backgroundColor: isCompleted ? colors.successLight : isActive ? colors.primaryLight : colors.surface,
        },
      ]}>
        {isCompleted ? (
          <Ionicons name="checkmark" size={20} color={colors.success} />
        ) : isLocked ? (
          <Ionicons name="lock-closed" size={16} color={colors.textMuted} />
        ) : (
          <Text style={[typography.captionBold, { color: isActive ? colors.primary : colors.textSecondary }]}>
            {order}
          </Text>
        )}
      </View>

      <View style={styles.content}>
        <Text style={[typography.bodyBold, { color: isLocked ? colors.textMuted : colors.text }]}>
          {title}
        </Text>
        <Text
          style={[typography.caption, { color: isLocked ? colors.textMuted : colors.textSecondary, marginTop: 2 }]}
          numberOfLines={1}
        >
          {description}
        </Text>
      </View>

      {hasExplanation && !isLocked && onNotesPress && (
        <TouchableOpacity
          style={[styles.notesButton, { backgroundColor: colors.primaryLight }]}
          onPress={(e) => {
            e.stopPropagation();
            onNotesPress();
          }}
          activeOpacity={0.7}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Ionicons name="document-text-outline" size={16} color={colors.primary} />
        </TouchableOpacity>
      )}

      {isCompleted && bestAccuracy !== undefined && (
        <View style={[styles.accuracyBadge, { backgroundColor: colors.successLight }]}>
          <Text style={[typography.small, { color: colors.success, fontWeight: '700' }]}>
            {bestAccuracy}%
          </Text>
        </View>
      )}

      {isRecommended && (
        <Ionicons name="flame" size={20} color={colors.warning} style={{ marginLeft: 8 }} />
      )}

      {isActive && !hasExplanation && !isRecommended && (
        <Ionicons name="chevron-forward" size={20} color={colors.primary} />
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    padding: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  orderBadge: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  accuracyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginLeft: 8,
  },
  notesButton: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
});
