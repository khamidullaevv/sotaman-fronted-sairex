import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { formatPrice, getPricePerSqm } from '@/lib/utils';
import { Property } from '@/types';
import { Heart } from 'lucide-react';

interface PropertyCardProps {
  property: Property;
  isFavorited?: boolean;
  onFavoriteClick?: () => void;
  className?: string;
}

export function PropertyCard({
  property,
  isFavorited = false,
  onFavoriteClick,
  className = '',
}: PropertyCardProps) {
  const pricePerSqm = getPricePerSqm(property.price, property.area);

  return (
    <Link href={`/property/${property.id}`}>
      <div
        className={`group rounded-lg overflow-hidden bg-card border border-border hover:shadow-lg transition-all duration-300 cursor-pointer ${className}`}
      >
        {/* Image Container */}
        <div className="relative h-48 bg-secondary overflow-hidden">
          {property.imageUrl ? (
            <Image
              src={property.imageUrl}
              alt={property.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
              No Image
            </div>
          )}

          {/* Badge */}
          <div className="absolute top-3 right-3 bg-black/70 text-white px-2 py-1 rounded text-xs font-medium">
            {property.type}
          </div>

          {/* Favorite Button */}
          {onFavoriteClick && (
            <button
              onClick={(e) => {
                e.preventDefault();
                onFavoriteClick();
              }}
              className="absolute top-3 left-3 bg-white/90 hover:bg-white rounded-full p-2 transition-colors"
            >
              <Heart
                size={16}
                className={isFavorited ? 'fill-red-500 text-red-500' : 'text-gray-400'}
              />
            </button>
          )}
        </div>

        {/* Content */}
        <div className="p-4 space-y-3">
          <h3 className="font-semibold text-base line-clamp-2 group-hover:text-primary transition-colors">
            {property.title}
          </h3>

          {/* Price */}
          <div className="space-y-1">
            <p className="text-lg font-bold text-primary">
              {formatPrice(property.price)}
            </p>
            <p className="text-xs text-muted-foreground">
              {formatPrice(pricePerSqm)}/м²
            </p>
          </div>

          {/* Features */}
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex gap-3">
              {property.bedrooms > 0 && (
                <span>{property.bedrooms} спальни</span>
              )}
              {property.bathrooms > 0 && (
                <span>{property.bathrooms} ванные</span>
              )}
            </div>
            {property.area && (
              <span>{Math.round(property.area)} м²</span>
            )}
          </div>

          {/* Location */}
          <p className="text-xs text-muted-foreground truncate">
            📍 {property.city}, {property.region}
          </p>

          {/* Status */}
          {property.status && property.status !== 'AVAILABLE' && (
            <p className="text-xs font-medium text-amber-600 bg-amber-50 dark:bg-amber-950 px-2 py-1 rounded w-fit">
              {property.status.replace('_', ' ')}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}

// Skeleton Loader
export function PropertyCardSkeleton() {
  return (
    <div className="rounded-lg overflow-hidden bg-card border border-border">
      <div className="h-48 bg-secondary skeleton" />
      <div className="p-4 space-y-3">
        <div className="h-5 bg-secondary skeleton rounded" />
        <div className="h-6 bg-secondary skeleton rounded w-2/3" />
        <div className="h-4 bg-secondary skeleton rounded" />
        <div className="h-4 bg-secondary skeleton rounded w-1/2" />
      </div>
    </div>
  );
}
