import { create } from 'zustand';
import { Room, Message, Proposal, RoomCategory, ProposalType } from '../types';

interface RoomState {
  rooms: Room[];
  currentRoom: Room | null;
  messages: Record<string, Message[]>;
  proposals: Record<string, Proposal[]>;
  joinedRoomIds: string[];

  setCurrentRoom: (room: Room | null) => void;
  loadRooms: (districtId: string) => void;
  joinRoom: (roomId: string) => void;
  leaveRoom: (roomId: string) => void;
  sendMessage: (roomId: string, content: string, replyToId?: string, imageUrl?: string) => void;
  editMessage: (roomId: string, messageId: string, newContent: string) => void;
  createRoom: (data: CreateRoomData) => Room;
  createProposal: (data: CreateProposalData) => Proposal;
  voteOnProposal: (proposalId: string, roomId: string, choice: string) => void;
}

export interface CreateRoomData {
  name: string;
  category: RoomCategory;
  purpose: string;
  mission: string;
  minParticipationRate: number;
  districtId: string;
  adminId: string;
}

export interface CreateProposalData {
  roomId: string;
  userId: string;
  nickname: string;
  type: ProposalType;
  title: string;
  description: string;
  options?: string[];
}

const MOCK_ROOMS: Room[] = [
  {
    id: 'room-general',
    name: 'Genel Sohbet',
    category: 'general',
    mission: 'Kadıköy sakinlerinin bir araya geldiği genel sohbet odası',
    purpose: 'Genel iletişim',
    memberCount: 1247,
    createdAt: new Date('2024-01-01'),
    adminId: 'admin-1',
    minParticipationRate: 51,
    districtId: 'ist-kadikoy',
    isGeneral: true,
  },
  {
    id: 'room-sosyal-1',
    name: 'Kadıköy Dayanışma',
    category: 'social',
    mission: 'Kadıköylüler olarak sosyal dayanışmayı güçlendirmek',
    purpose: 'Sosyal yardımlaşma ve dayanışma platformu',
    memberCount: 432,
    createdAt: new Date('2024-02-10'),
    adminId: 'user-5',
    minParticipationRate: 60,
    districtId: 'ist-kadikoy',
    isGeneral: false,
  },
  {
    id: 'room-politik-1',
    name: 'Kadıköy Siyasi Forum',
    category: 'political',
    mission: 'Siyasi görüşlerin özgürce paylaşıldığı demokratik bir platform',
    purpose: 'Siyasi tartışma ve görüş alışverişi',
    memberCount: 289,
    createdAt: new Date('2024-03-05'),
    adminId: 'user-8',
    minParticipationRate: 70,
    districtId: 'ist-kadikoy',
    isGeneral: false,
  },
  {
    id: 'room-ekonomi-1',
    name: 'Kadıköy Esnaf Birliği',
    category: 'economic',
    mission: 'Kadıköy esnafı ve yerel ekonomiyi desteklemek',
    purpose: 'Ekonomik konular ve esnaf dayanışması',
    memberCount: 178,
    createdAt: new Date('2024-04-12'),
    adminId: 'user-12',
    minParticipationRate: 55,
    districtId: 'ist-kadikoy',
    isGeneral: false,
  },
  {
    id: 'room-sosyal-2',
    name: 'Kadıköy Çevre Girişimi',
    category: 'social',
    mission: 'Kadıköy'ün çevresel sorunlarına çözüm üretmek',
    purpose: 'Çevre ve sürdürülebilirlik',
    memberCount: 315,
    createdAt: new Date('2024-05-20'),
    adminId: 'user-15',
    minParticipationRate: 65,
    districtId: 'ist-kadikoy',
    isGeneral: false,
  },
];

const MOCK_MESSAGES: Message[] = [
  {
    id: 'msg-1',
    roomId: 'room-general',
    userId: 'user-2',
    nickname: 'deniz_k',
    isPremium: true,
    content: 'Merhaba! Bu odaya katıldım, harika bir platform.',
    createdAt: new Date(Date.now() - 3600000 * 2),
    isEdited: false,
  },
  {
    id: 'msg-2',
    roomId: 'room-general',
    userId: 'user-3',
    nickname: 'mert_34',
    isPremium: false,
    content: 'Hoş geldin! Kadıköy\'den misin?',
    replyToId: 'msg-1',
    replyToContent: 'Merhaba! Bu odaya katıldım, harika bir platform.',
    replyToNickname: 'deniz_k',
    createdAt: new Date(Date.now() - 3600000),
    isEdited: false,
  },
  {
    id: 'msg-3',
    roomId: 'room-general',
    userId: 'user-2',
    nickname: 'deniz_k',
    isPremium: true,
    content: 'Evet, Moda tarafındayım. Çok güzel bir sistem kurulmuş.',
    createdAt: new Date(Date.now() - 1800000),
    isEdited: false,
  },
];

