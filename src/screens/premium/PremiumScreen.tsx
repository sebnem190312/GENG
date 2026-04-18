import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors } from '../../constants/colors';
import { Theme } from '../../constants/theme';
import { GradientHeader } from '../../components/common/GradientHeader';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { useAuthStore } from '../../store/authStore';

type Props = {
  navigation: NativeStackNavigationProp<any>;
};

const PREMIUM_FEATURES = [
  { icon: '📍', title: 'İkinci Lokasyon', desc: 'Bulunduğun ikinci ilçedeki odaları da görüntüle ve katıl' },
  { icon: '🚪', title: 'Sınırsız Oda', desc: 'Genel sohbet dışında istediğin kadar odaya katıl' },
  { icon: '🏗', title: 'Oda Kur', desc: 'Her kategoride bir oda kurma hakkı (3 oda)' },
  { icon: '🗳', title: 'Günlük Teklif', desc: 'Her odada günde 1 teklif verme hakkı' },
  { icon: '⭐', title: 'Premium Rozet', desc: 'Profilde ve mesajlarda Premium rozetin gösterilir' },
  { icon: '📊', title: 'Gelişmiş İstatistikler', desc: 'Detaylı skor ve aktivite analizleri' },
];

const STANDARD_LIMITS = [
  { icon: '📍', text: 'Sadece 1 lokasyon' },
  { icon: '🚪', text: 'Kategoride max 1 oda' },
  { icon: '🗳', text: 'Haftada 1 teklif/oda' },
  { icon: '🏗', text: 'Oda kurma hakkı yok' },
];

const CREDIT_PACKAGES = [
  { count: 1, price: '9,99 ₺', popular: false },
  { count: 5, price: '39,99 ₺', popular: true, savings: '%20 indirim' },
  { count: 10, price: '69,99 ₺', popular: false, savings: '%30 indirim' },
];

