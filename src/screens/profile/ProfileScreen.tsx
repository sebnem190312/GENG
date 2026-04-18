import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Switch,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors } from '../../constants/colors';
import { Theme } from '../../constants/theme';
import { GradientHeader } from '../../components/common/GradientHeader';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { useAuthStore } from '../../store/authStore';
import { getScoreColor, getScoreLabel } from '../../utils/scoreCalculator';

type Props = {
  navigation: NativeStackNavigationProp<any>;
};

export const ProfileScreen: React.FC<Props> = ({ navigation }) => {
  const { user, logout } = useAuthStore();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [proposalNotif, setProposalNotif] = useState(true);
  const [scoreNotif, setScoreNotif] = useState(true);

  if (!user) return null;

  const monthlyScoreColor = getScoreColor(user.monthlyScore);
  const generalScoreColor = getScoreColor(user.generalScore);
  const monthlyScoreLabel = getScoreLabel(user.monthlyScore);

  const handleLogout = () => {
    Alert.alert('Çıkış Yap', 'Hesabından çıkmak istediğine emin misin?', [
      { text: 'İptal', style: 'cancel' },
      { text: 'Çıkış Yap', style: 'destructive', onPress: logout },
    ]);
  };

  const handleChangeDistrict = () => {
    Alert.alert(
      'İlçe Değiştir',
      'İlçen ayda bir değiştirilebilir. Sadece en fazla vakit geçirdiğin 2 ilçeyi seçebilirsin.',
      [
        { text: 'İptal', style: 'cancel' },
        {
          text: 'Devam Et',
          onPress: () => navigation.navigate('CitySelection'),
        },
      ],
    );
  };

  const MOCK_BAN_HISTORY = [
    { id: 'ban-1', roomName: 'Siyasi Forum', type: 'muted', startedAt: new Date('2024-02-10'), endsAt: new Date('2024-02-17') },
  ];

  const MOCK_PROPOSAL_HISTORY = [
    { id: 'ph-1', title: 'Bisiklet yolu önerisi', type: 'vote', status: 'completed', date: new Date('2024-03-15') },
    { id: 'ph-2', title: 'Pazar temizliği', type: 'participation', status: 'completed', date: new Date('2024-04-01') },
  ];

  return (
    <View style={styles.container}>
      <GradientHeader
        title="Profil & Ayarlar"
        onBack={() => navigation.goBack()}
      />
      <ScrollView contentContainerStyle={styles.content}>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user.nickname.charAt(0).toUpperCase()}</Text>
          </View>
          <View style={styles.profileInfo}>
            <View style={styles.nicknameRow}>
              <Text style={styles.nickname}>{user.nickname}</Text>
              {user.isPremium && (
                <View style={styles.premiumBadge}>
                  <Text style={styles.premiumText}>★ Premium</Text>
                </View>
              )}
            </View>
            <Text style={styles.memberSince}>
              Üyelik: {new Date(user.joinedAt).toLocaleDateString('tr-TR')}
            </Text>
            <Text style={styles.location}>
              📍 {user.primaryLocation.name}, {user.primaryLocation.cityName}
            </Text>
          </View>
        </View>

        {/* Score Cards */}
        <View style={styles.scoreSection}>
          <Text style={styles.sectionTitle}>Konum İstikrarı Skoru</Text>
          <View style={styles.scoreCards}>
            <View style={styles.scoreCard}>
              <Text style={styles.scorePeriod}>Aylık</Text>
              <Text style={[styles.scoreValue, { color: monthlyScoreColor }]}>
                {user.monthlyScore}
              </Text>
              <Text style={[styles.scoreLabel, { color: monthlyScoreColor }]}>
                {monthlyScoreLabel}
              </Text>
              <Text style={styles.scoreIntensity}>
                Yoğunluk: %{Math.round(user.monthlyIntensityRatio * 100)}
              </Text>
            </View>
            <View style={styles.scoreDivider} />
            <View style={styles.scoreCard}>
              <Text style={styles.scorePeriod}>Genel</Text>
              <Text style={[styles.scoreValue, { color: generalScoreColor }]}>
                {user.generalScore}
              </Text>
              <Text style={[styles.scoreLabel, { color: generalScoreColor }]}>
                {getScoreLabel(user.generalScore)}
              </Text>
              <Text style={styles.scoreIntensity}>
                Yoğunluk: %{Math.round(user.generalIntensityRatio * 100)}
              </Text>
            </View>
          </View>

          <View style={styles.scoreInfoRow}>
            <Text style={styles.scoreInfoText}>
              ⏱ Günlük ort. uygulama süresi: {user.avgDailyAppTime} dk
            </Text>
          </View>
        </View>

        {/* Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Hesap Ayarları</Text>

          <TouchableOpacity
            style={styles.settingItem}
            onPress={() => Alert.alert('Rumuz Değiştir', 'Rumuzunu değiştirmek ister misin?')}
          >
            <Text style={styles.settingIcon}>✏️</Text>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>Rumuz Değiştir</Text>
              <Text style={styles.settingValue}>{user.nickname}</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem} onPress={handleChangeDistrict}>
            <Text style={styles.settingIcon}>📍</Text>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>İlçe Değiştir</Text>
              <Text style={styles.settingValue}>
                {user.primaryLocation.name} · Ayda 1 kez
              </Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.settingItem}
            onPress={() => navigation.navigate('Premium')}
          >
            <Text style={styles.settingIcon}>⭐</Text>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>
                {user.isPremium ? 'Premium Üyelik' : 'Premium\'a Geç'}
              </Text>
              <Text style={styles.settingValue}>
                {user.isPremium ? 'Aktif · Otomatik yenileme' : 'Tüm özellikleri aç'}
              </Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Notifications */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Bildirim Ayarları</Text>

          {[
            { label: 'Tüm Bildirimler', value: notificationsEnabled, onChange: setNotificationsEnabled },
            { label: 'Teklif Bildirimleri', value: proposalNotif, onChange: setProposalNotif },
            { label: 'Skor Değişim Bildirimleri', value: scoreNotif, onChange: setScoreNotif },
          ].map((item, i) => (
            <View key={i} style={styles.switchItem}>
              <Text style={styles.switchLabel}>{item.label}</Text>
              <Switch
                value={item.value}
                onValueChange={item.onChange}
                trackColor={{ false: Colors.border, true: Colors.primary }}
                thumbColor={Colors.white}
              />
            </View>
          ))}
        </View>

        {/* Proposal Credits */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Teklif Hakları</Text>
          <View style={styles.creditCard}>
            <View style={styles.creditRow}>
              <Text style={styles.creditCount}>{user.proposalCredits}</Text>
              <Text style={styles.creditLabel}>kalan hak</Text>
            </View>
            <PrimaryButton
              title="Teklif Hakkı Satın Al"
              onPress={() => navigation.navigate('Premium')}
              size="sm"
              variant="secondary"
            />
          </View>
        </View>

        {/* History Sections */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Oda Engel Geçmişi</Text>
          {MOCK_BAN_HISTORY.length > 0 ? (
            MOCK_BAN_HISTORY.map((ban) => (
              <View key={ban.id} style={styles.historyItem}>
                <Text style={styles.historyIcon}>🚫</Text>
                <View>
                  <Text style={styles.historyTitle}>{ban.roomName}</Text>
                  <Text style={styles.historyDetail}>
                    {ban.type === 'muted' ? 'Sessize alındı' : 'Odadan atıldı'} ·{' '}
                    {new Date(ban.startedAt).toLocaleDateString('tr-TR')}
                  </Text>
                </View>
              </View>
            ))
          ) : (
            <Text style={styles.emptyHistory}>Engel geçmişi yok ✓</Text>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Teklif Geçmişi</Text>
          {MOCK_PROPOSAL_HISTORY.map((p) => (
            <View key={p.id} style={styles.historyItem}>
              <Text style={styles.historyIcon}>{p.type === 'vote' ? '🗳' : '🙋'}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.historyTitle} numberOfLines={1}>{p.title}</Text>
                <Text style={styles.historyDetail}>
                  {new Date(p.date).toLocaleDateString('tr-TR')} · Tamamlandı
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Logout */}
        <PrimaryButton
          title="Çıkış Yap"
          onPress={handleLogout}
          variant="danger"
          style={styles.logoutBtn}
        />

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: Theme.spacing.md,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.md,
    marginBottom: Theme.spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: Theme.spacing.md,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: Colors.white,
    fontSize: Theme.fontSize.xxl,
    fontWeight: Theme.fontWeight.bold,
  },
  profileInfo: {
    flex: 1,
  },
  nicknameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.xs,
    marginBottom: 4,
  },
  nickname: {
    color: Colors.text,
    fontSize: Theme.fontSize.lg,
    fontWeight: Theme.fontWeight.bold,
  },
  premiumBadge: {
    backgroundColor: Colors.premiumBg,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: Theme.borderRadius.full,
    borderWidth: 1,
    borderColor: Colors.premium,
  },
  premiumText: {
    color: Colors.premium,
    fontSize: 11,
    fontWeight: Theme.fontWeight.bold,
  },
  memberSince: {
    color: Colors.textMuted,
    fontSize: Theme.fontSize.xs,
    marginBottom: 2,
  },
  location: {
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.sm,
  },
  scoreSection: {
    backgroundColor: Colors.surface,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.md,
    marginBottom: Theme.spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  sectionTitle: {
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.sm,
    fontWeight: Theme.fontWeight.semibold,
    marginBottom: Theme.spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  scoreCards: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  scoreCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Theme.spacing.sm,
  },
  scoreDivider: {
    width: 1,
    height: 60,
    backgroundColor: Colors.border,
  },
  scorePeriod: {
    color: Colors.textMuted,
    fontSize: Theme.fontSize.xs,
    marginBottom: 4,
  },
  scoreValue: {
    fontSize: Theme.fontSize.xxxl,
    fontWeight: Theme.fontWeight.extrabold,
  },
  scoreLabel: {
    fontSize: Theme.fontSize.xs,
    fontWeight: Theme.fontWeight.semibold,
    marginTop: 2,
  },
  scoreIntensity: {
    color: Colors.textMuted,
    fontSize: 10,
    marginTop: 2,
  },
  scoreInfoRow: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: Theme.spacing.sm,
    marginTop: Theme.spacing.sm,
  },
  scoreInfoText: {
    color: Colors.textMuted,
    fontSize: Theme.fontSize.xs,
  },
  section: {
    backgroundColor: Colors.surface,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.md,
    marginBottom: Theme.spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    gap: Theme.spacing.sm,
  },
  settingIcon: { fontSize: 20 },
  settingContent: { flex: 1 },
  settingTitle: {
    color: Colors.text,
    fontSize: Theme.fontSize.md,
    fontWeight: Theme.fontWeight.medium,
  },
  settingValue: {
    color: Colors.textMuted,
    fontSize: Theme.fontSize.sm,
    marginTop: 2,
  },
  arrow: {
    color: Colors.textMuted,
    fontSize: Theme.fontSize.xl,
  },
  switchItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  switchLabel: {
    color: Colors.text,
    fontSize: Theme.fontSize.md,
  },
  creditCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.card,
    borderRadius: Theme.borderRadius.md,
    padding: Theme.spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  creditRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: Theme.spacing.xs,
  },
  creditCount: {
    color: Colors.primary,
    fontSize: Theme.fontSize.xxl,
    fontWeight: Theme.fontWeight.bold,
  },
  creditLabel: {
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.sm,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: Theme.spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    gap: Theme.spacing.sm,
  },
  historyIcon: { fontSize: 18, marginTop: 2 },
  historyTitle: {
    color: Colors.text,
    fontSize: Theme.fontSize.sm,
    fontWeight: Theme.fontWeight.medium,
  },
  historyDetail: {
    color: Colors.textMuted,
    fontSize: Theme.fontSize.xs,
    marginTop: 2,
  },
  emptyHistory: {
    color: Colors.success,
    fontSize: Theme.fontSize.sm,
    textAlign: 'center',
    padding: Theme.spacing.sm,
  },
  logoutBtn: {
    width: '100%',
    marginBottom: Theme.spacing.sm,
  },
});
