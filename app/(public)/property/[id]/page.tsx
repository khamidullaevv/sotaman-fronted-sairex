'use client';

import React, { useState, useEffect } from 'react';
import { useProperties } from '@/hooks/use-properties';
import { useFavorites } from '@/hooks/use-favorites';
import { LoadingSpinner } from '@/components/loading-spinner';
import { PriceBadge } from '@/components/price-badge';
import { Heart, MapPin, Home, Sofa } from 'lucide-react';

export default function PropertyDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const { fetchProperty } = useProperties();
  const { isFavorited, toggleFavorite } = useFavorites();
  const [property, setProperty] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadProperty();
  }, [params.id]);

  const loadProperty = async () => {
    try {
      setLoading(true);
      const data = await fetchProperty(params.id);
      setProperty(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load property');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <LoadingSpinner text="Loading property..." />
      </main>
    );
  }

  if (error || !property) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Property Not Found</h1>
          <p className="text-muted-foreground">{error || 'The property does not exist'}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="container-wide py-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-4xl font-bold mb-2">{property.title}</h1>
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin size={20} />
              <p>{property.address}, {property.city}</p>
            </div>
          </div>

          {/* Favorite Button */}
          <button
            onClick={() => toggleFavorite(property.id)}
            className="p-3 rounded-full bg-secondary hover:bg-secondary/80 transition-colors"
          >
            <Heart
              size={24}
              className={isFavorited(property.id) ? 'fill-red-500 text-red-500' : ''}
            />
          </button>
        </div>

        {/* Hero Image */}
        <div className="w-full h-96 bg-secondary rounded-lg mb-8 flex items-center justify-center">
          <p className="text-muted-foreground">Image Gallery Coming Soon</p>
        </div>

        <div className="grid grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="col-span-2 space-y-8">
            {/* Price Section */}
            <div className="bg-card border border-border rounded-lg p-6">
              <PriceBadge
                price={property.price}
                pricePerSqm={property.pricePerSqm}
              />
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: Sofa, label: 'Bedrooms', value: property.bedrooms },
                { icon: Home, label: 'Bathrooms', value: property.bathrooms },
                { icon: Home, label: 'Area', value: `${Math.round(property.area)} м²` },
              ].map((feature) => (
                <div
                  key={feature.label}
                  className="bg-card border border-border rounded-lg p-4 text-center"
                >
                  <feature.icon className="mx-auto mb-2 text-primary" size={24} />
                  <p className="text-muted-foreground text-sm">{feature.label}</p>
                  <p className="font-semibold text-lg">{feature.value}</p>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4">Description</h2>
              <p className="text-muted-foreground leading-relaxed">
                {property.description}
              </p>
            </div>

            {/* Amenities */}
            {property.amenities && property.amenities.length > 0 && (
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-xl font-semibold mb-4">Amenities</h2>
                <div className="grid grid-cols-2 gap-3">
                  {property.amenities.map((amenity: string) => (
                    <div
                      key={amenity}
                      className="flex items-center gap-2 text-muted-foreground"
                    >
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      {amenity}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="col-span-1">
            <div className="bg-card border border-border rounded-lg p-6 sticky top-4 space-y-4">
              <h3 className="text-lg font-semibold">Contact Seller</h3>
              
              <form className="space-y-3">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-3 py-2 rounded-md border border-input bg-background text-foreground"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-3 py-2 rounded-md border border-input bg-background text-foreground"
                />
                <textarea
                  placeholder="Your Message"
                  rows={4}
                  className="w-full px-3 py-2 rounded-md border border-input bg-background text-foreground"
                />
                <button className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium">
                  Send Inquiry
                </button>
              </form>

              <div className="pt-4 border-t border-border">
                <button className="w-full px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-colors font-medium">
                  Request Viewing
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
