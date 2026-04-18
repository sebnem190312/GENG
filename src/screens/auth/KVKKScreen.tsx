import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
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

interface CheckItem {
  id: string;
  title: string;
  description: string;
  required: boolean;
  checked: boolean;
}

export const KVKKScreen: React.FC<Props> = ({ navigation }) => {
  const { acceptKVKK } = useAuthStore();
  const [items, setItems] = useState<CheckItem[]>([
    {
      id: 'kvkk',
      title: 'KVKK Aydınlatma Metni',
      description:
        'Kişisel verilerinizin 6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında işlenmesine ilişkin aydınlatma metnini okudum ve anladım.',
      required: true,
      checked: false,
    },
    {
      id: 'terms',
      title: 'Kullanım Koşulları',
      description:
        'Kullanım koşullarını okudum ve kabul ediyorum. Topluluk kurallarına uymayı taahhüt ediyorum.',
      required: true,
      checked: false,
    },
    {
      id: 'location',
      title: 'Konum Verisi İşleme',
      description:
        'Konum istikrarı skorumun hesaplanması için konum verilerimin işlenmesine onay veriyorum.',
      required: true,
      checked: false,
    },
    {
      id: 'marketing',
      title: 'Pazarlama İzni (Opsiyonel)',
      description:
        'Kampanya ve duyurulardan haberdar olmak için iletişim bilgilerimin kullanılmasına izin veriyorum.',
      required: false,
      checked: false,
    },
  ]);

  const toggle = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item,
      ),
    );
  };

  const acceptAll = () => {
    setItems((prev) => prev.map((item) => ({ ...item, checked: true })));
  };

  const allRequired = items.filter((i) => i.required).every((i) => i.checked);

  const handleContinue = () => {
    acceptKVKK();
    navigation.navigate('LocationPermission');
  };

  return (
    <View style={styles.container}>
      <GradientHeader title="Gizlilik ve İzinler" onBack={() => navigation.goBack()} />

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.icon}>🔒</Text>
          <Text style={styles.title}>Verilerini Koru</Text>
          <Text style={styles.subtitle}>
            Uygulamayı kullanmak için aşağıdaki izinleri inceleyip onaylaman gerekiyor.
          </Text>
        </View>

        <TouchableOpacity style={styles.acceptAll} onPress={acceptAll}>
          <Text style={styles.acceptAllText}>Tümünü Kabul Et</Text>
        </TouchableOpacity>

        {items.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.item}
            onPress={() => toggle(item.id)}
            activeOpacity={0.7}
          >
            <View style={[styles.checkbox, item.checked && styles.checkboxChecked]}>
              {item.checked && <Text style={styles.checkmark}>✓</Text>}
            </View>
            <View style={styles.itemContent}>
              <View style={styles.itemTitleRow}>
                <Text style={styles.itemTitle}>{item.title}</Text>
                {!item.required && (
                  <View style={styles.optionalBadge}>
                    <Text style={styles.optionalText}>Opsiyonel</Text>
                  </View>
                )}
                {item.required && (
                  <View style={styles.requiredBadge}>
                    <Text style={styles.requiredText}>Zorunlu</Text>
                  </View>
                )}
              </View>
              <Text style={styles.itemDesc}>{item.description}</Text>
              <TouchableOpacity>
                <Text style={styles.readMore}>Metnin tamamını oku →</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton
          title="Onayla ve Devam Et"
          onPress={handleContinue}
          disabled={!allRequired}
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
  scroll: {
    flex: 1,
  },
  content: {
    padding: Theme.spacing.lg,
    paddingBottom: Theme.spacing.xxl,
  },
  header: {
    alignItems: 'center',
    marginBottom: Theme.spacing.lg,
  },
  icon: {
    fontSize: 44,
    marginBottom: Theme.spacing.sm,
  },
  title: {
    color: Colors.text,
    fontSize: Theme.fontSize.xl,
    fontWeight: Theme.fontWeight.bold,
    marginBottom: Theme.spacing.xs,
  },
  subtitle: {
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.sm,
    textAlign: 'center',
    lineHeight: 20,
  },
  acceptAll: {
    backgroundColor: Colors.surface,
    borderRadius: Theme.borderRadius.md,
    padding: Theme.spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.primary,
    marginBottom: Theme.spacing.md,
  },
  acceptAllText: {
    color: Colors.primary,
    fontSize: Theme.fontSize.md,
    fontWeight: Theme.fontWeight.semibold,
  },
  item: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: Theme.borderRadius.md,
    padding: Theme.spacing.md,
    marginBottom: Theme.spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: Theme.spacing.md,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
    flexShrink: 0,
  },
  checkboxChecked: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  checkmark: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: Theme.fontWeight.bold,
  },
  itemContent: {
    flex: 1,
  },
  itemTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.xs,
    marginBottom: Theme.spacing.xs,
    flexWrap: 'wrap',
  },
  itemTitle: {
    color: Colors.text,
    fontSize: Theme.fontSize.md,
    fontWeight: Theme.fontWeight.semibold,
  },
  optionalBadge: {
    backgroundColor: Colors.surfaceElevated,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: Theme.borderRadius.full,
  },
  optionalText: {
    color: Colors.textMuted,
    fontSize: 10,
  },
  requiredBadge: {
    backgroundColor: 'rgba(227,10,23,0.15)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: Theme.borderRadius.full,
  },
  requiredText: {
    color: Colors.primary,
    fontSize: 10,
    fontWeight: Theme.fontWeight.semibold,
  },
  itemDesc: {
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.sm,
    lineHeight: 18,
    marginBottom: Theme.spacing.xs,
  },
  readMore: {
    color: Colors.primary,
    fontSize: Theme.fontSize.xs,
  },
  footer: {
    padding: Theme.spacing.lg,
    paddingBottom: Theme.spacing.xl,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: Colors.background,
  },
});
