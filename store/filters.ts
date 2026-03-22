import { create } from 'zustand';
import { PropertyFilters, PropertyType, ListingType } from '@/types';

interface FilterStore {
  filters: PropertyFilters;
  listingType: ListingType;
  viewMode: 'grid' | 'list' | 'map';
  sortBy: 'newest' | 'price-low' | 'price-high' | 'popular';
  page: number;
  
  setFilters: (filters: PropertyFilters) => void;
  updateFilter: (key: keyof PropertyFilters, value: any) => void;
  setListingType: (type: ListingType) => void;
  setViewMode: (mode: 'grid' | 'list' | 'map') => void;
  setSortBy: (sort: 'newest' | 'price-low' | 'price-high' | 'popular') => void;
  setPage: (page: number) => void;
  resetFilters: () => void;
}

const defaultFilters: PropertyFilters = {
  minPrice: 0,
  maxPrice: 10000000,
};

export const useFilterStore = create<FilterStore>((set) => ({
  filters: defaultFilters,
  listingType: 'SALE',
  viewMode: 'grid',
  sortBy: 'newest',
  page: 1,
  
  setFilters: (filters) => set({ filters, page: 1 }),
  
  updateFilter: (key, value) =>
    set((state) => ({
      filters: { ...state.filters, [key]: value },
      page: 1,
    })),
  
  setListingType: (type) => set({ listingType: type, page: 1 }),
  
  setViewMode: (mode) => set({ viewMode: mode }),
  
  setSortBy: (sort) => set({ sortBy: sort, page: 1 }),
  
  setPage: (page) => set({ page }),
  
  resetFilters: () => set({ filters: defaultFilters, page: 1 }),
}));
