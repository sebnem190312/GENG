import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Alert,
  Image,
} from 'react-native';
import { Message } from '../../types';
import { Colors } from '../../constants/colors';
import { Theme } from '../../constants/theme';

interface MessageBubbleProps {
  message: Message;
  isOwnMessage: boolean;
  onReply: (message: Message) => void;
  onEdit: (message: Message) => void;
  isAdmin?: boolean;
}

function formatTime(date: Date): string {
  return new Date(date).toLocaleTimeString('tr-TR', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({
  message,
  isOwnMessage,
  onReply,
  onEdit,
  isAdmin,
}) => {
  const [showActions, setShowActions] = useState(false);

  const handleLongPress = () => setShowActions(true);

  const handleReply = () => {
    setShowActions(false);
    onReply(message);
  };

  const handleEdit = () => {
    setShowActions(false);
    onEdit(message);
  };

  return (
    <TouchableWithoutFeedback onPress={() => setShowActions(false)}>
      <View style={[styles.container, isOwnMessage && styles.ownContainer]}>
        {!isOwnMessage && (
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{message.nickname.charAt(0).toUpperCase()}</Text>
            </View>
          </View>
        )}

        <View style={[styles.bubbleWrapper, isOwnMessage && styles.ownBubbleWrapper]}>
          {!isOwnMessage && (
            <View style={styles.nicknameRow}>
              <Text style={styles.nickname}>{message.nickname}</Text>
              {message.isPremium && (
                <View style={styles.premiumBadge}>
                  <Text style={styles.premiumText}>★ Premium</Text>
                </View>
              )}
            </View>
          )}

          <TouchableOpacity
            onLongPress={handleLongPress}
            activeOpacity={0.9}
            style={[styles.bubble, isOwnMessage ? styles.ownBubble : styles.otherBubble]}
          >
            {message.replyToId && (
              <View style={styles.replyPreview}>
                <View style={styles.replyBar} />
                <View style={styles.replyContent}>
                  <Text style={styles.replyNickname}>{message.replyToNickname}</Text>
                  <Text style={styles.replyText} numberOfLines={1}>
                    {message.replyToContent}
                  </Text>
                </View>
              </View>
            )}

            {message.imageUrl && (
              <Image
                source={{ uri: message.imageUrl }}
                style={styles.messageImage}
                resizeMode="cover"
              />
            )}

            <Text style={[styles.messageText, isOwnMessage && styles.ownMessageText]}>
              {message.content}
            </Text>

            <View style={styles.footer}>
              <Text style={[styles.time, isOwnMessage && styles.ownTime]}>
                {formatTime(message.createdAt)}
              </Text>
              {message.isEdited && (
                <Text style={[styles.edited, isOwnMessage && styles.ownTime]}> (düzenlendi)</Text>
              )}
            </View>
          </TouchableOpacity>

          {showActions && (
            <View style={[styles.actions, isOwnMessage && styles.ownActions]}>
              <TouchableOpacity style={styles.actionButton} onPress={handleReply}>
                <Text style={styles.actionText}>↩ Yanıtla</Text>
              </TouchableOpacity>
              {isOwnMessage && (
                <TouchableOpacity style={styles.actionButton} onPress={handleEdit}>
                  <Text style={styles.actionText}>✏️ Düzenle</Text>
                </TouchableOpacity>
              )}
              {isAdmin && !isOwnMessage && (
                <TouchableOpacity
                  style={[styles.actionButton, styles.dangerAction]}
                  onPress={() => {
                    setShowActions(false);
                    Alert.alert('Kullanıcı İşlemleri', `${message.nickname} için işlem seçin:`, [
                      { text: 'Sessize Al', onPress: () => {} },
                      { text: 'Odadan At', style: 'destructive', onPress: () => {} },
                      { text: 'İptal', style: 'cancel' },
                    ]);
                  }}
                >
                  <Text style={[styles.actionText, styles.dangerText]}>🚫 Yönet</Text>
                </TouchableOpacity>
              )}
            </View>
          )}
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.xs,
    alignItems: 'flex-end',
  },
  ownContainer: {
    flexDirection: 'row-reverse',
  },
  avatarContainer: {
    marginRight: Theme.spacing.xs,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  avatarText: {
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.sm,
    fontWeight: Theme.fontWeight.bold,
  },
  bubbleWrapper: {
    maxWidth: '75%',
  },
  ownBubbleWrapper: {
    alignItems: 'flex-end',
  },
  nicknameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 3,
    gap: Theme.spacing.xs,
  },
  nickname: {
    color: Colors.primary,
    fontSize: Theme.fontSize.xs,
    fontWeight: Theme.fontWeight.semibold,
  },
  premiumBadge: {
    backgroundColor: Colors.premiumBg,
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: Theme.borderRadius.full,
    borderWidth: 1,
    borderColor: Colors.premium,
  },
  premiumText: {
    color: Colors.premium,
    fontSize: 9,
    fontWeight: Theme.fontWeight.bold,
  },
  bubble: {
    borderRadius: Theme.borderRadius.md,
    padding: Theme.spacing.sm,
    maxWidth: '100%',
  },
  otherBubble: {
    backgroundColor: Colors.card,
    borderTopLeftRadius: 4,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  ownBubble: {
    backgroundColor: Colors.primary,
    borderTopRightRadius: 4,
  },
  replyPreview: {
    flexDirection: 'row',
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: Theme.borderRadius.sm,
    marginBottom: Theme.spacing.xs,
    overflow: 'hidden',
  },
  replyBar: {
    width: 3,
    backgroundColor: Colors.premium,
  },
  replyContent: {
    flex: 1,
    padding: Theme.spacing.xs,
  },
  replyNickname: {
    color: Colors.premium,
    fontSize: Theme.fontSize.xs,
    fontWeight: Theme.fontWeight.semibold,
  },
  replyText: {
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.xs,
  },
  messageImage: {
    width: 200,
    height: 150,
    borderRadius: Theme.borderRadius.sm,
    marginBottom: Theme.spacing.xs,
  },
  messageText: {
    color: Colors.text,
    fontSize: Theme.fontSize.md,
    lineHeight: 20,
  },
  ownMessageText: {
    color: Colors.white,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  time: {
    color: Colors.textMuted,
    fontSize: 10,
  },
  ownTime: {
    color: 'rgba(255,255,255,0.7)',
  },
  edited: {
    color: Colors.textMuted,
    fontSize: 10,
    fontStyle: 'italic',
  },
  actions: {
    flexDirection: 'row',
    backgroundColor: Colors.surfaceElevated,
    borderRadius: Theme.borderRadius.sm,
    marginTop: Theme.spacing.xs,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  ownActions: {
    flexDirection: 'row-reverse',
  },
  actionButton: {
    paddingVertical: Theme.spacing.xs,
    paddingHorizontal: Theme.spacing.sm,
  },
  dangerAction: {
    borderLeftWidth: 1,
    borderLeftColor: Colors.border,
  },
  actionText: {
    color: Colors.text,
    fontSize: Theme.fontSize.xs,
    fontWeight: Theme.fontWeight.medium,
  },
  dangerText: {
    color: Colors.error,
  },
});
