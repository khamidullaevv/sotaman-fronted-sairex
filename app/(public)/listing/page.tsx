'use client';

import React, { useState, useEffect } from 'react';
import { useFilterStore } from '@/store/filters';
import { useProperties } from '@/hooks/use-properties';
import { PropertyCard, PropertyCardSkeleton } from '@/components/property-card';
import { FilterPanel } from '@/components/filter-panel';
import { Pagination } from '@/components/pagination';
import { EmptyState } from '@/components/empty-state';
import { Property } from '@/types';
import { MapIcon, Grid3x3, List } from 'lucide-react';

export default function ListingPage() {
  const { filters, viewMode, setViewMode, page, setPage, sortBy, setSortBy } =
    useFilterStore();
  const { properties, total, loading, fetchProperties } = useProperties();
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    if (!initialized) {
      fetchProperties({
        ...filters,
        page,
        limit: 20,
        sort: sortBy,
      });
      setInitialized(true);
    }
  }, [initialized, fetchProperties, filters, page, sortBy]);

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalPages = Math.ceil(total / 20);

  return (
    <main className="min-h-screen bg-background">
      <div className="container-wide py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Property Listings</h1>
          <p className="text-muted-foreground">
            Found {total} properties
          </p>
        </div>

        {/* Controls */}
        <div className="flex gap-4 mb-6 items-center justify-between">
          {/* Sort */}
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium">Sort by:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-2 rounded-md border border-input bg-background text-foreground text-sm"
            >
              <option value="newest">Newest</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="popular">Most Popular</option>
            </select>
          </div>

          {/* View Mode Toggle */}
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg border ${
                viewMode === 'grid'
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'border-border hover:bg-secondary'
              }`}
            >
              <Grid3x3 size={20} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg border ${
                viewMode === 'list'
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'border-border hover:bg-secondary'
              }`}
            >
              <List size={20} />
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`p-2 rounded-lg border ${
                viewMode === 'map'
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'border-border hover:bg-secondary'
              }`}
            >
              <MapIcon size={20} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="col-span-1 hidden lg:block">
            <FilterPanel />
          </div>

          {/* Main Content */}
          <div className="col-span-1 lg:col-span-3">
            {loading && !initialized ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Array.from({ length: 12 }).map((_, i) => (
                  <PropertyCardSkeleton key={i} />
                ))}
              </div>
            ) : properties.length === 0 ? (
              <EmptyState
                title="No properties found"
                description="Try adjusting your filters to find more properties"
                action={{
                  label: 'Reset Filters',
                  onClick: () => {
                    // Reset logic
                  },
                }}
              />
            ) : (
              <>
                {/* Grid View */}
                {viewMode === 'grid' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {properties.map((property) => (
                      <PropertyCard
                        key={property.id}
                        property={property}
                      />
                    ))}
                  </div>
                )}

                {/* List View */}
                {viewMode === 'list' && (
                  <div className="space-y-4">
                    {properties.map((property) => (
                      <div
                        key={property.id}
                        className="border border-border rounded-lg p-4 hover:shadow-md transition-shadow"
                      >
                        <div className="flex gap-4">
                          <div className="w-32 h-24 bg-secondary rounded-lg flex-shrink-0" />
                          <div className="flex-1">
                            <h3 className="font-semibold text-lg">
                              {property.title}
                            </h3>
                            <p className="text-muted-foreground text-sm mb-2">
                              {property.address}, {property.city}
                            </p>
                            <p className="text-primary font-bold">
                              {property.price.toLocaleString('ru-RU', {
                                style: 'currency',
                                currency: 'RUB',
                              })}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Map View - Placeholder */}
                {viewMode === 'map' && (
                  <div className="w-full h-96 bg-secondary rounded-lg flex items-center justify-center text-muted-foreground">
                    Map view coming soon...
                  </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                  <Pagination
                    currentPage={page}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                  />
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
