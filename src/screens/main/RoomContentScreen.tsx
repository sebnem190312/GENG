import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Modal,
  ScrollView,
  Image,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { Colors } from '../../constants/colors';
import { Theme } from '../../constants/theme';
import { MessageBubble } from '../../components/room/MessageBubble';
import { ProposalCard } from '../../components/proposal/ProposalCard';
import { GradientHeader } from '../../components/common/GradientHeader';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { useRoomStore } from '../../store/roomStore';
import { useAuthStore } from '../../store/authStore';
import { Message, Room } from '../../types';

const CATEGORY_LABELS: Record<string, string> = {
  general: 'Genel',
  social: 'Sosyal',
  political: 'Siyasi',
  economic: 'Ekonomik',
};

const CATEGORY_COLORS: Record<string, string> = {
  general: Colors.category.general,
  social: Colors.category.social,
  political: Colors.category.political,
  economic: Colors.category.economic,
};

type Props = {
  navigation: NativeStackNavigationProp<any>;
  route: RouteProp<{ RoomContent: { room: Room } }, 'RoomContent'>;
};

type Tab = 'chat' | 'proposals';

export const RoomContentScreen: React.FC<Props> = ({ navigation, route }) => {
  const { room } = route.params;
  const { messages, proposals, sendMessage, editMessage, voteOnProposal } = useRoomStore();
  const { user } = useAuthStore();

  const [activeTab, setActiveTab] = useState<Tab>('chat');
  const [inputText, setInputText] = useState('');
  const [replyTo, setReplyTo] = useState<Message | null>(null);
  const [editingMessage, setEditingMessage] = useState<Message | null>(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showProposalModal, setShowProposalModal] = useState(false);
  const [votedProposals, setVotedProposals] = useState<Set<string>>(new Set());

  const flatListRef = useRef<FlatList>(null);
  const roomMessages = messages[room.id] || [];
  const roomProposals = proposals[room.id] || [];

  const activeProposals = roomProposals.filter((p) => p.status === 'active');
  const completedProposals = roomProposals.filter((p) => p.status === 'completed');

  const isAdmin = user?.id === room.adminId;

  const handleSend = () => {
    if (!inputText.trim()) return;
    if (editingMessage) {
      editMessage(room.id, editingMessage.id, inputText.trim());
      setEditingMessage(null);
    } else {
      sendMessage(room.id, inputText.trim(), replyTo?.id);
    }
    setInputText('');
    setReplyTo(null);
    setTimeout(() => flatListRef.current?.scrollToEnd(), 100);
  };

  const handleReply = (message: Message) => {
    setReplyTo(message);
    setEditingMessage(null);
  };

  const handleEdit = (message: Message) => {
    setEditingMessage(message);
    setInputText(message.content);
    setReplyTo(null);
  };

  const handleVote = (proposalId: string, choice: string) => {
    voteOnProposal(proposalId, room.id, choice);
    setVotedProposals((prev) => new Set([...prev, proposalId]));
  };

  const handleNewProposal = () => {
    const canPropose = user?.proposalCredits && user.proposalCredits > 0;
    if (!canPropose) {
      Alert.alert(
        'Teklif Hakkı Yok',
        'Teklif hakkın doldu. Satın alabilir veya Premium\'a geçebilirsin.',
        [
          { text: 'İptal', style: 'cancel' },
          { text: 'Teklif Satın Al', onPress: () => navigation.navigate('Premium') },
          { text: 'Premium\'a Geç', onPress: () => navigation.navigate('Premium') },
        ],
      );
      return;
    }
    setShowProposalModal(true);
  };

  const EMOJI_LIST = ['😀', '😂', '🥰', '😍', '🤔', '👍', '👎', '❤️', '🔥', '💯',
    '🎉', '😢', '😡', '🤝', '🏛', '🇹🇷', '⭐', '✅', '❌', '💪'];

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <GradientHeader
        title={room.name}
        subtitle={`${CATEGORY_LABELS[room.category]} · ${room.memberCount.toLocaleString('tr-TR')} üye`}
        onBack={() => navigation.goBack()}
        rightAction={
          <View style={[styles.categoryDot, { backgroundColor: CATEGORY_COLORS[room.category] }]} />
        }
      />

      {/* Tabs */}
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'chat' && styles.tabActive]}
          onPress={() => setActiveTab('chat')}
        >
          <Text style={[styles.tabText, activeTab === 'chat' && styles.tabTextActive]}>
            💬 Sohbet
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'proposals' && styles.tabActive]}
          onPress={() => setActiveTab('proposals')}
        >
          <Text style={[styles.tabText, activeTab === 'proposals' && styles.tabTextActive]}>
            🗳 Teklifler {activeProposals.length > 0 && `(${activeProposals.length})`}
          </Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'chat' ? (
        <>
          <FlatList
            ref={flatListRef}
            data={roomMessages}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.messageList}
            renderItem={({ item }) => (
              <MessageBubble
                message={item}
                isOwnMessage={item.userId === 'user-1'}
                onReply={handleReply}
                onEdit={handleEdit}
                isAdmin={isAdmin}
              />
            )}
            onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: false })}
          />

          {/* Emoji Picker */}
          {showEmojiPicker && (
            <View style={styles.emojiPicker}>
              <View style={styles.emojiGrid}>
                {EMOJI_LIST.map((emoji) => (
                  <TouchableOpacity
                    key={emoji}
                    style={styles.emojiBtn}
                    onPress={() => {
                      setInputText((prev) => prev + emoji);
                      setShowEmojiPicker(false);
                    }}
                  >
                    <Text style={styles.emoji}>{emoji}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* Reply Preview */}
          {replyTo && (
            <View style={styles.replyPreview}>
              <View style={styles.replyBar} />
              <View style={styles.replyContent}>
                <Text style={styles.replyNickname}>{replyTo.nickname}</Text>
                <Text style={styles.replyText} numberOfLines={1}>{replyTo.content}</Text>
              </View>
              <TouchableOpacity onPress={() => setReplyTo(null)} style={styles.replyClose}>
                <Text style={styles.replyCloseText}>✕</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Edit Preview */}
          {editingMessage && (
            <View style={[styles.replyPreview, styles.editPreview]}>
              <View style={[styles.replyBar, styles.editBar]} />
              <View style={styles.replyContent}>
                <Text style={[styles.replyNickname, styles.editLabel]}>✏️ Düzenleniyor</Text>
                <Text style={styles.replyText} numberOfLines={1}>{editingMessage.content}</Text>
              </View>
              <TouchableOpacity
                onPress={() => { setEditingMessage(null); setInputText(''); }}
                style={styles.replyClose}
              >
                <Text style={styles.replyCloseText}>✕</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Input Bar */}
          <View style={styles.inputBar}>
            <TouchableOpacity
              onPress={() => setShowEmojiPicker(!showEmojiPicker)}
              style={styles.inputAction}
            >
              <Text style={styles.inputActionText}>😊</Text>
            </TouchableOpacity>
            <TextInput
              style={styles.textInput}
              value={inputText}
              onChangeText={setInputText}
              placeholder="Mesaj yaz..."
              placeholderTextColor={Colors.textMuted}
              multiline
              maxLength={500}
            />
            <TouchableOpacity onPress={handleSend} style={styles.sendBtn} disabled={!inputText.trim()}>
              <Text style={styles.sendIcon}>{editingMessage ? '✓' : '➤'}</Text>
            </TouchableOpacity>
          </View>
        </>
      ) : (
        <ScrollView style={styles.proposalList} contentContainerStyle={styles.proposalContent}>
          <TouchableOpacity style={styles.newProposalBtn} onPress={handleNewProposal}>
            <Text style={styles.newProposalIcon}>+</Text>
            <Text style={styles.newProposalText}>Yeni Teklif At</Text>
            {user?.proposalCredits !== undefined && (
              <View style={styles.creditBadge}>
                <Text style={styles.creditText}>{user.proposalCredits} hak</Text>
              </View>
            )}
          </TouchableOpacity>

          {activeProposals.length > 0 && (
            <>
              <Text style={styles.proposalSectionTitle}>⏳ Devam Eden Teklifler</Text>
              {activeProposals.map((proposal) => (
                <ProposalCard
                  key={proposal.id}
                  proposal={proposal}
                  onVote={(choice) => handleVote(proposal.id, choice)}
                  hasVoted={votedProposals.has(proposal.id)}
                />
              ))}
            </>
          )}

          {completedProposals.length > 0 && (
            <>
              <Text style={styles.proposalSectionTitle}>✅ Tamamlanan Teklifler</Text>
              {completedProposals.map((proposal) => (
                <ProposalCard key={proposal.id} proposal={proposal} hasVoted />
              ))}
            </>
          )}

          {roomProposals.length === 0 && (
            <View style={styles.emptyProposals}>
              <Text style={styles.emptyIcon}>🗳</Text>
              <Text style={styles.emptyText}>Henüz teklif yok</Text>
              <Text style={styles.emptySubtext}>İlk teklifi sen at!</Text>
            </View>
          )}

          <View style={{ height: 40 }} />
        </ScrollView>
      )}

      {/* Proposal Type Modal */}
      <Modal
        visible={showProposalModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowProposalModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>Teklif Türü Seç</Text>
            {[
              { type: 'vote', icon: '🗳', title: 'Oylama', desc: 'Evet / Hayır oylaması' },
              { type: 'participation', icon: '🙋', title: 'Katılım Çağrısı', desc: 'Olumlu / Olumsuz katılım' },
              { type: 'poll', icon: '📊', title: 'Anket', desc: 'Çoklu seçenekli anket' },
            ].map((item) => (
              <TouchableOpacity
                key={item.type}
                style={styles.proposalTypeItem}
                onPress={() => {
                  setShowProposalModal(false);
                  navigation.navigate('CreateProposal', { type: item.type, roomId: room.id });
                }}
              >
                <Text style={styles.proposalTypeIcon}>{item.icon}</Text>
                <View>
                  <Text style={styles.proposalTypeTitle}>{item.title}</Text>
                  <Text style={styles.proposalTypeDesc}>{item.desc}</Text>
                </View>
                <Text style={styles.arrow}>›</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity
              style={styles.modalCancel}
              onPress={() => setShowProposalModal(false)}
            >
              <Text style={styles.modalCancelText}>İptal</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  categoryDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  tab: {
    flex: 1,
    paddingVertical: Theme.spacing.sm,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: Colors.transparent,
  },
  tabActive: {
    borderBottomColor: Colors.primary,
  },
  tabText: {
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.sm,
    fontWeight: Theme.fontWeight.medium,
  },
  tabTextActive: {
    color: Colors.primary,
    fontWeight: Theme.fontWeight.semibold,
  },
  messageList: {
    paddingVertical: Theme.spacing.sm,
  },
  emojiPicker: {
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    padding: Theme.spacing.sm,
  },
  emojiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Theme.spacing.xs,
  },
  emojiBtn: {
    padding: Theme.spacing.xs,
  },
  emoji: {
    fontSize: 24,
  },
  replyPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.xs,
    gap: Theme.spacing.xs,
  },
  editPreview: {
    backgroundColor: 'rgba(245,158,11,0.1)',
  },
  replyBar: {
    width: 3,
    height: 36,
    backgroundColor: Colors.primary,
    borderRadius: 2,
  },
  editBar: {
    backgroundColor: Colors.premium,
  },
  replyContent: {
    flex: 1,
  },
  replyNickname: {
    color: Colors.primary,
    fontSize: Theme.fontSize.xs,
    fontWeight: Theme.fontWeight.semibold,
  },
  editLabel: {
    color: Colors.premium,
  },
  replyText: {
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.xs,
  },
  replyClose: {
    padding: Theme.spacing.xs,
  },
  replyCloseText: {
    color: Colors.textMuted,
    fontSize: Theme.fontSize.md,
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingHorizontal: Theme.spacing.sm,
    paddingVertical: Theme.spacing.xs,
    gap: Theme.spacing.xs,
  },
  inputAction: {
    padding: Theme.spacing.xs,
    marginBottom: 4,
  },
  inputActionText: {
    fontSize: 22,
  },
  textInput: {
    flex: 1,
    color: Colors.text,
    fontSize: Theme.fontSize.md,
    maxHeight: 100,
    paddingVertical: Theme.spacing.xs + 2,
    paddingHorizontal: Theme.spacing.sm,
    backgroundColor: Colors.card,
    borderRadius: Theme.borderRadius.full,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  sendIcon: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: Theme.fontWeight.bold,
  },
  proposalList: {
    flex: 1,
  },
  proposalContent: {
    padding: Theme.spacing.md,
  },
  newProposalBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    borderRadius: Theme.borderRadius.md,
    padding: Theme.spacing.md,
    marginBottom: Theme.spacing.md,
    gap: Theme.spacing.sm,
  },
  newProposalIcon: {
    color: Colors.white,
    fontSize: Theme.fontSize.xl,
    fontWeight: Theme.fontWeight.bold,
  },
  newProposalText: {
    flex: 1,
    color: Colors.white,
    fontSize: Theme.fontSize.md,
    fontWeight: Theme.fontWeight.semibold,
  },
  creditBadge: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: Theme.spacing.sm,
    paddingVertical: 3,
    borderRadius: Theme.borderRadius.full,
  },
  creditText: {
    color: Colors.white,
    fontSize: Theme.fontSize.xs,
    fontWeight: Theme.fontWeight.bold,
  },
  proposalSectionTitle: {
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.sm,
    fontWeight: Theme.fontWeight.semibold,
    marginBottom: Theme.spacing.sm,
    marginTop: Theme.spacing.xs,
  },
  emptyProposals: {
    alignItems: 'center',
    paddingVertical: Theme.spacing.xxl,
  },
  emptyIcon: {
    fontSize: 52,
    marginBottom: Theme.spacing.md,
  },
  emptyText: {
    color: Colors.text,
    fontSize: Theme.fontSize.lg,
    fontWeight: Theme.fontWeight.semibold,
    marginBottom: Theme.spacing.xs,
  },
  emptySubtext: {
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.md,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: Colors.overlay,
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: Theme.borderRadius.xl,
    borderTopRightRadius: Theme.borderRadius.xl,
    padding: Theme.spacing.lg,
    paddingBottom: Theme.spacing.xxl,
  },
  modalHandle: {
    width: 40,
    height: 4,
    backgroundColor: Colors.border,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: Theme.spacing.md,
  },
  modalTitle: {
    color: Colors.text,
    fontSize: Theme.fontSize.lg,
    fontWeight: Theme.fontWeight.bold,
    marginBottom: Theme.spacing.md,
    textAlign: 'center',
  },
  proposalTypeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Theme.spacing.md,
    borderRadius: Theme.borderRadius.md,
    backgroundColor: Colors.card,
    marginBottom: Theme.spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: Theme.spacing.md,
  },
  proposalTypeIcon: {
    fontSize: 28,
  },
  proposalTypeTitle: {
    color: Colors.text,
    fontSize: Theme.fontSize.md,
    fontWeight: Theme.fontWeight.semibold,
  },
  proposalTypeDesc: {
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.sm,
  },
  arrow: {
    color: Colors.textMuted,
    fontSize: Theme.fontSize.xl,
    marginLeft: 'auto',
  },
  modalCancel: {
    padding: Theme.spacing.md,
    alignItems: 'center',
    marginTop: Theme.spacing.xs,
  },
  modalCancelText: {
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.md,
  },
});
