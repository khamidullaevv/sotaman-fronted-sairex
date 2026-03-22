import { create } from 'zustand';
import { Favorite } from '@/types';

interface FavoritesStore {
  favorites: Favorite[];
  loading: boolean;
  
  setFavorites: (favorites: Favorite[]) => void;
  addFavorite: (favorite: Favorite) => void;
  removeFavorite: (propertyId: string) => void;
  isFavorited: (propertyId: string) => boolean;
  setLoading: (loading: boolean) => void;
}

export const useFavoritesStore = create<FavoritesStore>((set, get) => ({
  favorites: [],
  loading: false,
  
  setFavorites: (favorites) => set({ favorites }),
  
  addFavorite: (favorite) =>
    set((state) => ({
      favorites: [...state.favorites, favorite],
    })),
  
  removeFavorite: (propertyId) =>
    set((state) => ({
      favorites: state.favorites.filter((f) => f.propertyId !== propertyId),
    })),
  
  isFavorited: (propertyId) =>
    get().favorites.some((f) => f.propertyId === propertyId),
  
  setLoading: (loading) => set({ loading }),
}));
