'use client';

import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useAuthStore } from '@/store/auth-store';
import { authService } from '@/features/auth/services/auth.service';
import { ROUTES } from '@/constants';
import type { LoginCredentials } from '@/types';

export function useLogin() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);

  return useMutation({
    mutationFn: (credentials: LoginCredentials) =>
      authService.login(credentials),
    onSuccess: (data) => {
      setAuth(data.user, {
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
      });
      toast.success('Welcome back!', {
        description: `Logged in as ${data.user.name}`,
      });
      router.replace(ROUTES.DASHBOARD);
    },
    onError: (error: Error & { response?: { data?: { message?: string } } }) => {
      const message =
        error.response?.data?.message ?? 'Invalid credentials. Please try again.';
      toast.error('Login Failed', { description: message });
    },
  });
}

export function useLogout() {
  const router = useRouter();
  const clearAuth = useAuthStore((s) => s.clearAuth);

  return useMutation({
    mutationFn: async () => {
      const { refreshToken } = useAuthStore.getState();
      if (refreshToken) {
        await authService.logout(refreshToken);
      }
    },
    onSettled: () => {
      clearAuth();
      router.replace(ROUTES.LOGIN);
      toast.success('Logged out successfully');
    },
  });
}
