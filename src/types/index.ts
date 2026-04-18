export type MembershipType = 'standard' | 'premium';

export type RoomCategory = 'general' | 'social' | 'political' | 'economic';

export type ProposalType = 'vote' | 'participation' | 'poll';

export type ProposalStatus = 'active' | 'completed';

export interface User {
  id: string;
  phone: string;
  nickname: string;
  membershipType: MembershipType;
  primaryLocation: District;
  secondaryLocation?: District;
  monthlyScore: number;
  generalScore: number;
  monthlyIntensityRatio: number;
  generalIntensityRatio: number;
  joinedAt: Date;
  lastLoginAt: Date;
  avgDailyAppTime: number;
  isPremium: boolean;
  proposalCredits: number;
}

export interface City {
  id: string;
  name: string;
  plate: number;
}

export interface District {
  id: string;
  name: string;
  cityId: string;
  cityName: string;
}

export interface Room {
  id: string;
  name: string;
  category: RoomCategory;
  mission: string;
  purpose: string;
  memberCount: number;
  createdAt: Date;
  adminId: string;
  minParticipationRate: number;
  districtId: string;
  isGeneral: boolean;
}

export interface Message {
  id: string;
  roomId: string;
  userId: string;
  nickname: string;
  isPremium: boolean;
  content: string;
  imageUrl?: string;
  replyToId?: string;
  replyToContent?: string;
  replyToNickname?: string;
  createdAt: Date;
  editedAt?: Date;
  isEdited: boolean;
}

export interface Proposal {
  id: string;
  roomId: string;
  userId: string;
  nickname: string;
  type: ProposalType;
  title: string;
  description: string;
  status: ProposalStatus;
  createdAt: Date;
  expiresAt: Date;
  completedAt?: Date;
  totalVotes: number;
  participationRate: number;
  result?: ProposalResult;
}

export interface VoteProposal extends Proposal {
  type: 'vote';
  yesCount: number;
  noCount: number;
}

export interface ParticipationProposal extends Proposal {
  type: 'participation';
  positiveCount: number;
  negativeCount: number;
}

export interface PollProposal extends Proposal {
  type: 'poll';
  options: PollOption[];
}

export interface PollOption {
  id: string;
  text: string;
  voteCount: number;
}

export interface ProposalResult {
  winner?: string;
  summary: string;
}

export interface BanRecord {
  id: string;
  roomId: string;
  roomName: string;
  reason: string;
  type: 'muted' | 'kicked';
  duration?: number;
  startedAt: Date;
  endsAt?: Date;
}

export interface ScoreData {
  monthlyScore: number;
  generalScore: number;
  monthlyIntensityRatio: number;
  generalIntensityRatio: number;
}

export type LocationPermission = 'granted' | 'denied' | 'undetermined';

export interface AdminUser extends User {
  adminPermissions: AdminPermission[];
}

export type AdminPermission =
  | 'view_users'
  | 'freeze_users'
  | 'delete_users'
  | 'upgrade_users'
  | 'view_revenue'
  | 'view_analytics';

export interface RevenueData {
  week: string;
  premiumRevenue: number;
  proposalCreditRevenue: number;
  totalRevenue: number;
  byCity: Record<string, number>;
}

export interface AppStats {
  totalUsers: number;
  premiumUsers: number;
  totalRooms: number;
  weeklyProposalCredits: number;
  weeklyPremiumMembers: number;
  usersByCity: Record<string, number>;
  usersByDistrict: Record<string, number>;
  roomsByCategory: Record<RoomCategory, number>;
}
