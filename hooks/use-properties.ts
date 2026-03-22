'use client';

import { useState, useCallback } from 'react';
import apiClient from '@/lib/api-client';
import { Property, PaginatedResponse, ListingQuery } from '@/types';

export function useProperties() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProperties = useCallback(
    async (query: ListingQuery = {}) => {
      setLoading(true);
      setError(null);

      try {
        const params = new URLSearchParams();

        if (query.limit) params.set('limit', query.limit.toString());
        if (query.page) params.set('page', query.page.toString());
        if (query.minPrice) params.set('minPrice', query.minPrice.toString());
        if (query.maxPrice) params.set('maxPrice', query.maxPrice.toString());
        if (query.type) params.set('type', query.type);
        if (query.city) params.set('city', query.city);
        if (query.bedrooms) params.set('bedrooms', query.bedrooms.toString());
        if (query.sort) params.set('sort', query.sort);

        const response = await apiClient.get<PaginatedResponse<Property>>(
          `/properties?${params.toString()}`
        );

        setProperties(response.data.data);
        setTotal(response.data.total);
        return response.data;
      } catch (err: any) {
        const message = err.response?.data?.error || 'Failed to fetch properties';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const fetchProperty = useCallback(async (id: string) => {
    try {
      const response = await apiClient.get<Property>(`/properties/${id}`);
      return response.data.data;
    } catch (err: any) {
      throw new Error(
        err.response?.data?.error || 'Failed to fetch property'
      );
    }
  }, []);

  return {
    properties,
    total,
    loading,
    error,
    fetchProperties,
    fetchProperty,
  };
}
