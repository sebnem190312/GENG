import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors } from '../../constants/colors';
import { Theme } from '../../constants/theme';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { TextInput } from '../../components/common/TextInput';
import { useAuthStore } from '../../store/authStore';

type Props = {
  navigation: NativeStackNavigationProp<any>;
};

export const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const { sendOTP, isLoading } = useAuthStore();

  const formatPhone = (text: string) => {
    const digits = text.replace(/\D/g, '');
    if (digits.length <= 3) return digits;
    if (digits.length <= 6) return `${digits.slice(0, 3)} ${digits.slice(3)}`;
    if (digits.length <= 10) return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`;
    return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6, 10)}`;
  };

  const handleSendOTP = async () => {
    const digits = phone.replace(/\D/g, '');
    if (digits.length !== 10) {
      setError('Lütfen geçerli bir telefon numarası girin');
      return;
    }
    setError('');
    await sendOTP(`+90${digits}`);
    navigation.navigate('OTP');
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar barStyle="light-content" backgroundColor={Colors.background} />
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <View style={styles.logoSmall}>
            <Text style={styles.logoEmoji}>🏛</Text>
          </View>
          <Text style={styles.title}>Giriş Yap / Kayıt Ol</Text>
          <Text style={styles.subtitle}>
            Telefon numaranı gir, sana doğrulama kodu gönderelim
          </Text>
        </View>

        <View style={styles.form}>
          <View style={styles.phoneRow}>
            <View style={styles.countryCode}>
              <Text style={styles.flag}>🇹🇷</Text>
              <Text style={styles.countryCodeText}>+90</Text>
            </View>
            <View style={styles.phoneInput}>
              <TextInput
                placeholder="5XX XXX XXXX"
                value={phone}
                onChangeText={(text) => setPhone(formatPhone(text))}
                keyboardType="phone-pad"
                maxLength={13}
                error={error}
                containerStyle={styles.noMargin}
              />
            </View>
          </View>
          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          <View style={styles.infoBox}>
            <Text style={styles.infoIcon}>ℹ️</Text>
            <Text style={styles.infoText}>
              SMS ile 6 haneli doğrulama kodu gönderilecektir. Standart SMS ücreti uygulanabilir.
            </Text>
          </View>

          <PrimaryButton
            title="Doğrulama Kodu Gönder"
            onPress={handleSendOTP}
            loading={isLoading}
            size="lg"
            style={styles.button}
          />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Devam ederek{' '}
            <Text style={styles.link} onPress={() => navigation.navigate('KVKK')}>
              KVKK
            </Text>{' '}
            ve{' '}
            <Text style={styles.link}>Kullanım Şartları</Text>'nı kabul etmiş olursunuz.
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flexGrow: 1,
    padding: Theme.spacing.lg,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: Theme.spacing.xxl,
  },
  logoSmall: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Theme.spacing.lg,
  },
  logoEmoji: {
    fontSize: 36,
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
  },
  form: {
    marginBottom: Theme.spacing.xl,
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Theme.spacing.sm,
    marginBottom: Theme.spacing.md,
  },
  countryCode: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Theme.borderRadius.md,
    borderWidth: 1.5,
    borderColor: Colors.border,
    paddingHorizontal: Theme.spacing.md,
    height: 48,
    gap: Theme.spacing.xs,
  },
  flag: {
    fontSize: 20,
  },
  countryCodeText: {
    color: Colors.text,
    fontSize: Theme.fontSize.md,
    fontWeight: Theme.fontWeight.semibold,
  },
  phoneInput: {
    flex: 1,
  },
  noMargin: {
    marginBottom: 0,
  },
  errorText: {
    color: Colors.error,
    fontSize: Theme.fontSize.sm,
    marginBottom: Theme.spacing.md,
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: Theme.borderRadius.md,
    padding: Theme.spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: Theme.spacing.lg,
    gap: Theme.spacing.sm,
  },
  infoIcon: {
    fontSize: 16,
  },
  infoText: {
    flex: 1,
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.sm,
    lineHeight: 18,
  },
  button: {
    width: '100%',
  },
  footer: {
    alignItems: 'center',
    paddingBottom: Theme.spacing.xl,
  },
  footerText: {
    color: Colors.textMuted,
    fontSize: Theme.fontSize.sm,
    textAlign: 'center',
    lineHeight: 20,
  },
  link: {
    color: Colors.primary,
    fontWeight: Theme.fontWeight.semibold,
  },
});
