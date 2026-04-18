import React from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { Colors } from '../../constants/colors';
import { Theme } from '../../constants/theme';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { GradientHeader } from '../../components/common/GradientHeader';
import { useAuthStore } from '../../store/authStore';
import { District } from '../../types';

type Props = {
  navigation: NativeStackNavigationProp<any>;
  route: RouteProp<{ ConfirmLocation: { district: District } }, 'ConfirmLocation'>;
};

export const ConfirmLocationScreen: React.FC<Props> = ({ navigation, route }) => {
  const { district } = route.params;
  const { updateUser } = useAuthStore();

  const handleConfirm = () => {
    updateUser({ primaryLocation: district });
    navigation.reset({ index: 0, routes: [{ name: 'Main' }] });
  };

  const handleChange = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <GradientHeader
        title="Lokasyonu Onayla"
        onBack={() => navigation.goBack()}
      />

      <View style={styles.content}>
        <View style={styles.locationCard}>
          <View style={styles.locationIcon}>
            <Text style={styles.locationEmoji}>📍</Text>
          </View>
          <View style={styles.locationInfo}>
            <Text style={styles.cityName}>{district.cityName}</Text>
            <Text style={styles.districtName}>{district.name}</Text>
          </View>
        </View>

        <View style={styles.warningBox}>
          <Text style={styles.warningIcon}>⚠️</Text>
          <View style={styles.warningContent}>
            <Text style={styles.warningTitle}>Önemli Uyarı</Text>
            <Text style={styles.warningText}>
              Seçtiğin ilçe, <Text style={styles.bold}>en çok vakit geçirdiğin</Text> ya da{' '}
              <Text style={styles.bold}>yaşadığın</Text> yer olmalıdır.
            </Text>
            <Text style={styles.warningText}>
              Konum verilerinden <Text style={styles.bold}>Konum İstikrarı Skoru</Text> hesaplanır.
              Yanlış ilçe seçimi skorunu olumsuz etkiler ve yetki kısıtlamalarına yol açabilir.
            </Text>
          </View>
        </View>

        <View style={styles.infoCards}>
          {[
            {
              icon: '🏠',
              title: 'Birincil Lokasyon',
              desc: `${district.name}, ${district.cityName}`,
              highlight: true,
            },
            {
              icon: '📊',
              title: 'Görüntülenecek Odalar',
              desc: `${district.name} ilçesindeki tüm odalar`,
              highlight: false,
            },
            {
              icon: '⏱',
              title: 'Lokasyon Değişimi',
              desc: 'Ayda 1 kez değiştirilebilir',
              highlight: false,
            },
          ].map((card, i) => (
            <View key={i} style={[styles.infoCard, card.highlight && styles.highlightCard]}>
              <Text style={styles.infoIcon}>{card.icon}</Text>
              <View>
                <Text style={styles.infoTitle}>{card.title}</Text>
                <Text style={styles.infoDesc}>{card.desc}</Text>
              </View>
            </View>
          ))}
        </View>

        <PrimaryButton
          title={`${district.name}'i Onayla`}
          onPress={handleConfirm}
          size="lg"
          style={styles.confirmBtn}
        />
        <PrimaryButton
          title="Farklı İlçe Seç"
          onPress={handleChange}
          variant="secondary"
          size="lg"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
    padding: Theme.spacing.lg,
  },
  locationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.lg,
    borderWidth: 2,
    borderColor: Colors.primary,
    marginBottom: Theme.spacing.md,
    gap: Theme.spacing.md,
  },
  locationIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(227,10,23,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationEmoji: {
    fontSize: 32,
  },
  locationInfo: {},
  cityName: {
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.sm,
    marginBottom: 2,
  },
  districtName: {
    color: Colors.text,
    fontSize: Theme.fontSize.xxl,
    fontWeight: Theme.fontWeight.bold,
  },
  warningBox: {
    flexDirection: 'row',
    backgroundColor: 'rgba(245,158,11,0.1)',
    borderRadius: Theme.borderRadius.md,
    padding: Theme.spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(245,158,11,0.4)',
    marginBottom: Theme.spacing.md,
    gap: Theme.spacing.sm,
  },
  warningIcon: {
    fontSize: 20,
    marginTop: 2,
  },
  warningContent: {
    flex: 1,
  },
  warningTitle: {
    color: Colors.premium,
    fontSize: Theme.fontSize.sm,
    fontWeight: Theme.fontWeight.bold,
    marginBottom: Theme.spacing.xs,
  },
  warningText: {
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.sm,
    lineHeight: 18,
    marginBottom: Theme.spacing.xs,
  },
  bold: {
    color: Colors.text,
    fontWeight: Theme.fontWeight.semibold,
  },
  infoCards: {
    gap: Theme.spacing.xs,
    marginBottom: Theme.spacing.xl,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Theme.borderRadius.md,
    padding: Theme.spacing.md,
    gap: Theme.spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  highlightCard: {
    borderColor: Colors.primary,
    backgroundColor: 'rgba(227,10,23,0.08)',
  },
  infoIcon: {
    fontSize: 24,
  },
  infoTitle: {
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.xs,
    marginBottom: 2,
  },
  infoDesc: {
    color: Colors.text,
    fontSize: Theme.fontSize.sm,
    fontWeight: Theme.fontWeight.medium,
  },
  confirmBtn: {
    marginBottom: Theme.spacing.sm,
  },
});
