import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Room } from '../../types';
import { Colors } from '../../constants/colors';
import { Theme } from '../../constants/theme';

interface RoomCardProps {
  room: Room;
  onPress: () => void;
  isJoined?: boolean;
}

const CATEGORY_CONFIG = {
  general: { label: 'Genel', color: Colors.category.general, icon: '💬' },
  social: { label: 'Sosyal', color: Colors.category.social, icon: '🤝' },
  political: { label: 'Siyasi', color: Colors.category.political, icon: '🏛' },
  economic: { label: 'Ekonomik', color: Colors.category.economic, icon: '📈' },
};

export const RoomCard: React.FC<RoomCardProps> = ({ room, onPress, isJoined }) => {
  const categoryConfig = CATEGORY_CONFIG[room.category];
  const createdYear = new Date(room.createdAt).getFullYear();

  return (
    <TouchableOpacity onPress={onPress} style={styles.container} activeOpacity={0.85}>
      <View style={[styles.categoryBar, { backgroundColor: categoryConfig.color }]} />
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.titleRow}>
            <Text style={styles.icon}>{categoryConfig.icon}</Text>
            <Text style={styles.name} numberOfLines={1}>{room.name}</Text>
            {isJoined && <View style={styles.joinedDot} />}
          </View>
          <View style={[styles.categoryBadge, { backgroundColor: `${categoryConfig.color}25` }]}>
            <Text style={[styles.categoryLabel, { color: categoryConfig.color }]}>
              {categoryConfig.label}
            </Text>
          </View>
        </View>

        <Text style={styles.mission} numberOfLines={2}>{room.mission}</Text>

        <View style={styles.meta}>
          <View style={styles.metaItem}>
            <Text style={styles.metaIcon}>👥</Text>
            <Text style={styles.metaText}>{room.memberCount.toLocaleString('tr-TR')}</Text>
          </View>
          <View style={styles.metaDivider} />
          <View style={styles.metaItem}>
            <Text style={styles.metaIcon}>📅</Text>
            <Text style={styles.metaText}>{createdYear}</Text>
          </View>
          <View style={styles.metaDivider} />
          <View style={styles.metaItem}>
            <Text style={styles.metaIcon}>⚡</Text>
            <Text style={styles.metaText}>%{room.minParticipationRate} min</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: Colors.card,
    borderRadius: Theme.borderRadius.md,
    marginBottom: Theme.spacing.sm,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  categoryBar: {
    width: 4,
  },
  content: {
    flex: 1,
    padding: Theme.spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Theme.spacing.xs,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: Theme.spacing.sm,
  },
  icon: {
    fontSize: 16,
    marginRight: Theme.spacing.xs,
  },
  name: {
    color: Colors.text,
    fontSize: Theme.fontSize.md,
    fontWeight: Theme.fontWeight.semibold,
    flex: 1,
  },
  joinedDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.success,
    marginLeft: Theme.spacing.xs,
  },
  categoryBadge: {
    paddingHorizontal: Theme.spacing.sm,
    paddingVertical: 3,
    borderRadius: Theme.borderRadius.full,
  },
  categoryLabel: {
    fontSize: Theme.fontSize.xs,
    fontWeight: Theme.fontWeight.semibold,
  },
  mission: {
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.sm,
    lineHeight: 18,
    marginBottom: Theme.spacing.sm,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  metaIcon: {
    fontSize: 12,
  },
  metaText: {
    color: Colors.textMuted,
    fontSize: Theme.fontSize.xs,
  },
  metaDivider: {
    width: 1,
    height: 12,
    backgroundColor: Colors.border,
    marginHorizontal: Theme.spacing.sm,
  },
});
