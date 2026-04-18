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
import { RouteProp } from '@react-navigation/native';
import { Colors } from '../../constants/colors';
import { Theme } from '../../constants/theme';
import { GradientHeader } from '../../components/common/GradientHeader';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { TextInput } from '../../components/common/TextInput';
import { useRoomStore } from '../../store/roomStore';
import { useAuthStore } from '../../store/authStore';
import { ProposalType } from '../../types';

type Props = {
  navigation: NativeStackNavigationProp<any>;
  route: RouteProp<{ CreateProposal: { type: ProposalType; roomId: string } }, 'CreateProposal'>;
};

const TYPE_CONFIG: Record<ProposalType, { title: string; icon: string; color: string }> = {
  vote: { title: 'Oylama Oluştur', icon: '🗳', color: Colors.info },
  participation: { title: 'Katılım Çağrısı', icon: '🙋', color: Colors.success },
  poll: { title: 'Anket Oluştur', icon: '📊', color: Colors.category.social },
};

export const CreateProposalScreen: React.FC<Props> = ({ navigation, route }) => {
  const { type, roomId } = route.params;
  const { user, useProposalCredit } = useAuthStore();
  const { createProposal } = useRoomStore();

  const config = TYPE_CONFIG[type];

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [pollOptions, setPollOptions] = useState(['', '']);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const addOption = () => {
    if (pollOptions.length < 6) setPollOptions([...pollOptions, '']);
  };

  const removeOption = (index: number) => {
    if (pollOptions.length > 2) {
      setPollOptions(pollOptions.filter((_, i) => i !== index));
    }
  };

  const updateOption = (index: number, value: string) => {
    const updated = [...pollOptions];
    updated[index] = value;
    setPollOptions(updated);
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!title.trim() || title.length < 5) newErrors.title = 'Başlık en az 5 karakter olmalı';
    if (!description.trim() || description.length < 10) newErrors.description = 'Açıklama en az 10 karakter olmalı';
    if (type === 'poll') {
      const filledOptions = pollOptions.filter((o) => o.trim().length > 0);
      if (filledOptions.length < 2) newErrors.options = 'En az 2 seçenek girilmeli';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCreate = () => {
    if (!validate() || !user) return;
    const creditUsed = useProposalCredit();
    if (!creditUsed) return;

    const options =
      type === 'poll'
        ? pollOptions
            .filter((o) => o.trim())
            .map((o, i) => ({ id: `opt-${i}`, text: o.trim(), voteCount: 0 }))
        : undefined;

    createProposal({
      roomId,
      userId: user.id,
      nickname: user.nickname,
      type,
      title: title.trim(),
      description: description.trim(),
      options,
    });

    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <GradientHeader
        title={config.title}
        onBack={() => navigation.goBack()}
      />
      <ScrollView style={styles.container} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">

        <View style={[styles.typeHeader, { backgroundColor: `${config.color}15`, borderColor: `${config.color}40` }]}>
          <Text style={styles.typeIcon}>{config.icon}</Text>
          <View>
            <Text style={[styles.typeTitle, { color: config.color }]}>{config.title}</Text>
            <Text style={styles.typeSubtitle}>Teklif 24 saat geçerli olacak</Text>
          </View>
        </View>

        <TextInput
          label="Başlık *"
          placeholder="Teklifin konusu nedir?"
          value={title}
          onChangeText={setTitle}
          error={errors.title}
          maxLength={100}
          hint={`${title.length}/100`}
        />

        <TextInput
          label="Açıklama *"
          placeholder="Teklifini detaylı açıkla..."
          value={description}
          onChangeText={setDescription}
          error={errors.description}
          maxLength={500}
          multiline
          numberOfLines={4}
          hint={`${description.length}/500`}
        />

        {type === 'vote' && (
          <View style={styles.votePreview}>
            <Text style={styles.previewTitle}>Oy Seçenekleri</Text>
            <View style={styles.voteOptions}>
              <View style={styles.voteOption}>
                <Text style={styles.voteOptionText}>✓ Evet</Text>
              </View>
              <View style={[styles.voteOption, styles.voteOptionNo]}>
                <Text style={styles.voteOptionText}>✗ Hayır</Text>
              </View>
            </View>
          </View>
        )}

        {type === 'participation' && (
          <View style={styles.votePreview}>
            <Text style={styles.previewTitle}>Katılım Seçenekleri</Text>
            <View style={styles.voteOptions}>
              <View style={styles.voteOption}>
                <Text style={styles.voteOptionText}>👍 Olumlu</Text>
              </View>
              <View style={[styles.voteOption, styles.voteOptionNo]}>
                <Text style={styles.voteOptionText}>👎 Olumsuz</Text>
              </View>
            </View>
          </View>
        )}

        {type === 'poll' && (
          <View style={styles.pollSection}>
            <Text style={styles.sectionTitle}>Anket Seçenekleri *</Text>
            {errors.options && <Text style={styles.errorText}>{errors.options}</Text>}
            {pollOptions.map((option, index) => (
              <View key={index} style={styles.optionRow}>
                <View style={styles.optionNumber}>
                  <Text style={styles.optionNumberText}>{index + 1}</Text>
                </View>
                <View style={styles.optionInputWrapper}>
                  <TextInput
                    placeholder={`Seçenek ${index + 1}`}
                    value={option}
                    onChangeText={(val) => updateOption(index, val)}
                    containerStyle={styles.noMargin}
                    maxLength={100}
                  />
                </View>
                {pollOptions.length > 2 && (
                  <TouchableOpacity onPress={() => removeOption(index)} style={styles.removeBtn}>
                    <Text style={styles.removeBtnText}>✕</Text>
                  </TouchableOpacity>
                )}
              </View>
            ))}
            {pollOptions.length < 6 && (
              <TouchableOpacity style={styles.addOptionBtn} onPress={addOption}>
                <Text style={styles.addOptionText}>+ Seçenek Ekle</Text>
              </TouchableOpacity>
            )}
          </View>
        )}

        <View style={styles.creditInfo}>
          <Text style={styles.creditIcon}>💡</Text>
          <Text style={styles.creditText}>
            Bu teklifi oluşturduğunda <Text style={styles.creditHighlight}>1 teklif hakkın</Text> kullanılacak.
            Kalan: {user?.proposalCredits ?? 0} hak
          </Text>
        </View>

        <PrimaryButton
          title="Teklifi Yayınla"
          onPress={handleCreate}
          size="lg"
          disabled={!title.trim() || !description.trim()}
          style={styles.submitBtn}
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
  typeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Theme.spacing.md,
    borderRadius: Theme.borderRadius.md,
    borderWidth: 1,
    marginBottom: Theme.spacing.lg,
    gap: Theme.spacing.md,
  },
  typeIcon: {
    fontSize: 36,
  },
  typeTitle: {
    fontSize: Theme.fontSize.lg,
    fontWeight: Theme.fontWeight.bold,
  },
  typeSubtitle: {
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.sm,
    marginTop: 2,
  },
  votePreview: {
    marginBottom: Theme.spacing.md,
  },
  previewTitle: {
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.sm,
    fontWeight: Theme.fontWeight.semibold,
    marginBottom: Theme.spacing.sm,
  },
  voteOptions: {
    flexDirection: 'row',
    gap: Theme.spacing.sm,
  },
  voteOption: {
    flex: 1,
    backgroundColor: 'rgba(34,197,94,0.15)',
    borderRadius: Theme.borderRadius.md,
    padding: Theme.spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.success,
  },
  voteOptionNo: {
    backgroundColor: 'rgba(239,68,68,0.15)',
    borderColor: Colors.error,
  },
  voteOptionText: {
    color: Colors.text,
    fontSize: Theme.fontSize.sm,
    fontWeight: Theme.fontWeight.semibold,
  },
  pollSection: {
    marginBottom: Theme.spacing.md,
  },
  sectionTitle: {
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.sm,
    fontWeight: Theme.fontWeight.semibold,
    marginBottom: Theme.spacing.sm,
  },
  errorText: {
    color: Colors.error,
    fontSize: Theme.fontSize.sm,
    marginBottom: Theme.spacing.xs,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.sm,
    marginBottom: Theme.spacing.xs,
  },
  optionNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  optionNumberText: {
    color: Colors.white,
    fontSize: Theme.fontSize.sm,
    fontWeight: Theme.fontWeight.bold,
  },
  optionInputWrapper: {
    flex: 1,
  },
  noMargin: {
    marginBottom: 0,
  },
  removeBtn: {
    padding: Theme.spacing.xs,
  },
  removeBtnText: {
    color: Colors.error,
    fontSize: Theme.fontSize.md,
  },
  addOptionBtn: {
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderStyle: 'dashed',
    borderRadius: Theme.borderRadius.md,
    padding: Theme.spacing.md,
    alignItems: 'center',
    marginTop: Theme.spacing.xs,
  },
  addOptionText: {
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.sm,
  },
  creditInfo: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: Theme.borderRadius.md,
    padding: Theme.spacing.md,
    marginBottom: Theme.spacing.lg,
    gap: Theme.spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  creditIcon: { fontSize: 16 },
  creditText: {
    flex: 1,
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.sm,
    lineHeight: 18,
  },
  creditHighlight: {
    color: Colors.premium,
    fontWeight: Theme.fontWeight.semibold,
  },
  submitBtn: { width: '100%' },
});
