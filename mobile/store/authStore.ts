import { create } from 'zustand';
import { storage } from '../utils/storage';
import { socketService } from '../services/socket';

export interface User {
  id: string;
  username: string;
  isOnline?: boolean;
  lastSeen?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (user: User, token: string) => Promise<void>;
  logout: () => Promise<void>;
  initializeAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isLoading: true,
  login: async (user, token) => {
    await storage.setItem('user', JSON.stringify(user));
    await storage.setItem('token', token);
    set({ user, token });
    socketService.connect(token);
  },
  logout: async () => {
    await storage.removeItem('user');
    await storage.removeItem('token');
    set({ user: null, token: null });
    socketService.disconnect();
  },
  initializeAuth: async () => {
    try {
      const userStr = await storage.getItem('user');
      const token = await storage.getItem('token');
      if (userStr && token) {
        set({ user: JSON.parse(userStr), token, isLoading: false });
        socketService.connect(token);
      } else {
        set({ isLoading: false });
      }
    } catch (e) {
      set({ isLoading: false });
    }
  },
}));