export const PremiumScreen: React.FC<Props> = ({ navigation }) => {
  const { user, upgradeToPremium, purchaseProposalCredits } = useAuthStore();
  const [selectedCredits, setSelectedCredits] = useState<number | null>(null);

  const handleUpgrade = () => {
    Alert.alert(
      'Premium\'a Geç',
      'Aylık 49,99 ₺ karşılığında Premium üyelik başlatılacak. Üyeliğiniz iptal edilene kadar her ay otomatik yenilenir.',
      [
        { text: 'İptal', style: 'cancel' },
        {
          text: 'Satın Al',
          onPress: () => {
            upgradeToPremium();
            Alert.alert('Tebrikler!', 'Premium üyeliğin aktif edildi! 🎉');
            navigation.goBack();
          },
        },
      ],
    );
  };

  const handleBuyCredits = () => {
    if (!selectedCredits) {
      Alert.alert('Seçim Yapın', 'Lütfen bir paket seçin.');
      return;
    }
    Alert.alert(
      'Teklif Hakkı Satın Al',
      `${selectedCredits} teklif hakkı satın almak istediğinize emin misiniz?`,
      [
        { text: 'İptal', style: 'cancel' },
        {
          text: 'Satın Al',
          onPress: () => {
            purchaseProposalCredits(selectedCredits);
            Alert.alert('Başarılı!', `${selectedCredits} teklif hakkı hesabına eklendi.`);
            navigation.goBack();
          },
        },
      ],
    );
  };

  return (
    <View style={styles.container}>
      <GradientHeader title="Premium & Satın Al" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>

        {/* Hero */}
        <View style={styles.hero}>
          <Text style={styles.heroIcon}>⭐</Text>
          <Text style={styles.heroTitle}>GENG Premium</Text>
          <Text style={styles.heroSubtitle}>Tüm özelliklere sınırsız erişim</Text>
          <View style={styles.priceContainer}>
            <Text style={styles.price}>49,99 ₺</Text>
            <Text style={styles.pricePeriod}>/ay</Text>
          </View>
          <Text style={styles.priceNote}>İptal edilene kadar otomatik yenilenir</Text>
        </View>

        {/* Comparison */}
        <View style={styles.comparisonSection}>
          <View style={styles.comparisonCard}>
            <Text style={styles.comparisonTitle}>Standart</Text>
            {STANDARD_LIMITS.map((item, i) => (
              <View key={i} style={styles.comparisonItem}>
                <Text style={styles.limitIcon}>{item.icon}</Text>
                <Text style={styles.limitText}>{item.text}</Text>
                <Text style={styles.limitX}>✗</Text>
              </View>
            ))}
          </View>

          <View style={[styles.comparisonCard, styles.premiumCard]}>
            <View style={styles.premiumCardHeader}>
              <Text style={[styles.comparisonTitle, styles.premiumTitle]}>Premium</Text>
              <View style={styles.recommendedBadge}>
                <Text style={styles.recommendedText}>Önerilen</Text>
              </View>
            </View>
            {PREMIUM_FEATURES.map((feature, i) => (
              <View key={i} style={styles.featureItem}>
                <Text style={styles.featureIcon}>{feature.icon}</Text>
                <View style={styles.featureContent}>
                  <Text style={styles.featureTitle}>{feature.title}</Text>
                  <Text style={styles.featureDesc}>{feature.desc}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {!user?.isPremium ? (
          <PrimaryButton
            title="Premium'a Geç — 49,99 ₺/ay"
            onPress={handleUpgrade}
            size="lg"
            style={styles.upgradeBtn}
          />
        ) : (
          <View style={styles.activeBox}>
            <Text style={styles.activeIcon}>✅</Text>
            <Text style={styles.activeText}>Premium üyeliğin aktif!</Text>
          </View>
        )}

        {/* Credit Packages */}
        <View style={styles.creditSection}>
          <Text style={styles.sectionTitle}>Teklif Hakkı Satın Al</Text>
          <Text style={styles.sectionSubtitle}>
            Mevcut: <Text style={styles.creditHighlight}>{user?.proposalCredits ?? 0} hak</Text>
          </Text>

          {CREDIT_PACKAGES.map((pkg) => (
            <TouchableOpacity
              key={pkg.count}
              style={[
                styles.creditPackage,
                selectedCredits === pkg.count && styles.creditPackageSelected,
                pkg.popular && styles.creditPackagePopular,
              ]}
              onPress={() => setSelectedCredits(pkg.count)}
            >
              {pkg.popular && (
                <View style={styles.popularBadge}>
                  <Text style={styles.popularText}>En Popüler</Text>
                </View>
              )}
              <View style={styles.creditPackageContent}>
                <Text style={styles.creditPackageCount}>{pkg.count} Teklif Hakkı</Text>
                {pkg.savings && <Text style={styles.creditSavings}>{pkg.savings}</Text>}
              </View>
              <Text style={styles.creditPackagePrice}>{pkg.price}</Text>
              <View
                style={[
                  styles.creditCheckbox,
                  selectedCredits === pkg.count && styles.creditCheckboxSelected,
                ]}
              >
                {selectedCredits === pkg.count && <Text style={styles.checkmark}>✓</Text>}
              </View>
            </TouchableOpacity>
          ))}

          <PrimaryButton
            title="Teklif Hakkı Satın Al"
            onPress={handleBuyCredits}
            variant="secondary"
            size="lg"
            disabled={!selectedCredits}
            style={styles.buyCreditsBtn}
          />
        </View>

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
  hero: {
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Theme.borderRadius.xl,
    padding: Theme.spacing.xl,
    marginBottom: Theme.spacing.md,
    borderWidth: 2,
    borderColor: Colors.premium,
  },
  heroIcon: {
    fontSize: 52,
    marginBottom: Theme.spacing.sm,
  },
  heroTitle: {
    color: Colors.text,
    fontSize: Theme.fontSize.xxl,
    fontWeight: Theme.fontWeight.extrabold,
    marginBottom: Theme.spacing.xs,
  },
  heroSubtitle: {
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.md,
    marginBottom: Theme.spacing.md,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  price: {
    color: Colors.premium,
    fontSize: Theme.fontSize.xxxl,
    fontWeight: Theme.fontWeight.extrabold,
  },
  pricePeriod: {
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.md,
  },
  priceNote: {
    color: Colors.textMuted,
    fontSize: Theme.fontSize.xs,
    marginTop: Theme.spacing.xs,
  },
  comparisonSection: {
    gap: Theme.spacing.sm,
    marginBottom: Theme.spacing.md,
  },
  comparisonCard: {
    backgroundColor: Colors.surface,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  premiumCard: {
    borderColor: Colors.premium,
    backgroundColor: 'rgba(245,158,11,0.05)',
  },
  comparisonTitle: {
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.md,
    fontWeight: Theme.fontWeight.bold,
    marginBottom: Theme.spacing.sm,
  },
  premiumTitle: {
    color: Colors.premium,
  },
  premiumCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Theme.spacing.sm,
  },
  recommendedBadge: {
    backgroundColor: Colors.premium,
    paddingHorizontal: Theme.spacing.sm,
    paddingVertical: 3,
    borderRadius: Theme.borderRadius.full,
  },
  recommendedText: {
    color: Colors.black,
    fontSize: 11,
    fontWeight: Theme.fontWeight.bold,
  },
  comparisonItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Theme.spacing.xs,
    gap: Theme.spacing.sm,
  },
  limitIcon: { fontSize: 16 },
  limitText: {
    flex: 1,
    color: Colors.textMuted,
    fontSize: Theme.fontSize.sm,
  },
  limitX: {
    color: Colors.error,
    fontSize: Theme.fontSize.md,
    fontWeight: Theme.fontWeight.bold,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: Theme.spacing.xs,
    gap: Theme.spacing.sm,
  },
  featureIcon: { fontSize: 20, marginTop: 1 },
  featureContent: { flex: 1 },
  featureTitle: {
    color: Colors.text,
    fontSize: Theme.fontSize.sm,
    fontWeight: Theme.fontWeight.semibold,
  },
  featureDesc: {
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.xs,
    lineHeight: 16,
  },
  upgradeBtn: {
    width: '100%',
    marginBottom: Theme.spacing.md,
  },
  activeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(34,197,94,0.15)',
    borderRadius: Theme.borderRadius.md,
    padding: Theme.spacing.md,
    marginBottom: Theme.spacing.md,
    gap: Theme.spacing.sm,
    borderWidth: 1,
    borderColor: Colors.success,
  },
  activeIcon: { fontSize: 20 },
  activeText: {
    color: Colors.success,
    fontSize: Theme.fontSize.md,
    fontWeight: Theme.fontWeight.semibold,
  },
  creditSection: {
    backgroundColor: Colors.surface,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  sectionTitle: {
    color: Colors.text,
    fontSize: Theme.fontSize.lg,
    fontWeight: Theme.fontWeight.bold,
    marginBottom: Theme.spacing.xs,
  },
  sectionSubtitle: {
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.sm,
    marginBottom: Theme.spacing.md,
  },
  creditHighlight: {
    color: Colors.primary,
    fontWeight: Theme.fontWeight.bold,
  },
  creditPackage: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: Theme.borderRadius.md,
    padding: Theme.spacing.md,
    marginBottom: Theme.spacing.sm,
    borderWidth: 1.5,
    borderColor: Colors.border,
    position: 'relative',
    overflow: 'hidden',
  },
  creditPackageSelected: {
    borderColor: Colors.primary,
    backgroundColor: 'rgba(227,10,23,0.08)',
  },
  creditPackagePopular: {
    borderColor: Colors.premium,
  },
  popularBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: Colors.premium,
    paddingHorizontal: Theme.spacing.sm,
    paddingVertical: 3,
    borderBottomLeftRadius: Theme.borderRadius.sm,
  },
  popularText: {
    color: Colors.black,
    fontSize: 10,
    fontWeight: Theme.fontWeight.bold,
  },
  creditPackageContent: { flex: 1 },
  creditPackageCount: {
    color: Colors.text,
    fontSize: Theme.fontSize.md,
    fontWeight: Theme.fontWeight.semibold,
  },
  creditSavings: {
    color: Colors.success,
    fontSize: Theme.fontSize.xs,
    marginTop: 2,
  },
  creditPackagePrice: {
    color: Colors.primary,
    fontSize: Theme.fontSize.lg,
    fontWeight: Theme.fontWeight.bold,
    marginRight: Theme.spacing.sm,
  },
  creditCheckbox: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  creditCheckboxSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  checkmark: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: Theme.fontWeight.bold,
  },
  buyCreditsBtn: {
    width: '100%',
    marginTop: Theme.spacing.sm,
  },
});
