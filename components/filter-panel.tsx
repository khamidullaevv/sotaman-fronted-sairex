'use client';

import React, { useState } from 'react';
import { PropertyType } from '@prisma/client';
import { useFilterStore } from '@/store/filters';
import { ChevronDown } from 'lucide-react';

export function FilterPanel() {
  const {
    filters,
    updateFilter,
    listingType,
    setListingType,
    resetFilters,
  } = useFilterStore();

  const [isOpen, setIsOpen] = useState(false);

  const propertyTypes: PropertyType[] = [
    'APARTMENT',
    'HOUSE',
    'VILLA',
    'LAND',
    'COMMERCIAL',
    'OFFICE',
  ];

  const cities = ['Moscow', 'Saint Petersburg', 'Yekaterinburg', 'Novosibirsk', 'Kazan'];

  return (
    <div className="bg-card border border-border rounded-lg p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Filters</h3>
        <button
          onClick={resetFilters}
          className="text-sm text-primary hover:underline"
        >
          Reset
        </button>
      </div>

      {/* Listing Type */}
      <div className="space-y-2">
        <label className="text-sm font-medium">For</label>
        <div className="flex gap-2">
          {['SALE', 'RENT', 'INVESTMENT'].map((type) => (
            <button
              key={type}
              onClick={() => setListingType(type as any)}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                listingType === type
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
              }`}
            >
              {type === 'SALE' ? 'Buy' : type === 'RENT' ? 'Rent' : 'Investment'}
            </button>
          ))}
        </div>
      </div>

      {/* Property Type */}
      <div className="space-y-2">
        <label className="text-sm font-medium">Property Type</label>
        <div className="grid grid-cols-2 gap-2">
          {propertyTypes.map((type) => (
            <label key={type} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.type === type}
                onChange={(e) =>
                  updateFilter('type', e.target.checked ? type : undefined)
                }
                className="rounded"
              />
              <span className="text-sm">{type}</span>
            </label>
          ))}
        </div>
      </div>

      {/* City */}
      <div className="space-y-2">
        <label className="text-sm font-medium">City</label>
        <select
          value={filters.city || ''}
          onChange={(e) => updateFilter('city', e.target.value || undefined)}
          className="w-full px-3 py-2 rounded-md border border-input bg-background text-foreground"
        >
          <option value="">All Cities</option>
          {cities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      {/* Price */}
      <div className="space-y-3">
        <label className="text-sm font-medium">Price</label>
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            value={filters.minPrice || ''}
            onChange={(e) =>
              updateFilter('minPrice', e.target.value ? Number(e.target.value) : undefined)
            }
            className="flex-1 px-3 py-2 rounded-md border border-input bg-background text-foreground text-sm"
          />
          <span className="text-muted-foreground">—</span>
          <input
            type="number"
            placeholder="Max"
            value={filters.maxPrice || ''}
            onChange={(e) =>
              updateFilter('maxPrice', e.target.value ? Number(e.target.value) : undefined)
            }
            className="flex-1 px-3 py-2 rounded-md border border-input bg-background text-foreground text-sm"
          />
        </div>
      </div>

      {/* Bedrooms */}
      <div className="space-y-2">
        <label className="text-sm font-medium">Bedrooms</label>
        <select
          value={filters.bedrooms || ''}
          onChange={(e) =>
            updateFilter('bedrooms', e.target.value ? Number(e.target.value) : undefined)
          }
          className="w-full px-3 py-2 rounded-md border border-input bg-background text-foreground"
        >
          <option value="">Any</option>
          {[1, 2, 3, 4, 5, 6].map((num) => (
            <option key={num} value={num}>
              {num}+
            </option>
          ))}
        </select>
      </div>

      {/* Area */}
      <div className="space-y-3">
        <label className="text-sm font-medium">Area (m²)</label>
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            value={filters.minArea || ''}
            onChange={(e) =>
              updateFilter('minArea', e.target.value ? Number(e.target.value) : undefined)
            }
            className="flex-1 px-3 py-2 rounded-md border border-input bg-background text-foreground text-sm"
          />
          <span className="text-muted-foreground">—</span>
          <input
            type="number"
            placeholder="Max"
            value={filters.maxArea || ''}
            onChange={(e) =>
              updateFilter('maxArea', e.target.value ? Number(e.target.value) : undefined)
            }
            className="flex-1 px-3 py-2 rounded-md border border-input bg-background text-foreground text-sm"
          />
        </div>
      </div>
    </div>
  );
}
