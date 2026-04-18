import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors } from '../../constants/colors';
import { Theme } from '../../constants/theme';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { GradientHeader } from '../../components/common/GradientHeader';
import { useAuthStore } from '../../store/authStore';

type Props = {
  navigation: NativeStackNavigationProp<any>;
};

export const OTPScreen: React.FC<Props> = ({ navigation }) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [countdown, setCountdown] = useState(60);
  const inputs = useRef<(TextInput | null)[]>([]);
  const { verifyOTP, sendOTP, phone, isLoading } = useAuthStore();

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleChange = (text: string, index: number) => {
    if (text.length > 1) {
      const digits = text.replace(/\D/g, '').slice(0, 6).split('');
      const newOtp = [...otp];
      digits.forEach((d, i) => {
        if (index + i < 6) newOtp[index + i] = d;
      });
      setOtp(newOtp);
      const nextFocus = Math.min(index + digits.length, 5);
      inputs.current[nextFocus]?.focus();
      return;
    }

    const newOtp = [...otp];
    newOtp[index] = text.replace(/\D/g, '');
    setOtp(newOtp);
    if (text && index < 5) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const code = otp.join('');
    if (code.length !== 6) {
      Alert.alert('Hata', 'Lütfen 6 haneli kodu girin');
      return;
    }
    const isValid = await verifyOTP(code);
    if (isValid) {
      navigation.navigate('Nickname');
    } else {
      Alert.alert('Hata', 'Yanlış kod. Demo için "123456" kullanın.');
      setOtp(['', '', '', '', '', '']);
      inputs.current[0]?.focus();
    }
  };

  const handleResend = async () => {
    if (countdown > 0) return;
    await sendOTP(phone);
    setCountdown(60);
    setOtp(['', '', '', '', '', '']);
  };

  return (
    <View style={styles.container}>
      <GradientHeader title="Doğrulama Kodu" onBack={() => navigation.goBack()} />

      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.icon}>📱</Text>
          <Text style={styles.title}>Kodu Girin</Text>
          <Text style={styles.subtitle}>
            {phone} numarasına gönderilen{'\n'}6 haneli kodu girin
          </Text>
        </View>

        <View style={styles.otpContainer}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => (inputs.current[index] = ref)}
              style={[styles.otpInput, digit && styles.otpInputFilled]}
              value={digit}
              onChangeText={(text) => handleChange(text, index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
              keyboardType="number-pad"
              maxLength={6}
              selectTextOnFocus
            />
          ))}
        </View>

        <PrimaryButton
          title="Doğrula"
          onPress={handleVerify}
          loading={isLoading}
          size="lg"
          disabled={otp.join('').length !== 6}
          style={styles.button}
        />

        <TouchableOpacity
          onPress={handleResend}
          disabled={countdown > 0}
          style={styles.resendContainer}
        >
          {countdown > 0 ? (
            <Text style={styles.resendTimer}>
              Tekrar gönder <Text style={styles.countdown}>{countdown}s</Text>
            </Text>
          ) : (
            <Text style={styles.resendActive}>Kodu Tekrar Gönder</Text>
          )}
        </TouchableOpacity>

        <View style={styles.demoBox}>
          <Text style={styles.demoText}>Demo için kod: <Text style={styles.demoCode}>123456</Text></Text>
        </View>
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
  header: {
    alignItems: 'center',
    marginBottom: Theme.spacing.xxl,
  },
  icon: {
    fontSize: 52,
    marginBottom: Theme.spacing.md,
  },
  title: {
    color: Colors.text,
    fontSize: Theme.fontSize.xxl,
    fontWeight: Theme.fontWeight.bold,
    marginBottom: Theme.spacing.sm,
  },
  subtitle: {
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.md,
    textAlign: 'center',
    lineHeight: 22,
  },
  otpContainer: {
    flexDirection: 'row',
    gap: Theme.spacing.sm,
    marginBottom: Theme.spacing.xl,
  },
  otpInput: {
    width: 48,
    height: 56,
    borderRadius: Theme.borderRadius.md,
    borderWidth: 2,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
    color: Colors.text,
    fontSize: Theme.fontSize.xl,
    fontWeight: Theme.fontWeight.bold,
    textAlign: 'center',
  },
  otpInputFilled: {
    borderColor: Colors.primary,
  },
  button: {
    width: '100%',
    marginBottom: Theme.spacing.lg,
  },
  resendContainer: {
    padding: Theme.spacing.sm,
  },
  resendTimer: {
    color: Colors.textMuted,
    fontSize: Theme.fontSize.sm,
  },
  countdown: {
    color: Colors.primary,
    fontWeight: Theme.fontWeight.bold,
  },
  resendActive: {
    color: Colors.primary,
    fontSize: Theme.fontSize.sm,
    fontWeight: Theme.fontWeight.semibold,
  },
  demoBox: {
    marginTop: Theme.spacing.xl,
    backgroundColor: Colors.surface,
    borderRadius: Theme.borderRadius.sm,
    padding: Theme.spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  demoText: {
    color: Colors.textMuted,
    fontSize: Theme.fontSize.sm,
  },
  demoCode: {
    color: Colors.premium,
    fontWeight: Theme.fontWeight.bold,
  },
});
