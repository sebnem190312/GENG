import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Proposal, VoteProposal, PollProposal, ParticipationProposal } from '../../types';
import { Colors } from '../../constants/colors';
import { Theme } from '../../constants/theme';

interface ProposalCardProps {
  proposal: Proposal;
  onVote?: (choice: string) => void;
  hasVoted?: boolean;
}

function formatCountdown(expiresAt: Date): string {
  const now = Date.now();
  const diff = new Date(expiresAt).getTime() - now;
  if (diff <= 0) return 'Süresi doldu';
  const hours = Math.floor(diff / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  return `${hours}s ${minutes}dk kaldı`;
}

function formatDate(date: Date): string {
  return new Date(date).toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

const TYPE_CONFIG = {
  vote: { label: 'Oylama', icon: '🗳', color: Colors.info },
  participation: { label: 'Katılım', icon: '🙋', color: Colors.success },
  poll: { label: 'Anket', icon: '📊', color: Colors.category.social },
};

export const ProposalCard: React.FC<ProposalCardProps> = ({
  proposal,
  onVote,
  hasVoted = false,
}) => {
  const config = TYPE_CONFIG[proposal.type];
  const isActive = proposal.status === 'active';

  return (
    <View style={[styles.container, !isActive && styles.completedContainer]}>
      <View style={styles.header}>
        <View style={[styles.typeBadge, { backgroundColor: `${config.color}20` }]}>
          <Text style={styles.typeIcon}>{config.icon}</Text>
          <Text style={[styles.typeLabel, { color: config.color }]}>{config.label}</Text>
        </View>
        {isActive ? (
          <View style={styles.timerBadge}>
            <Text style={styles.timerText}>⏱ {formatCountdown(proposal.expiresAt)}</Text>
          </View>
        ) : (
          <View style={styles.completedBadge}>
            <Text style={styles.completedText}>✓ Tamamlandı</Text>
          </View>
        )}
      </View>

      <Text style={styles.title}>{proposal.title}</Text>
      <Text style={styles.description}>{proposal.description}</Text>

      {isActive && !hasVoted && onVote && (
        <VoteActions proposal={proposal} onVote={onVote} />
      )}

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          👤 {proposal.nickname} · 🗳 {proposal.totalVotes} oy
        </Text>
        {!isActive && proposal.completedAt && (
          <Text style={styles.footerText}>{formatDate(proposal.completedAt)}</Text>
        )}
      </View>

      {!isActive && (
        <View style={styles.resultBar}>
          <View
            style={[
              styles.resultFill,
              { width: `${Math.round(proposal.participationRate * 100)}%` },
            ]}
          />
          <Text style={styles.resultText}>
            Katılım: %{Math.round(proposal.participationRate * 100)}
          </Text>
        </View>
      )}
    </View>
  );
};

const VoteActions: React.FC<{ proposal: Proposal; onVote: (choice: string) => void }> = ({
  proposal,
  onVote,
}) => {
  if (proposal.type === 'vote') {
    return (
      <View style={styles.voteActions}>
        <TouchableOpacity
          style={[styles.voteBtn, styles.yesBtn]}
          onPress={() => onVote('yes')}
        >
          <Text style={styles.voteBtnText}>✓ Evet</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.voteBtn, styles.noBtn]}
          onPress={() => onVote('no')}
        >
          <Text style={styles.voteBtnText}>✗ Hayır</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (proposal.type === 'participation') {
    return (
      <View style={styles.voteActions}>
        <TouchableOpacity
          style={[styles.voteBtn, styles.positiveBtn]}
          onPress={() => onVote('positive')}
        >
          <Text style={styles.voteBtnText}>👍 Katılıyorum</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.voteBtn, styles.negativeBtn]}
          onPress={() => onVote('negative')}
        >
          <Text style={styles.voteBtnText}>👎 Katılmıyorum</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (proposal.type === 'poll') {
    const pollProposal = proposal as PollProposal;
    const options = pollProposal.options || [
      { id: '1', text: 'Seçenek A', voteCount: 0 },
      { id: '2', text: 'Seçenek B', voteCount: 0 },
    ];
    return (
      <View style={styles.pollOptions}>
        {options.map((option) => (
          <TouchableOpacity
            key={option.id}
            style={styles.pollOption}
            onPress={() => onVote(option.id)}
          >
            <Text style={styles.pollOptionText}>{option.text}</Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  }

  return null;
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.card,
    borderRadius: Theme.borderRadius.md,
    padding: Theme.spacing.md,
    marginBottom: Theme.spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  completedContainer: {
    opacity: 0.85,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Theme.spacing.sm,
  },
  typeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: Theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: Theme.borderRadius.full,
  },
  typeIcon: {
    fontSize: 13,
  },
  typeLabel: {
    fontSize: Theme.fontSize.xs,
    fontWeight: Theme.fontWeight.semibold,
  },
  timerBadge: {
    backgroundColor: 'rgba(239,68,68,0.15)',
    paddingHorizontal: Theme.spacing.sm,
    paddingVertical: 3,
    borderRadius: Theme.borderRadius.full,
  },
  timerText: {
    color: Colors.error,
    fontSize: Theme.fontSize.xs,
    fontWeight: Theme.fontWeight.medium,
  },
  completedBadge: {
    backgroundColor: 'rgba(34,197,94,0.15)',
    paddingHorizontal: Theme.spacing.sm,
    paddingVertical: 3,
    borderRadius: Theme.borderRadius.full,
  },
  completedText: {
    color: Colors.success,
    fontSize: Theme.fontSize.xs,
    fontWeight: Theme.fontWeight.medium,
  },
  title: {
    color: Colors.text,
    fontSize: Theme.fontSize.md,
    fontWeight: Theme.fontWeight.semibold,
    marginBottom: Theme.spacing.xs,
  },
  description: {
    color: Colors.textSecondary,
    fontSize: Theme.fontSize.sm,
    lineHeight: 18,
    marginBottom: Theme.spacing.md,
  },
  voteActions: {
    flexDirection: 'row',
    gap: Theme.spacing.sm,
    marginBottom: Theme.spacing.sm,
  },
  voteBtn: {
    flex: 1,
    paddingVertical: Theme.spacing.sm,
    borderRadius: Theme.borderRadius.md,
    alignItems: 'center',
  },
  yesBtn: { backgroundColor: 'rgba(34,197,94,0.2)', borderWidth: 1, borderColor: Colors.success },
  noBtn: { backgroundColor: 'rgba(239,68,68,0.2)', borderWidth: 1, borderColor: Colors.error },
  positiveBtn: { backgroundColor: 'rgba(34,197,94,0.2)', borderWidth: 1, borderColor: Colors.success },
  negativeBtn: { backgroundColor: 'rgba(239,68,68,0.2)', borderWidth: 1, borderColor: Colors.error },
  voteBtnText: {
    color: Colors.text,
    fontSize: Theme.fontSize.sm,
    fontWeight: Theme.fontWeight.semibold,
  },
  pollOptions: {
    gap: Theme.spacing.xs,
    marginBottom: Theme.spacing.sm,
  },
  pollOption: {
    backgroundColor: Colors.surfaceElevated,
    borderRadius: Theme.borderRadius.sm,
    padding: Theme.spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  pollOptionText: {
    color: Colors.text,
    fontSize: Theme.fontSize.sm,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Theme.spacing.xs,
  },
  footerText: {
    color: Colors.textMuted,
    fontSize: Theme.fontSize.xs,
  },
  resultBar: {
    height: 6,
    backgroundColor: Colors.border,
    borderRadius: Theme.borderRadius.full,
    marginTop: Theme.spacing.sm,
    overflow: 'hidden',
    position: 'relative',
    justifyContent: 'center',
  },
  resultFill: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: Colors.success,
    borderRadius: Theme.borderRadius.full,
  },
  resultText: {
    color: Colors.textMuted,
    fontSize: 10,
    textAlign: 'center',
    zIndex: 1,
  },
});
