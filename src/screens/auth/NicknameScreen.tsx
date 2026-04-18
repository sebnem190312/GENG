import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors } from '../../constants/colors';
import { Theme } from '../../constants/theme';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { TextInput } from '../../components/common/TextInput';
import { GradientHeader } from '../../components/common/GradientHeader';
import { useAuthStore } from '../../store/authStore';

type Props = {
  navigation: NativeStackNavigationProp<any>;
};

const FORBIDDEN_WORDS = ['admin', 'moderator', 'geng'];

export const NicknameScreen: React.FC<Props> = ({ navigation }) => {
  const [nickname, setNickname] = useState('');
  const [error, setError] = useState('');
  const { setNickname: saveNickname } = useAuthStore();

  const validate = (value: string) => {
    if (value.length < 3) return 'Rumuz en az 3 karakter olmalı';
    if (value.length > 20) return 'Rumuz en fazla 20 karakter olmalı';
    if (!/^[a-zA-Z0-9_çğışöüÇĞİŞÖÜ]+$/.test(value))
      return 'Rumuz sadece harf, rakam ve alt çizgi içerebilir';
    if (FORBIDDEN_WORDS.some((w) => value.toLowerCase().includes(w)))
      return 'Bu rumuz kullanılamaz';
    return '';
  };

  const handleContinue = () => {
    const validationError = validate(nickname);
    if (validationError) {
      setError(validationError);
      return;
    }
    saveNickname(nickname);
    navigation.navigate('KVKK');
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <GradientHeader title="Rumuz Belirle" onBack={() => navigation.goBack()} />
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text style={styles.icon}>✏️</Text>
          <Text style={styles.title}>Rumuzunu Seç</Text>
          <Text style={styles.subtitle}>
            Bu isimle odalarında görüneceksin. Gerçek adın görünmeyecek.
          </Text>
        </View>

        <TextInput
          label="Rumuz"
          placeholder="ör: mert_34"
          value={nickname}
          onChangeText={(text) => {
            setNickname(text);
            setError('');
          }}
          error={error}
          hint={`${nickname.length}/20 karakter`}
          autoCapitalize="none"
          autoCorrect={false}
          maxLength={20}
        />

        <View style={styles.rules}>
          <Text style={styles.rulesTitle}>Rumuz Kuralları:</Text>
          {[
            '3–20 karakter uzunluğunda olmalı',
            'Harf, rakam ve alt çizgi (_) kullanabilirsin',
            'Sonradan değiştirilebilir (opsiyonel)',
            'Gizliliğini korumak için gerçek adını kullanma',
          ].map((rule, i) => (
            <View key={i} style={styles.ruleRow}>
              <Text style={styles.ruleDot}>•</Text>
              <Text style={styles.ruleText}>{rule}</Text>
            </View>
          ))}
        </View>

        <PrimaryButton
          title="Devam Et"
          onPress={handleContinue}
          disabled={nickname.length < 3}
          size="lg"
          style={styles.button}
        />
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
    padding: Theme.spacing.lg,
    paddingTop: Theme.spacing.xl,
  },
  header: {
    alignItems: 'center',
    marginBottom: Theme.spacing.xl,
  },
  icon: {
    fontSize: 48,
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
  rules: {
    backgroundColor: Colors.surface,
    borderRadius: Theme.borderRadius.md,
    padding: Theme.spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: Theme.spacing.xl,
  },
  rulesTitle: {
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.sm,
    fontWeight: Theme.fontWeight.semibold,
    marginBottom: Theme.spacing.sm,
  },
  ruleRow: {
    flexDirection: 'row',
    gap: Theme.spacing.xs,
    marginBottom: Theme.spacing.xs,
  },
  ruleDot: {
    color: Colors.primary,
    fontSize: Theme.fontSize.sm,
  },
  ruleText: {
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.sm,
    flex: 1,
    lineHeight: 18,
  },
  button: {
    width: '100%',
  },
});
