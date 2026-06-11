import apiClient from '@/lib/api-client';
import type { ApiResponse, AuthResponse, LoginCredentials } from '@/types';

export const authService = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const { data } = await apiClient.post<any>('/auth/login', credentials);
    // Some backends wrap the response in a 'data' object, others return it directly
    return data.data ?? data;
  },

  logout: async (refreshToken: string): Promise<void> => {
    try {
      await apiClient.post('/auth/logout', { refreshToken });
    } catch {
      // Ignore logout errors — we clear local state regardless
    }
  },

  refreshToken: async (refreshToken: string): Promise<AuthResponse> => {
    const { data } = await apiClient.post<any>('/auth/refresh', {
      refreshToken,
    });
    return data.data ?? data;
  },
};