const MOCK_PROPOSALS: Proposal[] = [
  {
    id: 'prop-1',
    roomId: 'room-general',
    userId: 'user-4',
    nickname: 'ahmet_y',
    type: 'vote',
    title: 'Kadıköy Meydanı\'na bisiklet yolu yapılmalı mı?',
    description: 'Kadıköy Meydanı\'ndan rıhtıma uzanan bir bisiklet yolu inşası önerilmektedir.',
    status: 'active',
    createdAt: new Date(Date.now() - 7200000),
    expiresAt: new Date(Date.now() + 86400000 - 7200000),
    totalVotes: 89,
    participationRate: 0.71,
  } as Proposal,
  {
    id: 'prop-2',
    roomId: 'room-general',
    userId: 'user-6',
    nickname: 'selin_m',
    type: 'poll',
    title: 'Kadıköy\'ün en büyük sorunu nedir?',
    description: 'Kadıköy\'ümüzün en acil çözüm bekleyen problemi hangisi?',
    status: 'active',
    createdAt: new Date(Date.now() - 14400000),
    expiresAt: new Date(Date.now() + 86400000 - 14400000),
    totalVotes: 156,
    participationRate: 0.83,
  } as Proposal,
  {
    id: 'prop-3',
    roomId: 'room-general',
    userId: 'user-7',
    nickname: 'kemal_b',
    type: 'participation',
    title: 'Pazar günü sahil temizliği organizasyonu',
    description: 'Bu pazar sabahı 10:00\'da Moda Sahili\'nde çevre temizliği yapılacak. Katılmak ister misiniz?',
    status: 'completed',
    createdAt: new Date(Date.now() - 172800000),
    expiresAt: new Date(Date.now() - 86400000),
    completedAt: new Date(Date.now() - 86400000),
    totalVotes: 203,
    participationRate: 0.91,
  } as Proposal,
];

export const useRoomStore = create<RoomState>((set, get) => ({
  rooms: MOCK_ROOMS,
  currentRoom: null,
  messages: { 'room-general': MOCK_MESSAGES },
  proposals: { 'room-general': MOCK_PROPOSALS },
  joinedRoomIds: ['room-general'],

  setCurrentRoom: (room) => set({ currentRoom: room }),

  loadRooms: (districtId) => {
    // In real app, fetch from API
    set({ rooms: MOCK_ROOMS });
  },

  joinRoom: (roomId) => {
    set((state) => ({
      joinedRoomIds: state.joinedRoomIds.includes(roomId)
        ? state.joinedRoomIds
        : [...state.joinedRoomIds, roomId],
      rooms: state.rooms.map((r) =>
        r.id === roomId ? { ...r, memberCount: r.memberCount + 1 } : r,
      ),
    }));
  },

  leaveRoom: (roomId) => {
    set((state) => ({
      joinedRoomIds: state.joinedRoomIds.filter((id) => id !== roomId),
      rooms: state.rooms.map((r) =>
        r.id === roomId ? { ...r, memberCount: Math.max(0, r.memberCount - 1) } : r,
      ),
    }));
  },

  sendMessage: (roomId, content, replyToId, imageUrl) => {
    const newMsg: Message = {
      id: `msg-${Date.now()}`,
      roomId,
      userId: 'user-1',
      nickname: 'sen',
      isPremium: false,
      content,
      imageUrl,
      replyToId,
      createdAt: new Date(),
      isEdited: false,
    };

    if (replyToId) {
      const roomMessages = get().messages[roomId] || [];
      const replied = roomMessages.find((m) => m.id === replyToId);
      if (replied) {
        newMsg.replyToContent = replied.content;
        newMsg.replyToNickname = replied.nickname;
      }
    }

    set((state) => ({
      messages: {
        ...state.messages,
        [roomId]: [...(state.messages[roomId] || []), newMsg],
      },
    }));
  },

  editMessage: (roomId, messageId, newContent) => {
    set((state) => ({
      messages: {
        ...state.messages,
        [roomId]: (state.messages[roomId] || []).map((m) =>
          m.id === messageId
            ? { ...m, content: newContent, isEdited: true, editedAt: new Date() }
            : m,
        ),
      },
    }));
  },

  createRoom: (data) => {
    const newRoom: Room = {
      id: `room-${Date.now()}`,
      name: data.name,
      category: data.category,
      mission: data.mission,
      purpose: data.purpose,
      memberCount: 1,
      createdAt: new Date(),
      adminId: data.adminId,
      minParticipationRate: data.minParticipationRate,
      districtId: data.districtId,
      isGeneral: false,
    };

    set((state) => ({
      rooms: [...state.rooms, newRoom],
      joinedRoomIds: [...state.joinedRoomIds, newRoom.id],
    }));

    return newRoom;
  },

  createProposal: (data) => {
    const now = new Date();
    const expiresAt = new Date(now.getTime() + 86400000);

    const newProposal: Proposal = {
      id: `prop-${Date.now()}`,
      roomId: data.roomId,
      userId: data.userId,
      nickname: data.nickname,
      type: data.type,
      title: data.title,
      description: data.description,
      status: 'active',
      createdAt: now,
      expiresAt,
      totalVotes: 0,
      participationRate: 0,
    };

    set((state) => ({
      proposals: {
        ...state.proposals,
        [data.roomId]: [...(state.proposals[data.roomId] || []), newProposal],
      },
    }));

    return newProposal;
  },

  voteOnProposal: (proposalId, roomId, choice) => {
    set((state) => ({
      proposals: {
        ...state.proposals,
        [roomId]: (state.proposals[roomId] || []).map((p) =>
          p.id === proposalId
            ? { ...p, totalVotes: p.totalVotes + 1 }
            : p,
        ),
      },
    }));
  },
}));
