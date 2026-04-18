import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SectionList,
  TouchableOpacity,
  StatusBar,
  Alert,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors } from '../../constants/colors';
import { Theme } from '../../constants/theme';
import { RoomCard } from '../../components/room/RoomCard';
import { useAuthStore } from '../../store/authStore';
import { useRoomStore } from '../../store/roomStore';
import { Room, RoomCategory } from '../../types';

type Props = {
  navigation: NativeStackNavigationProp<any>;
};

type CategoryFilter = 'all' | RoomCategory;

const CATEGORY_FILTERS: { id: CategoryFilter; label: string; icon: string }[] = [
  { id: 'all', label: 'Tümü', icon: '🔲' },
  { id: 'general', label: 'Genel', icon: '💬' },
  { id: 'social', label: 'Sosyal', icon: '🤝' },
  { id: 'political', label: 'Siyasi', icon: '🏛' },
  { id: 'economic', label: 'Ekonomik', icon: '📈' },
];

export const RoomListScreen: React.FC<Props> = ({ navigation }) => {
  const { user } = useAuthStore();
  const { rooms, joinedRoomIds, joinRoom } = useRoomStore();
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');

  const primaryLocation = user?.primaryLocation;

  const filteredRooms =
    activeFilter === 'all' ? rooms : rooms.filter((r) => r.category === activeFilter);

  const handleRoomPress = (room: Room) => {
    if (!joinedRoomIds.includes(room.id)) {
      joinRoom(room.id);
    }
    navigation.navigate('RoomContent', { room });
  };

  const handleNewRoom = () => {
    if (!user?.isPremium) {
      Alert.alert(
        'Premium Özellik',
        'Yeni oda açmak için Premium üyeliğe ihtiyacın var.',
        [
          { text: 'İptal', style: 'cancel' },
          {
            text: 'Premium\'a Geç',
            onPress: () => navigation.navigate('Premium'),
          },
        ],
      );
      return;
    }
    navigation.navigate('CreateRoom');
  };

  const scoreColor =
    (user?.monthlyScore ?? 0) >= 90
      ? Colors.score.excellent
      : (user?.monthlyScore ?? 0) >= 70
      ? Colors.score.good
      : (user?.monthlyScore ?? 0) >= 50
      ? Colors.score.average
      : Colors.score.poor;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.background} />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.headerGreeting}>Merhaba, {user?.nickname || 'Kullanıcı'} 👋</Text>
            <View style={styles.locationRow}>
              <Text style={styles.locationIcon}>📍</Text>
              <Text style={styles.locationText}>
                {primaryLocation
                  ? `${primaryLocation.name}, ${primaryLocation.cityName}`
                  : 'Lokasyon seçilmedi'}
              </Text>
            </View>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity
              style={styles.iconBtn}
              onPress={() => navigation.navigate('Profile')}
            >
              <Text style={styles.iconBtnText}>👤</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.scoreRow}>
          <View style={styles.scoreCard}>
            <Text style={styles.scoreLabel}>Aylık Skor</Text>
            <Text style={[styles.scoreValue, { color: scoreColor }]}>
              {user?.monthlyScore ?? '-'}
            </Text>
          </View>
          <View style={styles.scoreDivider} />
          <View style={styles.scoreCard}>
            <Text style={styles.scoreLabel}>Genel Skor</Text>
            <Text style={[styles.scoreValue, { color: scoreColor }]}>
              {user?.generalScore ?? '-'}
            </Text>
          </View>
          {user?.isPremium && (
            <>
              <View style={styles.scoreDivider} />
              <View style={styles.premiumBadge}>
                <Text style={styles.premiumText}>★ Premium</Text>
              </View>
            </>
          )}
        </View>
      </View>

      {/* Filter Tabs */}
      <View style={styles.filtersContainer}>
        <View style={styles.filters}>
          {CATEGORY_FILTERS.map((filter) => (
            <TouchableOpacity
              key={filter.id}
              style={[styles.filterTab, activeFilter === filter.id && styles.filterTabActive]}
              onPress={() => setActiveFilter(filter.id)}
            >
              <Text style={styles.filterIcon}>{filter.icon}</Text>
              <Text
                style={[
                  styles.filterLabel,
                  activeFilter === filter.id && styles.filterLabelActive,
                ]}
              >
                {filter.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Room List */}
      <SectionList
        sections={[{ title: '', data: filteredRooms }]}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <RoomCard
            room={item}
            onPress={() => handleRoomPress(item)}
            isJoined={joinedRoomIds.includes(item.id)}
          />
        )}
        renderSectionHeader={() => (
          <Text style={styles.sectionHeader}>
            {activeFilter === 'all' ? 'Tüm Odalar' : CATEGORY_FILTERS.find(f => f.id === activeFilter)?.label}
            {'  '}
            <Text style={styles.roomCount}>({filteredRooms.length})</Text>
          </Text>
        )}
        ListFooterComponent={() => <View style={{ height: 100 }} />}
      />

      {/* FAB */}
      <TouchableOpacity style={styles.fab} onPress={handleNewRoom} activeOpacity={0.8}>
        <Text style={styles.fabIcon}>+</Text>
        <Text style={styles.fabLabel}>Yeni Oda</Text>
        {!user?.isPremium && <Text style={styles.fabPremium}>⭐</Text>}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    backgroundColor: Colors.surface,
    paddingTop: 50,
    paddingHorizontal: Theme.spacing.md,
    paddingBottom: Theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Theme.spacing.md,
  },
  headerGreeting: {
    color: Colors.text,
    fontSize: Theme.fontSize.lg,
    fontWeight: Theme.fontWeight.bold,
    marginBottom: 4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locationIcon: {
    fontSize: 12,
  },
  locationText: {
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.sm,
  },
  headerActions: {
    flexDirection: 'row',
    gap: Theme.spacing.sm,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  iconBtnText: {
    fontSize: 18,
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: Theme.borderRadius.md,
    padding: Theme.spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  scoreCard: {
    flex: 1,
    alignItems: 'center',
  },
  scoreLabel: {
    color: Colors.textMuted,
    fontSize: 10,
    marginBottom: 2,
  },
  scoreValue: {
    fontSize: Theme.fontSize.xl,
    fontWeight: Theme.fontWeight.bold,
  },
  scoreDivider: {
    width: 1,
    height: 32,
    backgroundColor: Colors.border,
  },
  premiumBadge: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: Colors.premiumBg,
    marginHorizontal: Theme.spacing.xs,
    borderRadius: Theme.borderRadius.sm,
    paddingVertical: Theme.spacing.xs,
  },
  premiumText: {
    color: Colors.premium,
    fontSize: Theme.fontSize.sm,
    fontWeight: Theme.fontWeight.bold,
  },
  filtersContainer: {
    backgroundColor: Colors.surface,
    paddingVertical: Theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  filters: {
    flexDirection: 'row',
    paddingHorizontal: Theme.spacing.md,
    gap: Theme.spacing.xs,
  },
  filterTab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Theme.spacing.xs,
    paddingHorizontal: Theme.spacing.sm,
    borderRadius: Theme.borderRadius.full,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 4,
  },
  filterTabActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  filterIcon: {
    fontSize: 12,
  },
  filterLabel: {
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.xs,
    fontWeight: Theme.fontWeight.medium,
  },
  filterLabelActive: {
    color: Colors.white,
  },
  list: {
    padding: Theme.spacing.md,
  },
  sectionHeader: {
    color: Colors.text,
    fontSize: Theme.fontSize.md,
    fontWeight: Theme.fontWeight.semibold,
    marginBottom: Theme.spacing.sm,
  },
  roomCount: {
    color: Colors.textMuted,
    fontWeight: Theme.fontWeight.regular,
  },
  fab: {
    position: 'absolute',
    bottom: Theme.spacing.xl,
    right: Theme.spacing.md,
    backgroundColor: Colors.primary,
    borderRadius: Theme.borderRadius.full,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Theme.spacing.sm + 4,
    paddingHorizontal: Theme.spacing.lg,
    gap: Theme.spacing.xs,
    ...Theme.shadow.lg,
  },
  fabIcon: {
    color: Colors.white,
    fontSize: Theme.fontSize.xl,
    fontWeight: Theme.fontWeight.bold,
  },
  fabLabel: {
    color: Colors.white,
    fontSize: Theme.fontSize.md,
    fontWeight: Theme.fontWeight.semibold,
  },
  fabPremium: {
    fontSize: 14,
  },
});
