import { create } from 'zustand';
import { User } from '@/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  phoneNumber: string;
  otpSent: boolean;
  
  setPhoneNumber: (phone: string) => void;
  sendOtp: () => Promise<boolean>;
  verifyOtp: (otp: string) => Promise<boolean>;
  setupProfile: (name: string, avatar?: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  phoneNumber: '',
  otpSent: false,

  setPhoneNumber: (phone) => set({ phoneNumber: phone }),

  sendOtp: async () => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 1500));
    set({ isLoading: false, otpSent: true });
    return true;
  },

  verifyOtp: async (otp: string) => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 1500));
    if (otp === '123456' || otp.length === 6) {
      set({ isLoading: false });
      return true;
    }
    set({ isLoading: false });
    return false;
  },

  setupProfile: async (name: string, avatar?: string) => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const user: User = {
      id: 'user_' + Date.now(),
      phoneNumber: get().phoneNumber,
      name,
      avatar: avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=059669&color=fff&size=200`,
      bio: 'Hey there! I am using Forest Chat',
      status: 'Available',
      lastSeen: new Date(),
      isOnline: true,
      blockedUsers: [],
    };
    set({ user, isAuthenticated: true, isLoading: false });
    return true;
  },

  logout: () => {
    set({
      user: null,
      isAuthenticated: false,
      phoneNumber: '',
      otpSent: false,
    });
  },

  updateProfile: (updates) => {
    const { user } = get();
    if (user) {
      set({ user: { ...user, ...updates } });
    }
  },
}));