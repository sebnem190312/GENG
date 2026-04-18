import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors } from '../../constants/colors';
import { Theme } from '../../constants/theme';
import { GradientHeader } from '../../components/common/GradientHeader';

type Props = {
  navigation: NativeStackNavigationProp<any>;
};

type AdminTab = 'users' | 'rooms' | 'analytics' | 'revenue';

const MOCK_ADMIN_USERS = [
  { id: 'u1', nickname: 'deniz_k', phone: '+905321234567', membership: 'premium', location: 'Kadıköy', monthlyScore: 94, generalScore: 91, lastLogin: '2026-04-17', rooms: 3, totalProposals: 28 },
  { id: 'u2', nickname: 'mert_34', phone: '+905331234567', membership: 'standard', location: 'Kadıköy', monthlyScore: 78, generalScore: 82, lastLogin: '2026-04-16', rooms: 1, totalProposals: 7 },
  { id: 'u3', nickname: 'selin_m', phone: '+905341234567', membership: 'premium', location: 'Beşiktaş', monthlyScore: 88, generalScore: 86, lastLogin: '2026-04-18', rooms: 4, totalProposals: 45 },
  { id: 'u4', nickname: 'ahmet_y', phone: '+905351234567', membership: 'standard', location: 'Kadıköy', monthlyScore: 62, generalScore: 65, lastLogin: '2026-04-10', rooms: 1, totalProposals: 3 },
  { id: 'u5', nickname: 'zeynep_b', phone: '+905361234567', membership: 'premium', location: 'Şişli', monthlyScore: 97, generalScore: 95, lastLogin: '2026-04-18', rooms: 5, totalProposals: 62 },
];

const MOCK_REVENUE = {
  weeklyPremium: 4999,
  weeklyCreditSales: 1250,
  totalWeekly: 6249,
  byCity: { 'İstanbul': 4800, 'Ankara': 900, 'İzmir': 549 },
};

const MOCK_STATS = {
  totalUsers: 2847,
  premiumUsers: 423,
  totalRooms: 156,
  weeklyNewUsers: 87,
  weeklyPremiumNew: 34,
  weeklyCredits: 125,
  usersByCategory: { social: 48, political: 23, economic: 29 },
};

