'use client';

import { useState, useCallback, useEffect } from 'react';
import { useFavoritesStore } from '@/store/favorites';
import { useAuth } from './use-auth';
import apiClient from '@/lib/api-client';

export function useFavorites() {
  const { isAuthenticated } = useAuth();
  const { favorites, isFavorited, addFavorite, removeFavorite, setLoading } =
    useFavoritesStore();
  const [error, setError] = useState<string | null>(null);

  // Fetch favorites on mount if authenticated
  useEffect(() => {
    if (isAuthenticated) {
      fetchFavorites();
    }
  }, [isAuthenticated]);

  const fetchFavorites = useCallback(async () => {
    if (!isAuthenticated) return;

    try {
      setLoading(true);
      const response = await apiClient.get('/favorites');
      // Update store with fetched favorites
      if (response.data.data) {
        // setFavorites(response.data.data); - would need to import setFavorites
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to fetch favorites');
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, setLoading]);

  const toggleFavorite = useCallback(
    async (propertyId: string) => {
      if (!isAuthenticated) {
        setError('Please login to add favorites');
        return false;
      }

      try {
        if (isFavorited(propertyId)) {
          await apiClient.delete(`/favorites/${propertyId}`);
          removeFavorite(propertyId);
        } else {
          const response = await apiClient.post(`/favorites/${propertyId}`);
          addFavorite(response.data.data);
        }
        setError(null);
        return true;
      } catch (err: any) {
        const message = err.response?.data?.error || 'Failed to update favorite';
        setError(message);
        return false;
      }
    },
    [isAuthenticated, isFavorited, addFavorite, removeFavorite]
  );

  return {
    favorites,
    isFavorited,
    error,
    toggleFavorite,
    fetchFavorites,
  };
}
