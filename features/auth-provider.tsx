'use client';

import React, { useEffect } from 'react';
import { useAuthStore } from '@/store/auth';
import apiClient from '@/lib/api-client';
import { User } from '@/types';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { setUser, setToken, setLoading } = useAuthStore();

  useEffect(() => {
    // Check if token exists in localStorage and user is not set
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');

    if (token && userStr) {
      setToken(token);
      try {
        const user = JSON.parse(userStr);
        setUser(user);
      } catch (e) {
        localStorage.removeItem('user');
      }
    }

    setLoading(false);
  }, [setUser, setToken, setLoading]);

  return <>{children}</>;
}
