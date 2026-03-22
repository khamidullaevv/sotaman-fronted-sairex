// Core type definitions for the real estate platform

import { UserRole, ListingType, PropertyType, PropertyStatus } from '@prisma/client';

// User & Auth Types
export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  bio?: string;
  phone?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  name: string;
  password: string;
  role: UserRole;
}

// Property & Listing Types
export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  type: PropertyType;
  status: PropertyStatus;
  bedrooms: number;
  bathrooms: number;
  area: number;
  yearBuilt?: number;
  address: string;
  city: string;
  region: string;
  zipCode?: string;
  latitude: number;
  longitude: number;
  imageUrl?: string;
  videoUrl?: string;
  tourUrl?: string;
  amenities: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Listing {
  id: string;
  propertyId: string;
  userId: string;
  agentId?: string;
  listingType: ListingType;
  listingPrice: number;
  description?: string;
  isPremium: boolean;
  views: number;
  createdAt: Date;
  updatedAt: Date;
  property?: Property;
  user?: User;
}

export interface PropertyImage {
  id: string;
  propertyId: string;
  url: string;
  alt?: string;
  order: number;
}

// Filter & Search Types
export interface PropertyFilters {
  minPrice?: number;
  maxPrice?: number;
  type?: PropertyType;
  city?: string;
  bedrooms?: number;
  bathrooms?: number;
  minArea?: number;
  maxArea?: number;
  status?: PropertyStatus;
  listingType?: ListingType;
}

export interface ListingQuery extends PropertyFilters {
  sort?: 'newest' | 'price-low' | 'price-high' | 'popular';
  page?: number;
  limit?: number;
  search?: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Map Types
export interface MapCluster {
  id: string | number;
  latitude: number;
  longitude: number;
  propertiesCount?: number;
  averagePrice?: number;
  properties?: Property[];
}

// Favorite & Viewing Types
export interface Favorite {
  id: string;
  userId: string;
  propertyId: string;
  property?: Property;
  createdAt: Date;
}

export interface ViewingRequest {
  id: string;
  propertyId: string;
  userId: string;
  requestedDate: Date;
  status: 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

// AI & Analysis Types
export interface PropertyAnalysis {
  pricePerSqm: number;
  areaAverage: number;
  priceAboveAverage: boolean;
  estimatedROI?: number;
  rentalYield?: number;
  investmentScore?: number;
}

export interface PropertyRecommendation {
  property: Property;
  score: number;
  reason: string;
}

// Pagination Helper
export interface PaginationParams {
  page: number;
  limit: number;
  offset: number;
}
