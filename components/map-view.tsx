'use client';

import React, { useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { MapCluster } from '@/types';

interface MapViewProps {
  clusters: MapCluster[];
  center?: { lng: number; lat: number };
  zoom?: number;
  onClusterClick?: (cluster: MapCluster) => void;
  onPropertyClick?: (propertyId: string) => void;
}

export function MapView({
  clusters,
  center = { lng: 37.6173, lat: 55.7558 },
  zoom = 12,
  onClusterClick,
  onPropertyClick,
}: MapViewProps) {
  const container = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);

  useEffect(() => {
    if (!container.current) return;

    const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
    if (!token) {
      console.error('Mapbox token not found');
      return;
    }

    mapboxgl.accessToken = token;

    map.current = new mapboxgl.Map({
      container: container.current,
      style: 'mapbox://styles/mapbox/light-v11',
      center: [center.lng, center.lat],
      zoom,
    });

    // Add markers for clusters
    clusters.forEach((cluster) => {
      const el = document.createElement('div');
      el.className = 'cluster-marker';
      el.style.width = '40px';
      el.style.height = '40px';
      el.style.backgroundImage = 'url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDQwIDQwIj48Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIyMCIgZmlsbD0iIzMzMzMzMyIvPjwvc3ZnPg==")';
      el.style.backgroundSize = '100%';
      el.style.cursor = 'pointer';
      el.style.display = 'flex';
      el.style.alignItems = 'center';
      el.style.justifyContent = 'center';
      el.style.color = 'white';
      el.style.fontSize = '12px';
      el.style.fontWeight = 'bold';

      el.textContent = cluster.count?.toString() || '';

      el.addEventListener('click', () => {
        if (onClusterClick) {
          onClusterClick(cluster);
        }
      });

      new mapboxgl.Marker(el)
        .setLngLat([cluster.longitude, cluster.latitude])
        .addTo(map.current!);
    });

    return () => {
      map.current?.remove();
    };
  }, [clusters, center, zoom, onClusterClick]);

  return (
    <div
      ref={container}
      className="w-full h-full rounded-lg overflow-hidden bg-secondary"
      style={{ minHeight: '600px' }}
    />
  );
}
