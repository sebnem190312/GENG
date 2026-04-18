import React from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors } from '../../constants/colors';
import { Theme } from '../../constants/theme';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { GradientHeader } from '../../components/common/GradientHeader';

type Props = {
  navigation: NativeStackNavigationProp<any>;
};

export const LocationPermissionScreen: React.FC<Props> = ({ navigation }) => {
  const handleAllow = () => {
    Alert.alert(
      '"GENG" Konumunuza Erişmek İstiyor',
      'Bulunduğunuz ilçeye göre odaları görüntülemek ve Konum İstikrarı Skorunuzu hesaplamak için konumunuza ihtiyacımız var.',
      [
        {
          text: 'İzin Verme',
          style: 'cancel',
          onPress: () => navigation.navigate('CitySelection'),
        },
        {
          text: 'İzin Ver',
          onPress: () => navigation.navigate('CitySelection'),
        },
      ],
    );
  };

  return (
    <View style={styles.container}>
      <GradientHeader title="Konum İzni" onBack={() => navigation.goBack()} />

      <View style={styles.content}>
        <View style={styles.illustrationContainer}>
          <View style={styles.illustrationBg}>
            <Text style={styles.illustrationEmoji}>📍</Text>
          </View>
          <View style={styles.pinCircle}>
            <Text style={styles.pinEmoji}>🏘</Text>
          </View>
        </View>

        <Text style={styles.title}>Konumunu Paylaş</Text>
        <Text style={styles.subtitle}>
          GENG, bulunduğun ilçeye ait odaları gösterip Konum İstikrarı Skorunu hesaplamak için
          konum bilgine ihtiyaç duyar.
        </Text>

        <View style={styles.benefitsList}>
          {[
            { icon: '🏙', title: 'İlçene Özel Odalar', desc: 'Sadece yaşadığın ilçedeki odalara katılırsın' },
            { icon: '📊', title: 'Konum İstikrarı Skoru', desc: 'Gerçek mahalle sakinliğini kanıtla' },
            { icon: '🔒', title: 'Gizliliğin Korunur', desc: 'Tam adresin asla paylaşılmaz' },
          ].map((item, i) => (
            <View key={i} style={styles.benefitItem}>
              <Text style={styles.benefitIcon}>{item.icon}</Text>
              <View style={styles.benefitContent}>
                <Text style={styles.benefitTitle}>{item.title}</Text>
                <Text style={styles.benefitDesc}>{item.desc}</Text>
              </View>
            </View>
          ))}
        </View>

        <PrimaryButton
          title="Konum İznini Ver"
          onPress={handleAllow}
          size="lg"
          style={styles.allowBtn}
        />
        <PrimaryButton
          title="Manuel Seçim Yap"
          onPress={() => navigation.navigate('CitySelection')}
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
    alignItems: 'center',
    justifyContent: 'center',
  },
  illustrationContainer: {
    position: 'relative',
    marginBottom: Theme.spacing.xl,
  },
  illustrationBg: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(227,10,23,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  illustrationEmoji: {
    fontSize: 60,
  },
  pinCircle: {
    position: 'absolute',
    right: -8,
    bottom: -8,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.surface,
    borderWidth: 2,
    borderColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinEmoji: {
    fontSize: 24,
  },
  title: {
    color: Colors.text,
    fontSize: Theme.fontSize.xxl,
    fontWeight: Theme.fontWeight.bold,
    marginBottom: Theme.spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.md,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: Theme.spacing.xl,
  },
  benefitsList: {
    width: '100%',
    gap: Theme.spacing.sm,
    marginBottom: Theme.spacing.xl,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Theme.borderRadius.md,
    padding: Theme.spacing.md,
    gap: Theme.spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  benefitIcon: {
    fontSize: 28,
  },
  benefitContent: {
    flex: 1,
  },
  benefitTitle: {
    color: Colors.text,
    fontSize: Theme.fontSize.md,
    fontWeight: Theme.fontWeight.semibold,
    marginBottom: 2,
  },
  benefitDesc: {
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.sm,
  },
  allowBtn: {
    width: '100%',
    marginBottom: Theme.spacing.sm,
  },
});