export const AdminPanelScreen: React.FC<Props> = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('users');
  const [sortBy, setSortBy] = useState<'nickname' | 'monthlyScore' | 'membership'>('monthlyScore');
  const [sortAsc, setSortAsc] = useState(false);

  const sortedUsers = [...MOCK_ADMIN_USERS].sort((a, b) => {
    const valA = a[sortBy as keyof typeof a];
    const valB = b[sortBy as keyof typeof b];
    if (typeof valA === 'number' && typeof valB === 'number') {
      return sortAsc ? valA - valB : valB - valA;
    }
    return sortAsc
      ? String(valA).localeCompare(String(valB))
      : String(valB).localeCompare(String(valA));
  });

  const handleUserAction = (userId: string, nickname: string) => {
    Alert.alert(`${nickname} için işlem`, 'Bir işlem seçin:', [
      { text: 'Hesabı Dondur', onPress: () => Alert.alert('Başarılı', 'Hesap donduruldu.') },
      { text: 'Premium\'a Yükselt', onPress: () => Alert.alert('Başarılı', 'Hesap Premium\'a yükseltildi.') },
      { text: 'Hesabı Sil', style: 'destructive', onPress: () => Alert.alert('Uyarı', 'Bu işlem geri alınamaz.') },
      { text: 'İptal', style: 'cancel' },
    ]);
  };

  const TABS: { id: AdminTab; label: string; icon: string }[] = [
    { id: 'users', label: 'Kullanıcılar', icon: '👥' },
    { id: 'rooms', label: 'Odalar', icon: '🏠' },
    { id: 'analytics', label: 'Analitik', icon: '📊' },
    { id: 'revenue', label: 'Gelir', icon: '💰' },
  ];

  return (
    <View style={styles.container}>
      <GradientHeader title="Yönetici Paneli" onBack={() => navigation.goBack()} />

      <View style={styles.tabs}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsContent}>
          {TABS.map((tab) => (
            <TouchableOpacity
              key={tab.id}
              style={[styles.tab, activeTab === tab.id && styles.tabActive]}
              onPress={() => setActiveTab(tab.id)}
            >
              <Text style={styles.tabIcon}>{tab.icon}</Text>
              <Text style={[styles.tabLabel, activeTab === tab.id && styles.tabLabelActive]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView style={styles.content}>
        {activeTab === 'users' && (
          <View>
            {/* Summary Cards */}
            <View style={styles.summaryRow}>
              <View style={styles.summaryCard}>
                <Text style={styles.summaryValue}>{MOCK_STATS.totalUsers.toLocaleString('tr-TR')}</Text>
                <Text style={styles.summaryLabel}>Toplam Üye</Text>
              </View>
              <View style={styles.summaryCard}>
                <Text style={[styles.summaryValue, { color: Colors.premium }]}>{MOCK_STATS.premiumUsers}</Text>
                <Text style={styles.summaryLabel}>Premium</Text>
              </View>
              <View style={styles.summaryCard}>
                <Text style={[styles.summaryValue, { color: Colors.success }]}>+{MOCK_STATS.weeklyNewUsers}</Text>
                <Text style={styles.summaryLabel}>Bu Hafta</Text>
              </View>
            </View>

            {/* Sort Controls */}
            <View style={styles.sortRow}>
              <Text style={styles.sortLabel}>Sırala:</Text>
              {[
                { key: 'nickname', label: 'İsim' },
                { key: 'monthlyScore', label: 'Aylık Skor' },
                { key: 'membership', label: 'Üyelik' },
              ].map((option) => (
                <TouchableOpacity
                  key={option.key}
                  style={[styles.sortOption, sortBy === option.key && styles.sortOptionActive]}
                  onPress={() => {
                    if (sortBy === option.key) setSortAsc(!sortAsc);
                    else { setSortBy(option.key as any); setSortAsc(false); }
                  }}
                >
                  <Text style={[styles.sortOptionText, sortBy === option.key && styles.sortOptionTextActive]}>
                    {option.label} {sortBy === option.key ? (sortAsc ? '↑' : '↓') : ''}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* User List */}
            {sortedUsers.map((user) => (
              <View key={user.id} style={styles.userRow}>
                <View style={styles.userAvatar}>
                  <Text style={styles.userAvatarText}>{user.nickname.charAt(0).toUpperCase()}</Text>
                </View>
                <View style={styles.userInfo}>
                  <View style={styles.userNameRow}>
                    <Text style={styles.userName}>{user.nickname}</Text>
                    {user.membership === 'premium' && (
                      <View style={styles.premiumTag}>
                        <Text style={styles.premiumTagText}>★</Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.userDetail}>{user.phone}</Text>
                  <Text style={styles.userDetail}>
                    📍 {user.location} · Skor: {user.monthlyScore} · Oda: {user.rooms}
                  </Text>
                  <Text style={styles.userDetail}>Son giriş: {user.lastLogin}</Text>
                </View>
                <TouchableOpacity
                  style={styles.actionBtn}
                  onPress={() => handleUserAction(user.id, user.nickname)}
                >
                  <Text style={styles.actionBtnText}>⋯</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}

        {activeTab === 'rooms' && (
          <View>
            <View style={styles.summaryRow}>
              <View style={styles.summaryCard}>
                <Text style={styles.summaryValue}>{MOCK_STATS.totalRooms}</Text>
                <Text style={styles.summaryLabel}>Toplam Oda</Text>
              </View>
              <View style={styles.summaryCard}>
                <Text style={[styles.summaryValue, { color: Colors.category.social }]}>%{MOCK_STATS.usersByCategory.social}</Text>
                <Text style={styles.summaryLabel}>Sosyal</Text>
              </View>
              <View style={styles.summaryCard}>
                <Text style={[styles.summaryValue, { color: Colors.category.political }]}>%{MOCK_STATS.usersByCategory.political}</Text>
                <Text style={styles.summaryLabel}>Siyasi</Text>
              </View>
            </View>

            <View style={styles.categoryBreakdown}>
              <Text style={styles.breakdownTitle}>Kategorilere Göre Dağılım</Text>
              {[
                { name: 'Genel Sohbet', count: 87, pct: 56, color: Colors.category.general },
                { name: 'Sosyal', count: 37, pct: 24, color: Colors.category.social },
                { name: 'Ekonomik', count: 20, pct: 13, color: Colors.category.economic },
                { name: 'Siyasi', count: 12, pct: 7, color: Colors.category.political },
              ].map((item) => (
                <View key={item.name} style={styles.breakdownItem}>
                  <View style={styles.breakdownLabelRow}>
                    <Text style={styles.breakdownLabel}>{item.name}</Text>
                    <Text style={styles.breakdownCount}>{item.count} oda (%{item.pct})</Text>
                  </View>
                  <View style={styles.breakdownBar}>
                    <View style={[styles.breakdownFill, { width: `${item.pct}%`, backgroundColor: item.color }]} />
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}

        {activeTab === 'analytics' && (
          <View>
            <View style={styles.analyticsCard}>
              <Text style={styles.analyticsTitle}>Üye Büyüme Trendi</Text>
              <View style={styles.chartMock}>
                {[60, 75, 68, 85, 92, 78, 95].map((val, i) => (
                  <View key={i} style={styles.chartBarContainer}>
                    <View style={[styles.chartBar, { height: val }]} />
                    <Text style={styles.chartLabel}>{['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'][i]}</Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.analyticsCard}>
              <Text style={styles.analyticsTitle}>İl Dağılımı</Text>
              {[
                { city: 'İstanbul', users: 1842, pct: 65 },
                { city: 'Ankara', users: 512, pct: 18 },
                { city: 'İzmir', users: 284, pct: 10 },
                { city: 'Diğer', users: 209, pct: 7 },
              ].map((item) => (
                <View key={item.city} style={styles.cityRow}>
                  <Text style={styles.cityName}>{item.city}</Text>
                  <View style={styles.cityBar}>
                    <View style={[styles.cityFill, { width: `${item.pct}%` }]} />
                  </View>
                  <Text style={styles.cityCount}>{item.users.toLocaleString('tr-TR')}</Text>
                </View>
              ))}
            </View>

            <View style={styles.analyticsCard}>
              <Text style={styles.analyticsTitle}>Premium Üye Dağılımı</Text>
              <View style={styles.statsGrid}>
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>{MOCK_STATS.premiumUsers}</Text>
                  <Text style={styles.statLabel}>Premium Üye</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>%{Math.round(MOCK_STATS.premiumUsers / MOCK_STATS.totalUsers * 100)}</Text>
                  <Text style={styles.statLabel}>Oran</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>+{MOCK_STATS.weeklyPremiumNew}</Text>
                  <Text style={styles.statLabel}>Bu Hafta</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>{MOCK_STATS.weeklyCredits}</Text>
                  <Text style={styles.statLabel}>Kredi Satışı</Text>
                </View>
              </View>
            </View>
          </View>
        )}

        {activeTab === 'revenue' && (
          <View>
            <View style={styles.revenueHero}>
              <Text style={styles.revenueTotal}>{(MOCK_REVENUE.totalWeekly / 100).toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺</Text>
              <Text style={styles.revenuePeriod}>Bu Haftaki Toplam Gelir</Text>
            </View>

            <View style={styles.revenueBreakdown}>
              {[
                { label: 'Premium Üyelik', amount: MOCK_REVENUE.weeklyPremium, icon: '⭐', color: Colors.premium },
                { label: 'Teklif Kredisi', amount: MOCK_REVENUE.weeklyCreditSales, icon: '🗳', color: Colors.info },
              ].map((item) => (
                <View key={item.label} style={styles.revenueItem}>
                  <Text style={styles.revenueItemIcon}>{item.icon}</Text>
                  <View style={styles.revenueItemContent}>
                    <Text style={styles.revenueItemLabel}>{item.label}</Text>
                    <Text style={[styles.revenueItemAmount, { color: item.color }]}>
                      {(item.amount / 100).toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺
                    </Text>
                  </View>
                  <Text style={styles.revenueItemPct}>
                    %{Math.round(item.amount / MOCK_REVENUE.totalWeekly * 100)}
                  </Text>
                </View>
              ))}
            </View>

            <View style={styles.revenueCitySection}>
              <Text style={styles.analyticsTitle}>İl Bazında Gelir</Text>
              {Object.entries(MOCK_REVENUE.byCity).map(([city, amount]) => (
                <View key={city} style={styles.cityRevenueRow}>
                  <Text style={styles.cityRevenueName}>{city}</Text>
                  <Text style={styles.cityRevenueAmount}>
                    {(amount / 100).toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺
                  </Text>
                </View>
              ))}
            </View>
          </View>
        )}

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  tabs: {
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  tabsContent: {
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.xs,
    gap: Theme.spacing.xs,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Theme.spacing.xs,
    paddingHorizontal: Theme.spacing.md,
    borderRadius: Theme.borderRadius.full,
    gap: 4,
  },
  tabActive: { backgroundColor: Colors.primary },
  tabIcon: { fontSize: 14 },
  tabLabel: { color: Colors.textSecondary, fontSize: Theme.fontSize.sm },
  tabLabelActive: { color: Colors.white, fontWeight: Theme.fontWeight.semibold },
  content: { flex: 1, padding: Theme.spacing.md },
  summaryRow: { flexDirection: 'row', gap: Theme.spacing.sm, marginBottom: Theme.spacing.md },
  summaryCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: Theme.borderRadius.md,
    padding: Theme.spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  summaryValue: { color: Colors.text, fontSize: Theme.fontSize.xl, fontWeight: Theme.fontWeight.bold },
  summaryLabel: { color: Colors.textMuted, fontSize: Theme.fontSize.xs, marginTop: 2 },
  sortRow: { flexDirection: 'row', alignItems: 'center', gap: Theme.spacing.xs, marginBottom: Theme.spacing.sm },
  sortLabel: { color: Colors.textMuted, fontSize: Theme.fontSize.xs },
  sortOption: {
    paddingVertical: Theme.spacing.xs,
    paddingHorizontal: Theme.spacing.sm,
    borderRadius: Theme.borderRadius.full,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  sortOptionActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  sortOptionText: { color: Colors.textSecondary, fontSize: Theme.fontSize.xs },
  sortOptionTextActive: { color: Colors.white },
  userRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: Colors.surface,
    borderRadius: Theme.borderRadius.md,
    padding: Theme.spacing.sm,
    marginBottom: Theme.spacing.xs,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: Theme.spacing.sm,
  },
  userAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  userAvatarText: { color: Colors.white, fontSize: Theme.fontSize.md, fontWeight: Theme.fontWeight.bold },
  userInfo: { flex: 1 },
  userNameRow: { flexDirection: 'row', alignItems: 'center', gap: Theme.spacing.xs, marginBottom: 2 },
  userName: { color: Colors.text, fontSize: Theme.fontSize.sm, fontWeight: Theme.fontWeight.semibold },
  premiumTag: {
    backgroundColor: Colors.premium,
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  premiumTagText: { color: Colors.black, fontSize: 10 },
  userDetail: { color: Colors.textMuted, fontSize: 11, marginTop: 1 },
  actionBtn: { padding: Theme.spacing.xs },
  actionBtnText: { color: Colors.textSecondary, fontSize: Theme.fontSize.xl },
  categoryBreakdown: {
    backgroundColor: Colors.surface,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  breakdownTitle: { color: Colors.text, fontSize: Theme.fontSize.md, fontWeight: Theme.fontWeight.semibold, marginBottom: Theme.spacing.md },
  breakdownItem: { marginBottom: Theme.spacing.md },
  breakdownLabelRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: Theme.spacing.xs },
  breakdownLabel: { color: Colors.text, fontSize: Theme.fontSize.sm },
  breakdownCount: { color: Colors.textMuted, fontSize: Theme.fontSize.xs },
  breakdownBar: { height: 8, backgroundColor: Colors.border, borderRadius: 4, overflow: 'hidden' },
  breakdownFill: { height: '100%', borderRadius: 4 },
  analyticsCard: {
    backgroundColor: Colors.surface,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.md,
    marginBottom: Theme.spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  analyticsTitle: { color: Colors.text, fontSize: Theme.fontSize.md, fontWeight: Theme.fontWeight.semibold, marginBottom: Theme.spacing.md },
  chartMock: { flexDirection: 'row', alignItems: 'flex-end', height: 120, gap: Theme.spacing.xs },
  chartBarContainer: { flex: 1, alignItems: 'center' },
  chartBar: { width: '100%', backgroundColor: Colors.primary, borderRadius: 3, opacity: 0.8 },
  chartLabel: { color: Colors.textMuted, fontSize: 9, marginTop: 4 },
  cityRow: { flexDirection: 'row', alignItems: 'center', marginBottom: Theme.spacing.sm, gap: Theme.spacing.sm },
  cityName: { color: Colors.text, fontSize: Theme.fontSize.sm, width: 64 },
  cityBar: { flex: 1, height: 8, backgroundColor: Colors.border, borderRadius: 4, overflow: 'hidden' },
  cityFill: { height: '100%', backgroundColor: Colors.primary, borderRadius: 4 },
  cityCount: { color: Colors.textMuted, fontSize: Theme.fontSize.xs, width: 40, textAlign: 'right' },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Theme.spacing.sm },
  statItem: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: Colors.card,
    borderRadius: Theme.borderRadius.md,
    padding: Theme.spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  statValue: { color: Colors.primary, fontSize: Theme.fontSize.xl, fontWeight: Theme.fontWeight.bold },
  statLabel: { color: Colors.textMuted, fontSize: Theme.fontSize.xs, marginTop: 4 },
  revenueHero: {
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.xl,
    marginBottom: Theme.spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  revenueTotal: { color: Colors.success, fontSize: Theme.fontSize.xxxl, fontWeight: Theme.fontWeight.extrabold },
  revenuePeriod: { color: Colors.textSecondary, fontSize: Theme.fontSize.sm, marginTop: Theme.spacing.xs },
  revenueBreakdown: {
    backgroundColor: Colors.surface,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.md,
    marginBottom: Theme.spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: Theme.spacing.sm,
  },
  revenueItem: { flexDirection: 'row', alignItems: 'center', gap: Theme.spacing.md },
  revenueItemIcon: { fontSize: 24 },
  revenueItemContent: { flex: 1 },
  revenueItemLabel: { color: Colors.text, fontSize: Theme.fontSize.sm },
  revenueItemAmount: { fontSize: Theme.fontSize.lg, fontWeight: Theme.fontWeight.bold },
  revenueItemPct: { color: Colors.textMuted, fontSize: Theme.fontSize.sm },
  revenueCitySection: {
    backgroundColor: Colors.surface,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cityRevenueRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: Theme.spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  cityRevenueName: { color: Colors.text, fontSize: Theme.fontSize.sm },
  cityRevenueAmount: { color: Colors.success, fontSize: Theme.fontSize.sm, fontWeight: Theme.fontWeight.semibold },
});
