import { create } from 'zustand';
import { User, MembershipType } from '../types';

interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  isLoading: boolean;
  phone: string;
  otpSent: boolean;

  setPhone: (phone: string) => void;
  sendOTP: (phone: string) => Promise<void>;
  verifyOTP: (code: string) => Promise<boolean>;
  setNickname: (nickname: string) => void;
  acceptKVKK: () => void;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
  upgradeToPremium: () => void;
  purchaseProposalCredits: (count: number) => void;
  useProposalCredit: () => boolean;
}

const MOCK_USER: User = {
  id: 'user-1',
  phone: '',
  nickname: '',
  membershipType: 'standard',
  primaryLocation: {
    id: 'ist-kadikoy',
    name: 'Kadıköy',
    cityId: 'istanbul',
    cityName: 'İstanbul',
  },
  secondaryLocation: undefined,
  monthlyScore: 85,
  generalScore: 88,
  monthlyIntensityRatio: 0.72,
  generalIntensityRatio: 0.75,
  joinedAt: new Date('2024-01-15'),
  lastLoginAt: new Date(),
  avgDailyAppTime: 42,
  isPremium: false,
  proposalCredits: 3,
};

export const useAuthStore = create<AuthState>((set, get) => ({
  isAuthenticated: false,
  user: null,
  isLoading: false,
  phone: '',
  otpSent: false,

  setPhone: (phone) => set({ phone }),

  sendOTP: async (phone) => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 1000));
    set({ otpSent: true, isLoading: false, phone });
  },

  verifyOTP: async (code) => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const isValid = code === '123456';
    if (isValid) {
      set({ isLoading: false });
    } else {
      set({ isLoading: false });
    }
    return isValid;
  },

  setNickname: (nickname) => {
    set((state) => ({
      user: state.user
        ? { ...state.user, nickname }
        : { ...MOCK_USER, nickname, phone: state.phone },
    }));
  },

  acceptKVKK: () => {
    const { user, phone } = get();
    if (!user) {
      set({ user: { ...MOCK_USER, phone } });
    }
  },

  logout: () => {
    set({ isAuthenticated: false, user: null, otpSent: false, phone: '' });
  },

  updateUser: (updates) => {
    set((state) => ({
      user: state.user ? { ...state.user, ...updates } : null,
    }));
  },

  upgradeToPremium: () => {
    set((state) => ({
      user: state.user
        ? { ...state.user, membershipType: 'premium' as MembershipType, isPremium: true }
        : null,
    }));
  },

  purchaseProposalCredits: (count) => {
    set((state) => ({
      user: state.user
        ? { ...state.user, proposalCredits: state.user.proposalCredits + count }
        : null,
    }));
  },

  useProposalCredit: () => {
    const { user } = get();
    if (!user || user.proposalCredits <= 0) return false;
    set((state) => ({
      user: state.user
        ? { ...state.user, proposalCredits: state.user.proposalCredits - 1 }
        : null,
    }));
    return true;
  },
}));
