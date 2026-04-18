import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors } from '../../constants/colors';
import { Theme } from '../../constants/theme';
import { GradientHeader } from '../../components/common/GradientHeader';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { TextInput } from '../../components/common/TextInput';
import { useRoomStore } from '../../store/roomStore';
import { useAuthStore } from '../../store/authStore';
import { RoomCategory } from '../../types';

type Props = {
  navigation: NativeStackNavigationProp<any>;
};

const CATEGORIES: { id: RoomCategory; label: string; icon: string; color: string; desc: string }[] = [
  { id: 'social', label: 'Sosyal', icon: '🤝', color: Colors.category.social, desc: 'Sosyal dayanışma, etkinlikler, yardımlaşma' },
  { id: 'political', label: 'Siyasi', icon: '🏛', color: Colors.category.political, desc: 'Siyasi görüşler, yerel yönetim, politika' },
  { id: 'economic', label: 'Ekonomik', icon: '📈', color: Colors.category.economic, desc: 'İş dünyası, ticaret, ekonomi' },
];

export const CreateRoomScreen: React.FC<Props> = ({ navigation }) => {
  const { user } = useAuthStore();
  const { createRoom } = useRoomStore();

  const [selectedCategory, setSelectedCategory] = useState<RoomCategory | null>(null);
  const [name, setName] = useState('');
  const [purpose, setPurpose] = useState('');
  const [mission, setMission] = useState('');
  const [minParticipation, setMinParticipation] = useState(60);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!selectedCategory) newErrors.category = 'Kategori seçin';
    if (!name.trim() || name.length < 3) newErrors.name = 'Oda adı en az 3 karakter olmalı';
    if (!purpose.trim() || purpose.length < 10) newErrors.purpose = 'Kuruluş amacı en az 10 karakter olmalı';
    if (!mission.trim() || mission.length < 10) newErrors.mission = 'Misyon en az 10 karakter olmalı';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCreate = () => {
    if (!validate() || !user || !selectedCategory) return;
    const newRoom = createRoom({
      name: name.trim(),
      category: selectedCategory,
      purpose: purpose.trim(),
      mission: mission.trim(),
      minParticipationRate: minParticipation,
      districtId: user.primaryLocation.id,
      adminId: user.id,
    });
    navigation.replace('RoomContent', { room: newRoom });
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <GradientHeader title="Yeni Oda Oluştur" onBack={() => navigation.goBack()} />
      <ScrollView style={styles.container} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">

        {/* Category */}
        <Text style={styles.sectionTitle}>Kategori *</Text>
        <View style={styles.categoryGrid}>
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={[
                styles.categoryCard,
                selectedCategory === cat.id && { borderColor: cat.color, backgroundColor: `${cat.color}15` },
              ]}
              onPress={() => setSelectedCategory(cat.id)}
            >
              <Text style={styles.categoryIcon}>{cat.icon}</Text>
              <Text style={[styles.categoryLabel, selectedCategory === cat.id && { color: cat.color }]}>
                {cat.label}
              </Text>
              <Text style={styles.categoryDesc}>{cat.desc}</Text>
              {selectedCategory === cat.id && (
                <View style={[styles.selectedCheck, { backgroundColor: cat.color }]}>
                  <Text style={styles.checkText}>✓</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>
        {errors.category && <Text style={styles.errorText}>{errors.category}</Text>}

        {/* Room Details */}
        <TextInput
          label="Oda Adı *"
          placeholder="Örn: Kadıköy Dayanışma Grubu"
          value={name}
          onChangeText={setName}
          error={errors.name}
          maxLength={50}
          hint={`${name.length}/50`}
        />

        <TextInput
          label="Kuruluş Amacı *"
          placeholder="Bu odanın neden kurulduğunu açıkla..."
          value={purpose}
          onChangeText={setPurpose}
          error={errors.purpose}
          maxLength={200}
          multiline
          numberOfLines={3}
          hint={`${purpose.length}/200`}
        />

        <TextInput
          label="Misyon *"
          placeholder="Odanın uzun vadeli hedefleri ve misyonu..."
          value={mission}
          onChangeText={setMission}
          error={errors.mission}
          maxLength={300}
          multiline
          numberOfLines={3}
          hint={`${mission.length}/300`}
        />

        {/* Min Participation */}
        <View style={styles.participationSection}>
          <Text style={styles.sectionTitle}>Minimum Katılım Oranı</Text>
          <Text style={styles.participationValue}>{minParticipation}%</Text>
          <View style={styles.sliderRow}>
            {[51, 60, 70, 80, 90].map((val) => (
              <TouchableOpacity
                key={val}
                style={[
                  styles.sliderOption,
                  minParticipation === val && styles.sliderOptionActive,
                ]}
                onPress={() => setMinParticipation(val)}
              >
                <Text
                  style={[
                    styles.sliderOptionText,
                    minParticipation === val && styles.sliderOptionTextActive,
                  ]}
                >
                  %{val}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.participationHint}>
            Bu oranın altına düşen üyeler önce sessize alınır, ardından odadan uzaklaştırılır.
          </Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoIcon}>ℹ️</Text>
          <Text style={styles.infoText}>
            Premium üye olarak her kategoride bir oda açabilirsin. Oda admin olarak üye yönetimi
            yetkisine sahip olursun.
          </Text>
        </View>

        <PrimaryButton
          title="Odayı Oluştur"
          onPress={handleCreate}
          size="lg"
          disabled={!selectedCategory || !name.trim() || !purpose.trim() || !mission.trim()}
          style={styles.createBtn}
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
    padding: Theme.spacing.md,
    paddingBottom: Theme.spacing.xxl,
  },
  sectionTitle: {
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.sm,
    fontWeight: Theme.fontWeight.semibold,
    marginBottom: Theme.spacing.sm,
    marginTop: Theme.spacing.xs,
  },
  categoryGrid: {
    gap: Theme.spacing.xs,
    marginBottom: Theme.spacing.sm,
  },
  categoryCard: {
    backgroundColor: Colors.surface,
    borderRadius: Theme.borderRadius.md,
    padding: Theme.spacing.md,
    borderWidth: 1.5,
    borderColor: Colors.border,
    position: 'relative',
  },
  categoryIcon: {
    fontSize: 24,
    marginBottom: Theme.spacing.xs,
  },
  categoryLabel: {
    color: Colors.text,
    fontSize: Theme.fontSize.md,
    fontWeight: Theme.fontWeight.semibold,
    marginBottom: 2,
  },
  categoryDesc: {
    color: Colors.textMuted,
    fontSize: Theme.fontSize.sm,
  },
  selectedCheck: {
    position: 'absolute',
    top: Theme.spacing.sm,
    right: Theme.spacing.sm,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: Theme.fontWeight.bold,
  },
  errorText: {
    color: Colors.error,
    fontSize: Theme.fontSize.sm,
    marginBottom: Theme.spacing.sm,
    marginTop: -Theme.spacing.xs,
  },
  participationSection: {
    marginBottom: Theme.spacing.md,
  },
  participationValue: {
    color: Colors.primary,
    fontSize: Theme.fontSize.xxl,
    fontWeight: Theme.fontWeight.bold,
    marginBottom: Theme.spacing.sm,
  },
  sliderRow: {
    flexDirection: 'row',
    gap: Theme.spacing.xs,
    marginBottom: Theme.spacing.sm,
  },
  sliderOption: {
    flex: 1,
    paddingVertical: Theme.spacing.sm,
    borderRadius: Theme.borderRadius.sm,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  sliderOptionActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  sliderOptionText: {
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.xs,
    fontWeight: Theme.fontWeight.medium,
  },
  sliderOptionTextActive: {
    color: Colors.white,
    fontWeight: Theme.fontWeight.bold,
  },
  participationHint: {
    color: Colors.textMuted,
    fontSize: Theme.fontSize.sm,
    lineHeight: 18,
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
  infoIcon: { fontSize: 16 },
  infoText: {
    flex: 1,
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.sm,
    lineHeight: 18,
  },
  createBtn: { width: '100%' },
});
