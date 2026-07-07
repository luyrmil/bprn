import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';

const KEYS = {
  ACCESS_TOKEN: 'spotify_access_token',
  REFRESH_TOKEN: 'spotify_refresh_token',
  EXPIRES_AT: 'spotify_expires_at',
} as const;

interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  expiresAt: number | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  setTokens: (access: string, refresh: string, expiresIn: number) => Promise<void>;
  clearTokens: () => Promise<void>;
  loadStoredTokens: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  accessToken: null,
  refreshToken: null,
  expiresAt: null,
  isLoading: true,
  isAuthenticated: false,

  setTokens: async (access, refresh, expiresIn) => {
    const expiresAt = Date.now() + expiresIn * 1000;
    await Promise.all([
      SecureStore.setItemAsync(KEYS.ACCESS_TOKEN, access),
      SecureStore.setItemAsync(KEYS.REFRESH_TOKEN, refresh),
      SecureStore.setItemAsync(KEYS.EXPIRES_AT, String(expiresAt)),
    ]);
    set({ accessToken: access, refreshToken: refresh, expiresAt, isAuthenticated: true });
  },

  clearTokens: async () => {
    await Promise.all([
      SecureStore.deleteItemAsync(KEYS.ACCESS_TOKEN),
      SecureStore.deleteItemAsync(KEYS.REFRESH_TOKEN),
      SecureStore.deleteItemAsync(KEYS.EXPIRES_AT),
    ]);
    set({ accessToken: null, refreshToken: null, expiresAt: null, isAuthenticated: false });
  },

  loadStoredTokens: async () => {
    const [access, refresh, expiresAtStr] = await Promise.all([
      SecureStore.getItemAsync(KEYS.ACCESS_TOKEN),
      SecureStore.getItemAsync(KEYS.REFRESH_TOKEN),
      SecureStore.getItemAsync(KEYS.EXPIRES_AT),
    ]);
    const expiresAt = expiresAtStr ? Number(expiresAtStr) : null;
    const isAuthenticated = !!access && !!expiresAt && Date.now() < expiresAt;
    set({ accessToken: access, refreshToken: refresh, expiresAt, isLoading: false, isAuthenticated });
  },
}));