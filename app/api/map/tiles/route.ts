import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const TILE_SIZE = 0.05; // Arbitrary grid size for clustering

function getClusterId(lat: number, lon: number): string {
  const gridLat = Math.floor(lat / TILE_SIZE);
  const gridLon = Math.floor(lon / TILE_SIZE);
  return `${gridLat}_${gridLon}`;
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;

    const bounds = {
      north: parseFloat(searchParams.get('north') || '90'),
      south: parseFloat(searchParams.get('south') || '-90'),
      east: parseFloat(searchParams.get('east') || '180'),
      west: parseFloat(searchParams.get('west') || '-180'),
    };

    const type = searchParams.get('type');
    const city = searchParams.get('city');

    // Build where clause
    const where: any = {
      deletedAt: null,
      latitude: {
        gte: bounds.south,
        lte: bounds.north,
      },
      longitude: {
        gte: bounds.west,
        lte: bounds.east,
      },
    };

    if (type) where.type = type;
    if (city) where.city = { contains: city, mode: 'insensitive' };

    // Get all properties in bounds
    const properties = await prisma.property.findMany({
      where,
      select: {
        id: true,
        title: true,
        price: true,
        latitude: true,
        longitude: true,
        imageUrl: true,
        city: true,
      },
      take: 10000, // Limit for performance
    });

    // Cluster properties by grid
    const clusters = new Map<
      string,
      {
        count: number;
        properties: typeof properties;
        totalPrice: number;
      }
    >();

    properties.forEach((prop) => {
      const clusterId = getClusterId(prop.latitude, prop.longitude);

      if (!clusters.has(clusterId)) {
        clusters.set(clusterId, {
          count: 0,
          properties: [],
          totalPrice: 0,
        });
      }

      const cluster = clusters.get(clusterId)!;
      cluster.count++;
      cluster.properties.push(prop);
      cluster.totalPrice += prop.price;
    });

    // Format response
    const formattedClusters = Array.from(clusters.entries()).map(
      ([id, cluster]) => ({
        id,
        latitude: cluster.properties[0].latitude, // Use first property's position
        longitude: cluster.properties[0].longitude,
        count: cluster.count,
        averagePrice: Math.round(cluster.totalPrice / cluster.count),
        properties:
          cluster.count === 1
            ? cluster.properties
            : cluster.properties.slice(0, 3), // Show up to 3 for clusters
      })
    );

    return NextResponse.json(
      {
        success: true,
        data: {
          clusters: formattedClusters,
          total: properties.length,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Get map tiles error:', error);

    return NextResponse.json(
      { success: false, error: 'Failed to fetch map data' },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}
