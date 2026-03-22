'use client';

import { useCallback } from 'react';
import { useAuthStore } from '@/store/auth';
import { useRouter } from 'next/navigation';
import apiClient from '@/lib/api-client';
import { User, LoginRequest, RegisterRequest } from '@/types';

export function useAuth() {
  const { user, token, setUser, setToken, logout, isAuthenticated } =
    useAuthStore();
  const router = useRouter();

  const login = useCallback(
    async (credentials: LoginRequest) => {
      try {
        const response = await apiClient.post('/auth/login', credentials);
        const { data } = response.data;

        setToken(data.accessToken);
        setUser(data.user);

        localStorage.setItem('token', data.accessToken);
        localStorage.setItem('user', JSON.stringify(data.user));

        router.push('/');
        return data;
      } catch (error: any) {
        throw new Error(error.response?.data?.error || 'Login failed');
      }
    },
    [setToken, setUser, router]
  );

  const register = useCallback(
    async (data: RegisterRequest) => {
      try {
        const response = await apiClient.post('/auth/register', data);
        const { data: responseData } = response.data;

        setToken(responseData.accessToken);
        setUser(responseData.user);

        localStorage.setItem('token', responseData.accessToken);
        localStorage.setItem('user', JSON.stringify(responseData.user));

        router.push('/');
        return responseData;
      } catch (error: any) {
        throw new Error(error.response?.data?.error || 'Registration failed');
      }
    },
    [setToken, setUser, router]
  );

  const handleLogout = useCallback(() => {
    logout();
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/');
  }, [logout, router]);

  return {
    user,
    token,
    isAuthenticated: isAuthenticated(),
    login,
    register,
    logout: handleLogout,
  };
}
